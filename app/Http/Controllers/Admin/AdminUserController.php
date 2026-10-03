<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Wilaya;
use App\Models\Etablissement;
use App\Services\AuditLogger;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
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
     * Create a new system user.
     */
    public function store(Request $request)
    {
        $currentUser = $request->user();
        if (!$currentUser->isSuperAdmin()) {
            abort(403, 'إضافة المستخدمين مقتصرة حصرياً على مدير النظام العام.');
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:50', 'alpha_dash', 'unique:users,username'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'role' => ['required', 'string', 'in:SUPER_ADMIN,MINISTRY_ADMIN,DIRECTORATE_ADMIN,INSTITUTION_ADMIN,TRAINEE'],
            'wilaya_id' => ['nullable', 'required_if:role,DIRECTORATE_ADMIN,INSTITUTION_ADMIN', 'exists:wilaya,IDWilayaa'],
            'etablissement_id' => ['nullable', 'required_if:role,INSTITUTION_ADMIN', 'exists:etablissement,IDetablissement'],
            'is_active' => ['boolean'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'wilaya_id' => $validated['wilaya_id'] ?? null,
            'etablissement_id' => $validated['etablissement_id'] ?? null,
            'is_active' => $request->boolean('is_active', true),
            'must_change_password' => false,
        ]);

        AuditLogger::log(
            action: 'USER_CREATED',
            description: "تم إنشاء حساب مستخدم جديد: {$user->name} ({$user->username}) برتبة {$user->role}",
            entity: $user,
            userId: $currentUser->id
        );

        return back()->with('success', "تم إنشاء حساب المستخدم {$user->name} بنجاح.");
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
