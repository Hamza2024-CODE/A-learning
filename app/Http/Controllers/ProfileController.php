<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use App\Models\User;
use App\Services\AuditLogger;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class ProfileController extends Controller
{
    /**
     * Display the user's profile form.
     */
    public function edit(Request $request): Response
    {
        return Inertia::render('Profile/Edit', [
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => session('status'),
        ]);
    }

    /**
     * Update the user's profile information.
     */
    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $request->user()->fill($request->validated());

        if ($request->user()->isDirty('email')) {
            $request->user()->email_verified_at = null;
        }

        $request->user()->save();

        return Redirect::route('profile.edit')->with('success', 'تم تحديث البيانات الشخصية بنجاح.');
    }

    /**
     * Update user avatar photo.
     */
    public function updateAvatar(Request $request): RedirectResponse
    {
        $request->validate([
            'avatar' => ['required', 'image', 'mimes:jpeg,png,jpg,webp', 'max:4096'],
        ]);

        $user = $request->user();

        // Delete old avatar if present
        if ($user->avatar_path && Storage::disk('local')->exists($user->avatar_path)) {
            Storage::disk('local')->delete($user->avatar_path);
        }

        $path = $request->file('avatar')->store('avatars', 'local');

        $user->avatar_path = $path;
        $user->save();

        if ($user->isTrainee() && $user->trainee) {
            $user->trainee->photo_path = $path;
            $user->trainee->save();
        }

        AuditLogger::log(
            action: 'USER_AVATAR_UPDATED',
            description: "قام المستخدم {$user->name} ({$user->username}) بتحديث صورته الشخصية",
            entity: $user,
            userId: $user->id
        );

        return Redirect::route('profile.edit')->with('success', 'تم رفع وتحديث صورتك الشخصية بنجاح.');
    }

    /**
     * Remove user avatar photo.
     */
    public function destroyAvatar(Request $request): RedirectResponse
    {
        $user = $request->user();

        if ($user->avatar_path && Storage::disk('local')->exists($user->avatar_path)) {
            Storage::disk('local')->delete($user->avatar_path);
        }

        $user->avatar_path = null;
        $user->save();

        if ($user->isTrainee() && $user->trainee) {
            $user->trainee->photo_path = null;
            $user->trainee->save();
        }

        AuditLogger::log(
            action: 'USER_AVATAR_REMOVED',
            description: "قام المستخدم {$user->name} ({$user->username}) بحذف صورته الشخصية",
            entity: $user,
            userId: $user->id
        );

        return Redirect::route('profile.edit')->with('success', 'تم حذف الصورة الشخصية بنجاح.');
    }

    /**
     * Stream user avatar securely.
     */
    public function avatar(User $user): BinaryFileResponse
    {
        if ($user->avatar_path && Storage::disk('local')->exists($user->avatar_path)) {
            $path = Storage::disk('local')->path($user->avatar_path);
            return response()->file($path, [
                'Cache-Control' => 'public, max-age=86400',
            ]);
        }

        // Fallback for trainees with official photo
        if ($user->isTrainee() && $user->trainee?->photo_path && Storage::disk('local')->exists($user->trainee->photo_path)) {
            $path = Storage::disk('local')->path($user->trainee->photo_path);
            return response()->file($path, [
                'Cache-Control' => 'public, max-age=86400',
            ]);
        }

        abort(404);
    }

    /**
     * Delete the user's account.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return Redirect::to('/');
    }
}
