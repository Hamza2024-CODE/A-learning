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

        $myTraineesCount = Trainee::where('etablissement_id', $user->etablissement_id)->count();

        return Inertia::render('Institution/Dashboard', [
            'institution' => $institution,
            'stats' => [
                'traineesCount' => $myTraineesCount,
            ],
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
