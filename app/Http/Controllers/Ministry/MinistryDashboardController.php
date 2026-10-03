<?php

namespace App\Http\Controllers\Ministry;

use App\Http\Controllers\Controller;
use App\Models\Etablissement;
use App\Models\Trainee;
use App\Models\Wilaya;
use Inertia\Inertia;
use Inertia\Response;

class MinistryDashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Ministry/Dashboard', [
            'stats' => [
                'nationalTraineesCount' => Trainee::count(),
                'activeInstitutionsCount' => Etablissement::count(),
                'coveredWilayasCount' => Wilaya::where('IDWilayaa', '<=', 58)->count(),
            ],
        ]);
    }
}
