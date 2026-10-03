<?php

namespace Tests\Feature;

use App\Models\Exam;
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
