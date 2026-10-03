<?php

namespace App\Http\Controllers\Trainee;

use App\Http\Controllers\Controller;
use App\Models\Trainee;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TraineeDashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $trainee = $user->trainee;

        return Inertia::render('Trainee/Dashboard', [
            'trainee' => $trainee ? $trainee->load(['etablissement', 'wilaya', 'specialty']) : null,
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
