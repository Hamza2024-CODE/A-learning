<?php

namespace App\Http\Controllers\Trainee;

use App\Http\Controllers\Controller;
use App\Models\Exam;
use App\Models\Trainee;
use App\Models\TraineeExamAttempt;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TraineeDashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $trainee = $user->trainee;

        $attempts = $trainee 
            ? TraineeExamAttempt::where('trainee_id', $trainee->id)->with('exam')->get()
            : collect([]);

        $availableExams = Exam::where('is_active', true)->get();

        return Inertia::render('Trainee/Dashboard', [
            'trainee' => $trainee ? $trainee->load(['etablissement', 'wilaya', 'specialty']) : null,
            'availableExams' => $availableExams,
            'attempts' => $attempts,
        ]);
    }

    /**
     * View other trainee's profile attempt (Protected Scope: must be 403)
     */
    public function showOtherTrainee(Request $request, int $id)
    {
        $user = $request->user();
        $trainee = Trainee::findOrFail($id);

        if ((int) $trainee->user_id !== (int) $user->id) {
            abort(403, 'غير مصرح لك بالاطلاع على بيانات متربص آخر.');
        }

        return response()->json([
            'status' => 'success',
            'data' => $trainee,
        ]);
    }
}
