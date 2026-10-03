<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Wilaya;
use App\Models\Etablissement;
use App\Services\AuditLogger;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminUserController extends Controller
{
    /**
     * Display a paginated list of all system users with filters.
     */
    public function index(Request $request): Response
    {
        $query = User::with(['wilaya', 'etablissement'])
            ->withCount('auditLogs')
            ->orderBy('id', 'desc');

        if ($request->filled('search')) {
            $search = trim($request->input('search'));
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('username', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($request->filled('role')) {
            $query->where('role', $request->input('role'));
        }

        if ($request->filled('status')) {
            $isActive = $request->input('status') === 'active';
            $query->where('is_active', $isActive);
        }

        if ($request->filled('wilaya_id')) {
            $query->where('wilaya_id', $request->input('wilaya_id'));
        }

        $users = $query->paginate(15)->withQueryString();

        // Real statistics
        $stats = [
            'total' => User::count(),
            'active' => User::where('is_active', true)->count(),
            'inactive' => User::where('is_active', false)->count(),
            'superadmins' => User::where('role', 'SUPER_ADMIN')->count(),
            'ministry' => User::where('role', 'MINISTRY_ADMIN')->count(),
            'directorate' => User::where('role', 'DIRECTORATE_ADMIN')->count(),
            'institution' => User::where('role', 'INSTITUTION_ADMIN')->count(),
            'trainees' => User::where('role', 'TRAINEE')->count(),
        ];

        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
            'stats' => $stats,
            'filters' => $request->only(['search', 'role', 'status', 'wilaya_id']),
            'wilayas' => Wilaya::orderBy('IDWilayaa')->get(['IDWilayaa', 'Nom as Wilayaa']),
        ]);
    }

    /**
     * Toggle active/inactive status of a user.
     */
    public function toggleStatus(Request $request, User $user)
    {
        $currentUser = $request->user();

        // Protection: superadmin cannot deactivate themselves
        if ((int) $user->id === (int) $currentUser->id) {
            return back()->with('error', 'لا يمكنك تعطيل حسابك الشخصي الذي تستخدمه حالياً.');
        }

        $newStatus = ! $user->is_active;
        $user->is_active = $newStatus;
        $user->save();

        AuditLogger::log(
            action: $newStatus ? 'USER_ACTIVATED' : 'USER_DEACTIVATED',
            description: ($newStatus ? 'تفعيل حساب المستخدم: ' : 'تعطيل حساب المستخدم: ') . "{$user->name} (#{$user->id}) [{$user->role}]",
            entity: $user,
            userId: $currentUser->id
        );

        $msg = $newStatus ? "تم تفعيل حساب {$user->name} بنجاح." : "تم تعطيل حساب {$user->name} بنجاح.";
        return back()->with('success', $msg);
    }
}
