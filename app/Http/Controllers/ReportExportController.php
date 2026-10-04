<?php

namespace App\Http\Controllers;

use App\Models\Etablissement;
use App\Models\Exam;
use App\Models\Specialty;
use App\Models\Trainee;
use App\Models\TraineeExamAttempt;
use App\Models\Wilaya;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportExportController extends Controller
{
    /**
     * Display the official annual statistical report (diplomatic print & PDF ready).
     */
    public function annualReport(Request $request): Response
    {
        $user = $request->user();
        $baseQuery = Trainee::query();

        if ($user->isDirectorateAdmin()) {
            $baseQuery->where('wilaya_id', $user->wilaya_id);
        } elseif ($user->isInstitutionAdmin()) {
            $baseQuery->where('etablissement_id', $user->etablissement_id);
        }

        $totalTrainees = (clone $baseQuery)->count();
        $certifiedCount = (clone $baseQuery)->where('status', 'CERTIFIED')->count();
        $pendingCount = (clone $baseQuery)->where(function ($q) {
            $q->whereNull('status')->orWhere('status', '!=', 'CERTIFIED');
        })->count();

        $maleCount = (clone $baseQuery)->where('gender', 'MALE')->count();
        $femaleCount = (clone $baseQuery)->where('gender', 'FEMALE')->count();

        $activeWilayasCount = (clone $baseQuery)->distinct('wilaya_id')->count('wilaya_id');
        $activeInstitutionsCount = (clone $baseQuery)->distinct('etablissement_id')->count('etablissement_id');

        // Wilayas breakdown
        $wilayasStats = (clone $baseQuery)
            ->join('wilaya', 'trainees.wilaya_id', '=', 'wilaya.IDWilayaa')
            ->select(
                'wilaya.IDWilayaa as id',
                'wilaya.Nom as name',
                'wilaya.NomFr as name_fr',
                'wilaya.Code as code',
                DB::raw('count(*) as trainees_count')
            )
            ->groupBy('wilaya.IDWilayaa', 'wilaya.Nom', 'wilaya.NomFr', 'wilaya.Code')
            ->orderByDesc('trainees_count')
            ->get()
            ->map(function ($w) use ($totalTrainees) {
                return [
                    'code' => $w->code,
                    'name_ar' => $w->name,
                    'name_fr' => $w->name_fr,
                    'count' => $w->trainees_count,
                    'percentage' => $totalTrainees > 0 ? round(($w->trainees_count / $totalTrainees) * 100, 1) : 0,
                ];
            });

        // Specialties breakdown
        $specialtiesStats = Specialty::withCount(['trainees' => function ($q) use ($user) {
            if ($user->isDirectorateAdmin()) {
                $q->where('wilaya_id', $user->wilaya_id);
            } elseif ($user->isInstitutionAdmin()) {
                $q->where('etablissement_id', $user->etablissement_id);
            }
        }])
        ->orderByDesc('trainees_count')
        ->get()
        ->map(function ($s) use ($totalTrainees) {
            return [
                'code' => $s->code,
                'name_ar' => $s->name_ar,
                'name_fr' => $s->name_fr,
                'count' => $s->trainees_count,
                'percentage' => $totalTrainees > 0 ? round(($s->trainees_count / $totalTrainees) * 100, 1) : 0,
            ];
        });

        // Exam performance
        $attemptsQuery = TraineeExamAttempt::query()
            ->whereHas('trainee', function ($q) use ($user) {
                if ($user->isDirectorateAdmin()) {
                    $q->where('wilaya_id', $user->wilaya_id);
                } elseif ($user->isInstitutionAdmin()) {
                    $q->where('etablissement_id', $user->etablissement_id);
                }
            })
            ->where('status', 'COMPLETED');

        $totalAttempts = (clone $attemptsQuery)->count();
        $passedAttempts = (clone $attemptsQuery)->where('passed', true)->count();
        $failedAttempts = $totalAttempts - $passedAttempts;
        $averageScore = (clone $attemptsQuery)->avg('score') ?? 0;
        $passRate = $totalAttempts > 0 ? round(($passedAttempts / $totalAttempts) * 100, 1) : 0;

        return Inertia::render('Reports/Annual', [
            'metrics' => [
                'totalTrainees' => $totalTrainees,
                'certifiedCount' => $certifiedCount,
                'pendingCount' => $pendingCount,
                'certifiedRate' => $totalTrainees > 0 ? round(($certifiedCount / $totalTrainees) * 100, 1) : 0,
                'maleCount' => $maleCount,
                'femaleCount' => $femaleCount,
                'malePercentage' => $totalTrainees > 0 ? round(($maleCount / $totalTrainees) * 100, 1) : 0,
                'femalePercentage' => $totalTrainees > 0 ? round(($femaleCount / $totalTrainees) * 100, 1) : 0,
                'activeWilayasCount' => $activeWilayasCount,
                'activeInstitutionsCount' => $activeInstitutionsCount,
                'totalAttempts' => $totalAttempts,
                'passedAttempts' => $passedAttempts,
                'failedAttempts' => $failedAttempts,
                'passRate' => $passRate,
                'averageScore' => round($averageScore, 2),
            ],
            'wilayas' => $wilayasStats,
            'specialties' => $specialtiesStats,
            'generatedAt' => Carbon::now()->format('Y-m-d H:i'),
            'reportNumber' => 'REP-MFEP-' . Carbon::now()->format('Y') . '-' . str_pad($totalTrainees, 4, '0', STR_PAD_LEFT),
        ]);
    }

    /**
     * Export trainees registry to Excel-compatible CSV with UTF-8 BOM.
     */
    public function exportTrainees(Request $request): StreamedResponse
    {
        $user = $request->user();
        $query = Trainee::with(['wilaya', 'etablissement', 'specialty'])->latest();

        if ($user->isDirectorateAdmin()) {
            $query->where('wilaya_id', $user->wilaya_id);
        } elseif ($user->isInstitutionAdmin()) {
            $query->where('etablissement_id', $user->etablissement_id);
        }

        $filename = 'trainees_registry_' . date('Y-m-d_His') . '.csv';

        return response()->streamDownload(function () use ($query) {
            $handle = fopen('php://output', 'w');
            
            // UTF-8 BOM for Microsoft Excel compatibility
            fprintf($handle, chr(0xEF).chr(0xBB).chr(0xBF));

            // CSV Header
            fputcsv($handle, [
                'رقم التسجيل (N° Inscription)',
                'الاسم (Prénom)',
                'اللقب (Nom)',
                'الجنس (Sexe)',
                'رقم جواز السفر (Passeport)',
                'مكان الميلاد (Lieu de Naissance)',
                'تاريخ الميلاد (Date de Naissance)',
                'الولاية (Wilaya)',
                'المؤسسة التكوينية (Établissement)',
                'التخصص التكويني (Spécialité)',
                'الحالة الإدارية (Statut)',
                'تاريخ التسجيل (Date Inscription)',
            ]);

            $query->chunk(100, function ($trainees) use ($handle) {
                foreach ($trainees as $t) {
                    fputcsv($handle, [
                        $t->registration_code,
                        $t->first_name,
                        $t->last_name,
                        $t->gender === 'MALE' ? 'ذكر / Homme' : 'أنثى / Femme',
                        $t->passport_number,
                        $t->birth_place,
                        $t->birth_date ? Carbon::parse($t->birth_date)->format('Y-m-d') : '',
                        $t->wilaya ? ($t->wilaya->Nom . ' (' . $t->wilaya->NomFr . ')') : '',
                        $t->etablissement ? $t->etablissement->Nom : '',
                        $t->specialty ? ($t->specialty->name_ar . ' - ' . $t->specialty->name_fr) : '',
                        $t->status === 'CERTIFIED' ? 'مصادق ومعتمد / Certifié' : 'قيد التدقيق / En Cours',
                        $t->created_at ? $t->created_at->format('Y-m-d') : '',
                    ]);
                }
            });

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename= . $filename . ',
        ]);
    }

    /**
     * Export exam results & scores to Excel-compatible CSV.
     */
    public function exportExams(Request $request): StreamedResponse
    {
        $user = $request->user();
        $query = TraineeExamAttempt::with(['trainee.wilaya', 'trainee.specialty', 'exam'])
            ->where('status', 'COMPLETED')
            ->latest('completed_at');

        if ($user->isDirectorateAdmin()) {
            $query->whereHas('trainee', fn($q) => $q->where('wilaya_id', $user->wilaya_id));
        } elseif ($user->isInstitutionAdmin()) {
            $query->whereHas('trainee', fn($q) => $q->where('etablissement_id', $user->etablissement_id));
        }

        $filename = 'exam_results_' . date('Y-m-d_His') . '.csv';

        return response()->streamDownload(function () use ($query) {
            $handle = fopen('php://output', 'w');
            fprintf($handle, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($handle, [
                'معرف المحاولة (ID)',
                'رقم تسجيل المتربص (N° Inscription)',
                'الاسم واللقب (Nom & Prénom)',
                'رقم الجواز (Passeport)',
                'الولاية (Wilaya)',
                'عنوان الامتحان (Titre Examen)',
                'التخصص (Spécialité)',
                'العلامة المحصل عليها (Note /20)',
                'النتيجة (Résultat)',
                'تاريخ الإجراء (Date Examen)',
            ]);

            $query->chunk(100, function ($attempts) use ($handle) {
                foreach ($attempts as $a) {
                    $trainee = $a->trainee;
                    fputcsv($handle, [
                        $a->id,
                        $trainee ? $trainee->registration_code : '',
                        $trainee ? ($trainee->first_name . ' ' . $trainee->last_name) : '',
                        $trainee ? $trainee->passport_number : '',
                        $trainee && $trainee->wilaya ? $trainee->wilaya->Nom : '',
                        $a->exam ? $a->exam->title : '',
                        $trainee && $trainee->specialty ? $trainee->specialty->name_ar : '',
                        $a->score . ' / ' . $a->total_possible,
                        $a->passed ? 'ناجح / Admis' : 'راسب / Ajourné',
                        $a->completed_at ? Carbon::parse($a->completed_at)->format('Y-m-d H:i') : '',
                    ]);
                }
            });

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename= . $filename . ',
        ]);
    }

    /**
     * Export wilaya distribution statistics to Excel-compatible CSV.
     */
    public function exportWilayas(Request $request): StreamedResponse
    {
        $user = $request->user();
        $baseQuery = Trainee::query();

        if ($user->isDirectorateAdmin()) {
            $baseQuery->where('wilaya_id', $user->wilaya_id);
        } elseif ($user->isInstitutionAdmin()) {
            $baseQuery->where('etablissement_id', $user->etablissement_id);
        }

        $totalTrainees = (clone $baseQuery)->count();

        $wilayasRaw = (clone $baseQuery)
            ->join('wilaya', 'trainees.wilaya_id', '=', 'wilaya.IDWilayaa')
            ->select(
                'wilaya.Code as code',
                'wilaya.Nom as name_ar',
                'wilaya.NomFr as name_fr',
                DB::raw('count(distinct trainees.etablissement_id) as institutions_count'),
                DB::raw('count(*) as trainees_count'),
                DB::raw('sum(case when trainees.status = "CERTIFIED" then 1 else 0 end) as certified_count')
            )
            ->groupBy('wilaya.Code', 'wilaya.Nom', 'wilaya.NomFr')
            ->orderByDesc('trainees_count')
            ->get();

        $filename = 'wilayas_statistics_' . date('Y-m-d_His') . '.csv';

        return response()->streamDownload(function () use ($wilayasRaw, $totalTrainees) {
            $handle = fopen('php://output', 'w');
            fprintf($handle, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($handle, [
                'رمز الولاية (Code)',
                'اسم الولاية بالعربية (Nom Arabe)',
                'اسم الولاية بالفرنسية (Nom Français)',
                'عدد المعاهد الحاضنة (Instituts Actifs)',
                'عدد المتربصين (Nombre de Stagiaires)',
                'عدد الملفات المعتمدة (Dossiers Certifiés)',
                'النسبة المئوية من الإجمالي (Taux %)',
            ]);

            foreach ($wilayasRaw as $w) {
                $pct = $totalTrainees > 0 ? round(($w->trainees_count / $totalTrainees) * 100, 1) : 0;
                fputcsv($handle, [
                    $w->code,
                    $w->name_ar,
                    $w->name_fr,
                    $w->institutions_count,
                    $w->trainees_count,
                    $w->certified_count,
                    $pct . '%',
                ]);
            }

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename= . $filename . ',
        ]);
    }
}
