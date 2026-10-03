<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\ChangePasswordRequest;
use App\Services\AuditLogger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class ChangePasswordController extends Controller
{
    /**
     * Show mandatory or voluntary password change page.
     */
    public function show(): Response
    {
        return Inertia::render('Auth/ChangePassword', [
            'mustChange' => (bool) auth()->user()->must_change_password,
            'status' => session('status'),
            'warning' => session('warning'),
        ]);
    }

    /**
     * Update user password and clear must_change_password flag.
     */
    public function update(ChangePasswordRequest $request): RedirectResponse
    {
        $user = $request->user();

        $user->forceFill([
            'password' => Hash::make($request->password),
            'must_change_password' => false,
        ])->save();

        AuditLogger::log(
            action: 'PASSWORD_CHANGED',
            description: "User #{$user->id} updated their password successfully",
            entity: $user
        );

        return redirect()->route($user->dashboardRoute())
            ->with('success', 'تم تحديث كلمة المرور بنجاح.');
    }
}
