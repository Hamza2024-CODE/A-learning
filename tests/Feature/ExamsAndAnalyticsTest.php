<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Etablissement;
use App\Models\Exam;
use App\Models\ExamQuestion;
use App\Models\Specialty;
use App\Models\Trainee;
use App\Models\TraineeExamAttempt;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ExamsAndAnalyticsTest extends TestCase
{
    use DatabaseTransactions;

    public function test_trainee_can_view_exams_catalog_and_take_exam(): void
    {
        $specialty = Specialty::first() ?? Specialty::create([
            'code' => 'INF-TEST',
            'name_ar' => 'إعلام آلي تجريبي',
            'is_active' => true,
        ]);

        $etab = Etablissement::where('IDDFEP', 16)->firstOrFail();

        // Create Trainee & User
        $traineeUser = User::create([
            'name' => 'Trainee Exam Tester',
            'username' => 'exam_tester_' . uniqid(),
            'email' => 'exam_' . uniqid() . '@example.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::TRAINEE->value,
            'wilaya_id' => 16,
            'etablissement_id' => $etab->IDetablissement,
            'must_change_password' => false,
        ]);

        $trainee = Trainee::create([
            'user_id' => $traineeUser->id,
            'wilaya_id' => 16,
            'etablissement_id' => $etab->IDetablissement,
            'specialty_id' => $specialty->id,
            'registration_code' => 'NJ-EXAM-' . uniqid(),
            'first_name' => 'Ahmed',
            'last_name' => 'Nigerien',
            'gender' => 'MALE',
            'birth_date' => '2001-01-01',
            'birth_place' => 'Niamey',
            'passport_number' => 'NE-EXAM-' . uniqid(),
            'status' => 'CERTIFIED',
        ]);

        // Create Exam with 2 questions
        $exam = Exam::create([
            'specialty_id' => $specialty->id,
            'title' => 'اختبار تحصيلي تجريبي',
            'duration_minutes' => 20,
            'total_score' => 20.00,
            'passing_score' => 10.00,
            'is_active' => true,
        ]);

        $q1 = ExamQuestion::create([
            'exam_id' => $exam->id,
            'question_text' => 'السؤال الأول التجريبي؟',
            'option_a' => 'الخيار أ الصحيح',
            'option_b' => 'الخيار ب',
            'option_c' => 'الخيار ج',
            'correct_option' => 'A',
            'points' => 10.00,
        ]);

        $q2 = ExamQuestion::create([
            'exam_id' => $exam->id,
            'question_text' => 'السؤال الثاني التجريبي؟',
            'option_a' => 'الخيار أ',
            'option_b' => 'الخيار ب الصحيح',
            'option_c' => 'الخيار ج',
            'correct_option' => 'B',
            'points' => 10.00,
        ]);

        // 1. Trainee views exams list
        $response = $this->actingAs($traineeUser)->get(route('exams.index'));
        $response->assertStatus(200);

        // 2. Trainee opens exam interface
        $takeResponse = $this->actingAs($traineeUser)->get(route('exams.take', $exam->id));
        $takeResponse->assertStatus(200);

        // 3. Trainee submits answers (one correct, one wrong -> score = 10.00 -> passed!)
        $submitResponse = $this->actingAs($traineeUser)->post(route('exams.submit', $exam->id), [
            'answers' => [
                $q1->id => 'A', // correct (+10)
                $q2->id => 'C', // wrong (0)
            ],
        ]);

        $attempt = TraineeExamAttempt::where('trainee_id', $trainee->id)
            ->where('exam_id', $exam->id)
            ->first();

        $this->assertNotNull($attempt);
        $this->assertEquals(10.00, $attempt->score);
        $this->assertTrue($attempt->passed);
        $this->assertEquals('COMPLETED', $attempt->status);

        $submitResponse->assertRedirect(route('exams.result', $attempt->id));

        // 4. Trainee can view own result sheet
        $resultResponse = $this->actingAs($traineeUser)->get(route('exams.result', $attempt->id));
        $resultResponse->assertStatus(200);

        // 5. Trying to retake a completed exam redirects to result sheet
        $retakeResponse = $this->actingAs($traineeUser)->get(route('exams.take', $exam->id));
        $retakeResponse->assertRedirect(route('exams.result', $attempt->id));
    }

    public function test_admin_can_view_analytics_dashboard(): void
    {
        $admin = User::create([
            'name' => 'Super Admin Analytics',
            'username' => 'analytics_admin_' . uniqid(),
            'email' => 'admin_analytics_' . uniqid() . '@example.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::SUPER_ADMIN->value,
            'must_change_password' => false,
        ]);

        $response = $this->actingAs($admin)->get(route('analytics.index'));
        $response->assertStatus(200);
    }
}
