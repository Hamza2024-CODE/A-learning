<?php

namespace App\Http\Controllers\Institution;

use App\Http\Controllers\Controller;
use App\Models\Trainee;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InstitutionDashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $institution = $user->etablissement;
        if ($institution) {
            $institution->load('wilaya');
        }

        $myTraineesCount = Trainee::where('etablissement_id', $user->etablissement_id)->count();
        $certifiedCount = Trainee::where('etablissement_id', $user->etablissement_id)
            ->whereNotNull('certified_at')
            ->count();
        $maleCount = Trainee::where('etablissement_id', $user->etablissement_id)
            ->where('gender', 'MALE')
            ->count();
        $femaleCount = Trainee::where('etablissement_id', $user->etablissement_id)
            ->where('gender', 'FEMALE')
            ->count();

        $recentTrainees = Trainee::where('etablissement_id', $user->etablissement_id)
            ->with('specialty')
            ->latest()
            ->take(6)
            ->get();

        return Inertia::render('Institution/Dashboard', [
            'institution' => $institution,
            'stats' => [
                'traineesCount' => $myTraineesCount,
                'certifiedCount' => $certifiedCount,
                'maleCount' => $maleCount,
                'femaleCount' => $femaleCount,
            ],
            'recentTrainees' => $recentTrainees,
        ]);
    }

    /**
     * Show a trainee of this institution (Protected Scope)
     */
    public function showTrainee(Request $request, int $id)
    {
        $user = $request->user();
        $trainee = Trainee::findOrFail($id);

        // Strict isolation: must belong to user's exact etablissement
        if ((int) $trainee->etablissement_id !== (int) $user->etablissement_id) {
            abort(403, 'غير مصرح لك بالوصول إلى متربص تابع لمؤسسة تكوينية أخرى.');
        }

        return response()->json([
            'status' => 'success',
            'data' => $trainee,
        ]);
    }
}
