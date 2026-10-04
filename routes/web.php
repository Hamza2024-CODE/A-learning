<?php

use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminUserController;
use App\Http\Controllers\Auth\ChangePasswordController;
use App\Http\Controllers\Directorate\DirectorateDashboardController;
use App\Http\Controllers\Institution\InstitutionDashboardController;
use App\Http\Controllers\Ministry\MinistryDashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Trainee\TraineeDashboardController;
use App\Http\Controllers\TraineeController;
use App\Http\Controllers\ExamController;
use App\Http\Controllers\ExamQuestionController;
use App\Http\Controllers\SpecialtyController;
use App\Http\Controllers\AnalyticsController;
use App\Http\Controllers\IdCardController;
use App\Http\Controllers\ReportExportController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public Landing Page
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
})->name('home');

// Must Change Password Routes
Route::middleware('auth')->group(function () {
    Route::get('/account/change-password', [ChangePasswordController::class, 'show'])
        ->name('password.change');
    Route::post('/account/change-password', [ChangePasswordController::class, 'update'])
        ->name('password.change.update');
});

// Central Dashboard Router
Route::get('/dashboard', function () {
    return redirect()->route(auth()->user()->dashboardRoute());
})->middleware(['auth', 'must.change.password'])->name('dashboard');

// Protected Trainees Management Routes
Route::middleware(['auth', 'must.change.password'])->group(function () {
    Route::get('/trainees', [TraineeController::class, 'index'])->name('trainees.index');
    Route::get('/trainees/create', [TraineeController::class, 'create'])->name('trainees.create');
    Route::post('/trainees', [TraineeController::class, 'store'])->name('trainees.store');
    Route::get('/trainees/{trainee}', [TraineeController::class, 'show'])->name('trainees.show');
    Route::get('/trainees/{trainee}/document/{type}', [TraineeController::class, 'document'])->name('trainees.document');
    Route::get('/trainees/{trainee}/photo', fn(Illuminate\Http\Request $req, App\Models\Trainee $trainee) => app(App\Http\Controllers\TraineeController::class)->document($req, $trainee, 'photo'))->name('trainees.document.photo');
    Route::get('/trainees/{trainee}/receipt', [TraineeController::class, 'receipt'])->name('trainees.receipt');

    // Dynamic Wilaya -> Etablissements helper API
    Route::get('/api/wilayas/{wilaya}/etablissements', [TraineeController::class, 'getEtablissementsByWilaya'])
        ->name('api.wilayas.etablissements');

    // Online Examination Routes
    Route::get('/exams', [ExamController::class, 'index'])->name('exams.index');
    Route::post('/exams', [ExamController::class, 'store'])->name('exams.store');
    Route::patch('/exams/{exam}/toggle-active', [ExamController::class, 'toggleActive'])->name('exams.toggle-active');
    Route::put('/exams/{exam}', [ExamController::class, 'update'])->name('exams.update');
    Route::post('/exams/{exam}/questions', [ExamQuestionController::class, 'store'])->name('exams.questions.store');
    Route::put('/exams/questions/{question}', [ExamQuestionController::class, 'update'])->name('exams.questions.update');
    Route::delete('/exams/questions/{question}', [ExamQuestionController::class, 'destroy'])->name('exams.questions.destroy');
    Route::post('/specialties', [SpecialtyController::class, 'store'])->name('specialties.store');
    Route::put('/specialties/{specialty}', [SpecialtyController::class, 'update'])->name('specialties.update');
    Route::patch('/specialties/{specialty}/toggle-active', [SpecialtyController::class, 'toggleActive'])->name('specialties.toggle-active');
    Route::get('/exams/{exam}/take', [ExamController::class, 'take'])->name('exams.take');
    Route::post('/exams/{exam}/submit', [ExamController::class, 'submit'])->name('exams.submit');
    Route::get('/exams/attempts/{attempt}/result', [ExamController::class, 'result'])->name('exams.result');

    // Analytics & Central Reports
    Route::get('/analytics', [AnalyticsController::class, 'index'])->name('analytics.index');

    // Advanced Export & Ministerial Reporting
    Route::get('/reports/annual', [ReportExportController::class, 'annualReport'])->name('reports.annual');
    Route::get('/reports/export/trainees', [ReportExportController::class, 'exportTrainees'])->name('reports.export.trainees');
    Route::get('/reports/export/exams', [ReportExportController::class, 'exportExams'])->name('reports.export.exams');
    Route::get('/reports/export/wilayas', [ReportExportController::class, 'exportWilayas'])->name('reports.export.wilayas');

    // Official Identity & Professional Card Routes
    Route::get('/id-card', [IdCardController::class, 'myCard'])->name('idcard.my');
    Route::get('/trainees/{trainee}/id-card', [IdCardController::class, 'traineeCard'])->name('trainees.idcard');
});

// Public Card Authenticity Verification QR Route
Route::get('/verify/card/{code}', [IdCardController::class, 'verifyPublic'])->name('idcard.verify');

// 1. Super Admin Area
Route::middleware(['auth', 'must.change.password', 'role:SUPER_ADMIN'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('admin.dashboard');
    Route::get('/users', [AdminUserController::class, 'index'])->name('admin.users.index');
    Route::post('/users', [AdminUserController::class, 'store'])->name('admin.users.store');
    Route::patch('/users/{user}/toggle-status', [AdminUserController::class, 'toggleStatus'])->name('admin.users.toggle-status');
});

// 2. Ministry Central Management Area
Route::middleware(['auth', 'must.change.password', 'role:SUPER_ADMIN,MINISTRY_ADMIN'])->prefix('ministry')->group(function () {
    Route::get('/dashboard', [MinistryDashboardController::class, 'index'])->name('ministry.dashboard');
});

// 3. Directorate Area (DFEP)
Route::middleware(['auth', 'must.change.password', 'role:SUPER_ADMIN,MINISTRY_ADMIN,DIRECTORATE_ADMIN'])->prefix('directorate')->group(function () {
    Route::get('/dashboard', [DirectorateDashboardController::class, 'index'])->name('directorate.dashboard');
    Route::get('/institutions/{id}', [DirectorateDashboardController::class, 'showInstitution'])->name('directorate.institutions.show');
    Route::get('/trainees/{id}', [DirectorateDashboardController::class, 'showTrainee'])->name('directorate.trainees.show');
});

// 4. Institution Area
Route::middleware(['auth', 'must.change.password', 'role:SUPER_ADMIN,INSTITUTION_ADMIN'])->prefix('institution')->group(function () {
    Route::get('/dashboard', [InstitutionDashboardController::class, 'index'])->name('institution.dashboard');
    Route::get('/trainees/{id}', [InstitutionDashboardController::class, 'showTrainee'])->name('institution.trainees.show');
});

// 5. Trainee Area
Route::middleware(['auth', 'must.change.password', 'role:TRAINEE'])->prefix('trainee')->group(function () {
    Route::get('/dashboard', [TraineeDashboardController::class, 'index'])->name('trainee.dashboard');
    Route::get('/other/{id}', [TraineeDashboardController::class, 'showOtherTrainee'])->name('trainee.other.show');
});

// User Profile
Route::middleware(['auth', 'must.change.password'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::post('/profile/avatar', [ProfileController::class, 'updateAvatar'])->name('profile.avatar.update');
    Route::delete('/profile/avatar', [ProfileController::class, 'destroyAvatar'])->name('profile.avatar.destroy');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware('auth')->get('/users/{user}/avatar', [ProfileController::class, 'avatar'])->name('users.avatar');

require __DIR__.'/auth.php';
