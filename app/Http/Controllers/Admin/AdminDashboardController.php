<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Etablissement;
use App\Models\Trainee;
use App\Models\User;
use App\Models\Wilaya;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'wilayasCount' => Wilaya::count(),
                'etablissementsCount' => Etablissement::count(),
                'usersCount' => User::count(),
                'traineesCount' => Trainee::count(),
                'certifiedTraineesCount' => Trainee::where('status', 'CERTIFIED')->count(),
            ],
            'recentLogs' => AuditLog::with('user:id,name,username,role')
                ->latest()
                ->limit(10)
                ->get(),
            'recentTrainees' => Trainee::with(['etablissement', 'wilaya', 'specialty'])
                ->latest()
                ->limit(5)
                ->get(),
            'topWilayas' => Wilaya::withCount('etablissements')
                ->orderByDesc('etablissements_count')
                ->limit(4)
                ->get(['IDWilayaa', 'NomArabe', 'Code']),
        ]);
    }
}
