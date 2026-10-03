<?php

namespace App\Http\Controllers\Directorate;

use App\Http\Controllers\Controller;
use App\Models\Etablissement;
use App\Models\Trainee;
use App\Models\Wilaya;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DirectorateDashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $wilaya = $user->wilaya;

        $etablissementsCount = Etablissement::where('IDDFEP', $user->wilaya_id)->count();
        $traineesCount = Trainee::where('wilaya_id', $user->wilaya_id)->count();
        $certifiedTraineesCount = Trainee::where('wilaya_id', $user->wilaya_id)
            ->whereNotNull('certified_at')
            ->count();

        $recentTrainees = Trainee::where('wilaya_id', $user->wilaya_id)
            ->with(['etablissement', 'specialty'])
            ->latest()
            ->take(5)
            ->get();

        $institutions = Etablissement::where('IDDFEP', $user->wilaya_id)
            ->withCount('trainees')
            ->orderBy('trainees_count', 'desc')
            ->take(6)
            ->get();

        return Inertia::render('Directorate/Dashboard', [
            'wilaya' => $wilaya,
            'stats' => [
                'etablissementsCount' => $etablissementsCount,
                'traineesCount' => $traineesCount,
                'certifiedTraineesCount' => $certifiedTraineesCount,
            ],
            'recentTrainees' => $recentTrainees,
            'institutions' => $institutions,
        ]);
    }

    /**
     * View a specific institution under this directorate (Protected Scope)
     */
    public function showInstitution(Request $request, int $id)
    {
        $user = $request->user();
        $ets = Etablissement::findOrFail($id);

        // Strict isolation: must belong to user's wilaya
        if ((int) $ets->IDDFEP !== (int) $user->wilaya_id) {
            abort(403, 'غير مصرح لك بالوصول إلى مؤسسة خارج نطاق اختصاص ولايتك.');
        }

        return response()->json([
            'status' => 'success',
            'data' => $ets,
        ]);
    }

    /**
     * View a specific trainee in this directorate (Protected Scope)
     */
    public function showTrainee(Request $request, int $id)
    {
        $user = $request->user();
        $trainee = Trainee::findOrFail($id);

        // Strict isolation: must belong to user's wilaya
        if ((int) $trainee->wilaya_id !== (int) $user->wilaya_id) {
            abort(403, 'غير مصرح لك بالوصول إلى متربص مسجل بولاية أخرى.');
        }

        return response()->json([
            'status' => 'success',
            'data' => $trainee,
        ]);
    }
}
