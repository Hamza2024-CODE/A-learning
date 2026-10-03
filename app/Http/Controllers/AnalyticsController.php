<?php

namespace App\Http\Controllers;

use App\Models\Etablissement;
use App\Models\Specialty;
use App\Models\Trainee;
use App\Models\TraineeExamAttempt;
use App\Models\Wilaya;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class AnalyticsController extends Controller
{
    /**
     * Display comprehensive institutional analytics & data visualizer.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();

        $baseQuery = Trainee::query();

        // Scope filter
        if ($user->isDirectorateAdmin()) {
            $baseQuery->where('wilaya_id', $user->wilaya_id);
        } elseif ($user->isInstitutionAdmin()) {
            $baseQuery->where('etablissement_id', $user->etablissement_id);
        }

        // 1. Core KPIs
        $totalTrainees = (clone $baseQuery)->count();
        $certifiedCount = (clone $baseQuery)->where('status', 'CERTIFIED')->count();
        $maleCount = (clone $baseQuery)->where('gender', 'MALE')->count();
        $femaleCount = (clone $baseQuery)->where('gender', 'FEMALE')->count();

        // 2. Trainees per Wilaya (Top 10)
        $byWilaya = (clone $baseQuery)
            ->join('wilaya', 'trainees.wilaya_id', '=', 'wilaya.IDWilayaa')
            ->select('wilaya.IDWilayaa', 'wilaya.Nom as name', DB::raw('count(*) as count'))
            ->groupBy('wilaya.IDWilayaa', 'wilaya.Nom')
            ->orderByDesc('count')
            ->limit(10)
            ->get();

        // 3. Trainees per Specialty
        $bySpecialty = (clone $baseQuery)
            ->join('specialties', 'trainees.specialty_id', '=', 'specialties.id')
            ->select('specialties.id', 'specialties.name_ar as name', DB::raw('count(*) as count'))
            ->groupBy('specialties.id', 'specialties.name_ar')
            ->orderByDesc('count')
            ->get();

        // 4. Exam Performance KPIs
        $attemptsQuery = TraineeExamAttempt::query()
            ->whereHas('trainee', function ($q) use ($user) {
                if ($user->isDirectorateAdmin()) {
                    $q->where('wilaya_id', $user->wilaya_id);
                } elseif ($user->isInstitutionAdmin()) {
                    $q->where('etablissement_id', $user->etablissement_id);
                }
            });

        $totalAttempts = (clone $attemptsQuery)->where('status', 'COMPLETED')->count();
        $passedAttempts = (clone $attemptsQuery)->where('status', 'COMPLETED')->where('passed', true)->count();
        $averageScore = (clone $attemptsQuery)->where('status', 'COMPLETED')->avg('score') ?? 0;
        $passRate = $totalAttempts > 0 ? round(($passedAttempts / $totalAttempts) * 100, 1) : 0;

        return Inertia::render('Analytics/Index', [
            'metrics' => [
                'totalTrainees' => $totalTrainees,
                'certifiedCount' => $certifiedCount,
                'maleCount' => $maleCount,
                'femaleCount' => $femaleCount,
                'malePercentage' => $totalTrainees > 0 ? round(($maleCount / $totalTrainees) * 100, 1) : 0,
                'femalePercentage' => $totalTrainees > 0 ? round(($femaleCount / $totalTrainees) * 100, 1) : 0,
                'totalAttempts' => $totalAttempts,
                'passedAttempts' => $passedAttempts,
                'passRate' => $passRate,
                'averageScore' => round($averageScore, 2),
            ],
            'byWilaya' => $byWilaya,
            'bySpecialty' => $bySpecialty,
        ]);
    }
}
