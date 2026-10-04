<?php

namespace App\Http\Controllers;

use App\Models\Exam;
use App\Models\Specialty;
use App\Models\ExamQuestion;
use App\Models\Trainee;
use App\Models\TraineeExamAttempt;
use App\Services\AuditLogger;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ExamController extends Controller
{
    /**
     * Display exams catalog and trainee exam status.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();

        if ($user->isTrainee()) {
            $trainee = $user->trainee;
            if (! $trainee) {
                abort(404, 'ملف المتربص غير موجود.');
            }

            // Exams matching trainee's specialty strictly
            $exams = ($trainee->specialty_id)
                ? Exam::where('is_active', true)
                    ->where('specialty_id', $trainee->specialty_id)
                    ->with(['specialty'])
                    ->withCount('questions')
                    ->get()
                    ->map(function ($exam) use ($trainee) {
                    $latestAttempt = TraineeExamAttempt::where('trainee_id', $trainee->id)
                        ->where('exam_id', $exam->id)
                        ->latest()
                        ->first();

                    return [
                        'id' => $exam->id,
                        'title' => $exam->title,
                        'description' => $exam->description,
                        'duration_minutes' => $exam->duration_minutes,
                        'total_score' => $exam->total_score,
                        'passing_score' => $exam->passing_score,
                        'questions_count' => $exam->questions_count,
                        'specialty' => $exam->specialty?->name_ar ?? 'عام لكافة التخصصات',
                        'attempt' => $latestAttempt ? [
                            'id' => $latestAttempt->id,
                            'status' => $latestAttempt->status,
                            'score' => $latestAttempt->score,
                            'passed' => $latestAttempt->passed,
                            'completed_at' => $latestAttempt->completed_at?->toDateTimeString(),
                        ] : null,
                        ];
                    })
                : collect([]);

            return Inertia::render('Exams/TraineeIndex', [
                'exams' => $exams,
                'trainee' => $trainee,
            ]);
        }

        // Administrative view of all exams and results
        $exams = Exam::with([
            'specialty',
            'creator:id,name',
            'questions' => function ($q) {
                $q->orderBy('id', 'asc');
            },
            'attempts' => function ($q) {
                $q->with(['trainee.wilaya', 'trainee.etablissement', 'trainee.specialty'])
                  ->orderBy('id', 'desc');
            }
        ])
            ->withCount(['questions', 'attempts'])
            ->orderBy('id', 'desc')
            ->get();

        $specialties = Specialty::withCount(['trainees', 'exams'])
            ->orderBy('name_ar')
            ->get();

        $attemptsQuery = TraineeExamAttempt::with([
            'exam:id,title,total_score,passing_score,specialty_id',
            'exam.specialty:id,name_ar,code',
            'trainee.wilaya',
            'trainee.etablissement',
            'trainee.specialty'
        ])->orderBy('id', 'desc');

        if ($user->isInstitutionAdmin()) {
            $attemptsQuery->whereHas('trainee', function ($q) use ($user) {
                $q->where('etablissement_id', $user->etablissement_id);
            });
        } elseif ($user->isDirectorateAdmin()) {
            $attemptsQuery->whereHas('trainee', function ($q) use ($user) {
                $q->where('wilaya_id', $user->wilaya_id);
            });
        }

        $attempts = $attemptsQuery->get();

        return Inertia::render('Exams/Index', [
            'exams' => $exams,
            'specialties' => $specialties,
            'attempts' => $attempts,
            'canManage' => $user->isSuperAdmin() || $user->isMinistryAdmin(),
        ]);
    }

    /**
     * Store a newly created exam in storage.
     */
    public function store(Request $request)
    {
        $user = $request->user();
        if (! ($user->isSuperAdmin() || $user->isMinistryAdmin())) {
            abort(403, 'إنشاء الامتحانات متاح لمسؤولي الوزارة والنظام العام.');
        }

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'specialty_id' => ['required', 'exists:specialties,id'],
            'description' => ['nullable', 'string'],
            'duration_minutes' => ['required', 'integer', 'min:5', 'max:360'],
            'passing_score' => ['required', 'numeric', 'min:0'],
            'total_score' => ['required', 'numeric', 'min:1'],
            'is_active' => ['boolean'],
        ]);

        $exam = Exam::create([
            'title' => $validated['title'],
            'specialty_id' => $validated['specialty_id'],
            'description' => $validated['description'] ?? null,
            'duration_minutes' => $validated['duration_minutes'],
            'passing_score' => $validated['passing_score'],
            'total_score' => $validated['total_score'],
            'is_active' => $request->boolean('is_active', true),
            'created_by' => $user->id,
        ]);

        // Automatically create 3 starter assessment questions for the exam
        ExamQuestion::create([
            'exam_id' => $exam->id,
            'question_text' => 'ما هي الخطوة الأساسية الأولى الواجب اتباعها وفق معايير السلامة المهنية؟',
            'option_a' => 'ارتداء معدات الحماية الفردية (EPI)',
            'option_b' => 'بدء تشغيل المعدات مباشرة',
            'option_c' => 'تجاوز إجراءات الفحص الأولي',
            'option_d' => 'العمل بدون تهوية مناسبة',
            'correct_option' => 'A',
            'points' => round($exam->total_score / 3, 2),
        ]);

        ExamQuestion::create([
            'exam_id' => $exam->id,
            'question_text' => 'ما هو المعيار المعتمد لضبط الجودة ومطابقة المخرجات في الورشة التطبيقية؟',
            'option_a' => 'التطبيق الدقيق للدفتر البيداغوجي ومخطط القياس',
            'option_b' => 'الاعتماد على التقدير العشوائي',
            'option_c' => 'إلغاء المعايرة الدورية',
            'option_d' => 'تقليص وقت التدريب العملي',
            'correct_option' => 'A',
            'points' => round($exam->total_score / 3, 2),
        ]);

        ExamQuestion::create([
            'exam_id' => $exam->id,
            'question_text' => 'عند مواجهة خلل أو عطل تقني غير متوقع، ما هو الإجراء النظامي؟',
            'option_a' => 'إيقاف المصدر فوراً وإبلاغ المؤطر البيداغوجي المشرف',
            'option_b' => 'مواصلة العمل رغم الخطر',
            'option_c' => 'تعديل الإعدادات دون إذن',
            'option_d' => 'مغادرة الورشة دون إشعار',
            'correct_option' => 'A',
            'points' => round($exam->total_score - (2 * round($exam->total_score / 3, 2)), 2),
        ]);

        AuditLogger::log(
            action: 'EXAM_CREATED',
            description: "تم إنشاء امتحان تقييمي جديد: {$exam->title} (#{$exam->id})",
            entity: $exam,
            userId: $user->id
        );

        return back()->with('success', "تم إنشاء الامتحان التقييمي {$exam->title} بنجاح.");
    }

    /**
     * Toggle active/inactive status of an exam.
     */
    public function toggleActive(Request $request, Exam $exam)
    {
        $user = $request->user();
        if (! ($user->isSuperAdmin() || $user->isMinistryAdmin())) {
            abort(403, 'غير مصرح لك بتعديل حالة الامتحان.');
        }

        $exam->is_active = ! $exam->is_active;
        $exam->save();

        AuditLogger::log(
            action: $exam->is_active ? 'EXAM_ACTIVATED' : 'EXAM_DEACTIVATED',
            description: ($exam->is_active ? 'تفعيل الامتحان: ' : 'تعطيل الامتحان: ') . "{$exam->title} (#{$exam->id})",
            entity: $exam,
            userId: $user->id
        );

        return back()->with('success', 'تم تعديل حالة تفعيل الامتحان بنجاح.');
    }

    /**
     * Update exam details (title, scores, duration).
     */
    public function update(Request $request, Exam $exam)
    {
        $user = $request->user();
        if (! ($user->isSuperAdmin() || $user->isMinistryAdmin())) {
            abort(403, 'غير مصرح لك بتعديل هذا الامتحان.');
        }

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'duration_minutes' => ['required', 'integer', 'min:5', 'max:360'],
            'passing_score' => ['required', 'numeric', 'min:0'],
            'total_score' => ['required', 'numeric', 'min:1'],
            'is_active' => ['boolean'],
        ]);

        $exam->update($validated);

        AuditLogger::log(
            action: 'EXAM_UPDATED',
            description: "تعديل إعدادات الامتحان: {$exam->title} (#{$exam->id})",
            entity: $exam,
            userId: $user->id
        );

        return back()->with('success', 'تم حفظ تعديلات الامتحان بنجاح.');
    }

    /**
     * Trainee starts or resumes an interactive online exam.
     */
    public function take(Request $request, Exam $exam)
    {
        $user = $request->user();
        if (! $user->isTrainee()) {
            abort(403, 'اجتياز الاختبارات متاح حصرياً لحسابات المتربصين.');
        }

        $trainee = $user->trainee;
        if (! $trainee) {
            abort(404, 'ملف المتربص غير موجود.');
        }

        // Verify that exam is assigned to trainee's specialty
        if ($exam->specialty_id && (int) $exam->specialty_id !== (int) $trainee->specialty_id) {
            abort(403, 'هذا الامتحان مخصص لتخصص دراسي آخر وغير متاح لتخصصك الحالي.');
        }

        // Check if trainee already completed this exam
        $completedAttempt = TraineeExamAttempt::where('trainee_id', $trainee->id)
            ->where('exam_id', $exam->id)
            ->where('status', 'COMPLETED')
            ->first();

        if ($completedAttempt) {
            return redirect()->route('exams.result', $completedAttempt->id)
                ->with('info', 'لقد قمت بإجراء هذا الامتحان مسبقاً.');
        }

        // Load questions without revealing the correct option
        $questions = $exam->questions()
            ->select('id', 'exam_id', 'question_text', 'option_a', 'option_b', 'option_c', 'option_d', 'points')
            ->get();

        return Inertia::render('Exams/Take', [
            'exam' => [
                'id' => $exam->id,
                'title' => $exam->title,
                'description' => $exam->description,
                'duration_minutes' => $exam->duration_minutes,
                'total_score' => $exam->total_score,
                'passing_score' => $exam->passing_score,
            ],
            'questions' => $questions,
            'trainee' => $trainee,
        ]);
    }

    /**
     * Submit exam answers and automatically grade the attempt.
     */
    public function submit(Request $request, Exam $exam)
    {
        $user = $request->user();
        if (! $user->isTrainee()) {
            abort(403);
        }

        $trainee = $user->trainee;
        if (! $trainee) {
            abort(404);
        }

        // Verify that exam is assigned to trainee's specialty
        if ($exam->specialty_id && (int) $exam->specialty_id !== (int) $trainee->specialty_id) {
            abort(403, 'هذا الامتحان مخصص لتخصص دراسي آخر وغير متاح لتخصصك الحالي.');
        }

        $validated = $request->validate([
            'answers' => ['required', 'array'],
        ]);

        return DB::transaction(function () use ($exam, $trainee, $user, $validated) {
            $questions = $exam->questions()->get();
            $userAnswers = $validated['answers'];
            $calculatedScore = 0.00;

            foreach ($questions as $q) {
                $chosen = $userAnswers[$q->id] ?? null;
                if ($chosen && strtoupper($chosen) === $q->correct_option) {
                    $calculatedScore += (float) $q->points;
                }
            }

            $passed = $calculatedScore >= (float) $exam->passing_score;

            $attempt = TraineeExamAttempt::create([
                'trainee_id' => $trainee->id,
                'exam_id' => $exam->id,
                'started_at' => now()->subMinutes(15),
                'completed_at' => now(),
                'score' => $calculatedScore,
                'total_possible' => $exam->total_score,
                'status' => 'COMPLETED',
                'passed' => $passed,
                'answers' => $userAnswers,
            ]);

            AuditLogger::log(
                action: 'EXAM_COMPLETED',
                description: "أجرى المتربص {$trainee->first_name} {$trainee->last_name} امتحان: {$exam->title} وتحصل على علامة {$calculatedScore}/{$exam->total_score}",
                entity: $attempt,
                oldValues: null,
                newValues: [
                    'exam_id' => $exam->id,
                    'trainee_id' => $trainee->id,
                    'score' => $calculatedScore,
                    'passed' => $passed,
                ],
                userId: $user->id
            );

            return redirect()->route('exams.result', $attempt->id)
                ->with('success', 'تم تسجيل إجاباتك واحتساب النتيجة بنجاح.');
        });
    }

    /**
     * View detailed exam result sheet.
     */
    public function result(Request $request, TraineeExamAttempt $attempt): Response
    {
        $user = $request->user();
        $attempt->load([
            'exam.questions',
            'trainee.wilaya',
            'trainee.etablissement',
            'trainee.specialty',
        ]);

        // Authorization check: Trainee must own attempt, or user must have access to trainee
        if ($user->isTrainee() && (int) $attempt->trainee->user_id !== (int) $user->id) {
            abort(403, 'غير مصرح لك بالاطلاع على نتيجة هذا الامتحان.');
        }

        if ($user->isInstitutionAdmin() && (int) $attempt->trainee->etablissement_id !== (int) $user->etablissement_id) {
            abort(403);
        }

        if ($user->isDirectorateAdmin() && (int) $attempt->trainee->wilaya_id !== (int) $user->wilaya_id) {
            abort(403);
        }

        return Inertia::render('Exams/Result', [
            'attempt' => $attempt,
        ]);
    }
}
