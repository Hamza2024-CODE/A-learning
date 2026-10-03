<?php

namespace Tests\Feature;

use App\Models\Exam;
use App\Models\Specialty;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Tests\TestCase;

class AdminManagementTest extends TestCase
{
    use DatabaseTransactions;

    public function test_super_admin_can_view_users_list_and_toggle_status(): void
    {
        $admin = User::where('role', 'SUPER_ADMIN')->first();
        $targetUser = User::where('role', 'TRAINEE')->first();

        $this->actingAs($admin);

        // View users page
        $response = $this->get(route('admin.users.index'));
        $response->assertStatus(200);

        // Toggle user status to inactive
        $toggleResponse = $this->patch(route('admin.users.toggle-status', $targetUser));
        $toggleResponse->assertRedirect();

        $targetUser->refresh();
        $this->assertFalse((bool) $targetUser->is_active);

        // Inactive user cannot login
        $this->post('/logout');
        $loginResponse = $this->post('/login', [
            'username' => $targetUser->username,
            'password' => 'Admin@Nj2026!',
        ]);
        $loginResponse->assertSessionHasErrors('username');
        $this->assertGuest();
    }

    public function test_super_admin_can_create_new_user(): void
    {
        $admin = User::where('role', 'SUPER_ADMIN')->first();
        $this->actingAs($admin);

        $unique = rand(1000, 9999);
        $response = $this->post(route('admin.users.store'), [
            'name' => "New Admin User {$unique}",
            'username' => "new_user_{$unique}",
            'email' => "new_user_{$unique}@mfep.gov.dz",
            'password' => 'SecurePass2026!',
            'role' => 'DIRECTORATE_ADMIN',
            'wilaya_id' => 16,
            'is_active' => true,
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        $this->assertDatabaseHas('users', [
            'username' => "new_user_{$unique}",
            'email' => "new_user_{$unique}@mfep.gov.dz",
            'role' => 'DIRECTORATE_ADMIN',
            'wilaya_id' => 16,
        ]);
    }

    public function test_super_admin_cannot_deactivate_self(): void
    {
        $admin = User::where('role', 'SUPER_ADMIN')->first();
        $this->actingAs($admin);

        $response = $this->patch(route('admin.users.toggle-status', $admin));
        $response->assertRedirect();
        $response->assertSessionHas('error');

        $admin->refresh();
        $this->assertTrue((bool) $admin->is_active);
    }

    public function test_admin_can_create_new_exam(): void
    {
        $admin = User::where('role', 'SUPER_ADMIN')->first();
        $this->actingAs($admin);
        $specialty = Specialty::first();

        $title = 'Automated Test Exam ' . rand(100, 999);
        $response = $this->post(route('exams.store'), [
            'title' => $title,
            'specialty_id' => $specialty->id,
            'description' => 'Test exam description created by test',
            'duration_minutes' => 60,
            'passing_score' => 10,
            'total_score' => 20,
            'is_active' => true,
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        $this->assertDatabaseHas('exams', [
            'title' => $title,
            'specialty_id' => $specialty->id,
            'duration_minutes' => 60,
        ]);
    }

    public function test_admin_can_create_and_toggle_specialty(): void
    {
        $admin = User::where('role', 'SUPER_ADMIN')->first();
        $this->actingAs($admin);

        $code = 'SPEC-' . rand(1000, 9999);
        $response = $this->post(route('specialties.store'), [
            'name_ar' => 'تخصص تجريبي للاختبار ' . $code,
            'name_fr' => 'Specialite Test ' . $code,
            'code' => $code,
            'description' => 'وصف تجريبي للتخصص الجديد',
            'is_active' => true,
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        $specialty = Specialty::where('code', $code)->first();
        $this->assertNotNull($specialty);
        $this->assertTrue((bool) $specialty->is_active);

        // Toggle active status
        $toggleResponse = $this->patch(route('specialties.toggle-active', $specialty));
        $toggleResponse->assertRedirect();

        $specialty->refresh();
        $this->assertFalse((bool) $specialty->is_active);
    }

    public function test_admin_can_toggle_and_update_exam(): void
    {
        $admin = User::where('role', 'SUPER_ADMIN')->first();
        $this->actingAs($admin);

        $exam = Exam::first();
        $initialStatus = (bool) $exam->is_active;

        // Toggle active status
        $toggleResponse = $this->patch(route('exams.toggle-active', $exam));
        $toggleResponse->assertRedirect();

        $exam->refresh();
        $this->assertSame(!$initialStatus, (bool) $exam->is_active);

        // Update exam parameters
        $updateResponse = $this->put(route('exams.update', $exam), [
            'title' => 'Updated Exam Title ' . rand(100, 999),
            'description' => 'Updated test description',
            'duration_minutes' => 45,
            'passing_score' => 12,
            'total_score' => 20,
            'is_active' => true,
        ]);
        $updateResponse->assertRedirect();

        $exam->refresh();
        $this->assertSame(45, (int) $exam->duration_minutes);
        $this->assertSame(12, (int) $exam->passing_score);
    }
}
