<?php

namespace Tests\Feature;

use App\Models\Etablissement;
use App\Models\User;
use App\Models\Wilaya;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthAndRbacTest extends TestCase
{
    use DatabaseTransactions;

    /**
     * Test successful login with username and session regeneration.
     */
    public function test_user_can_login_with_valid_username_and_session_is_regenerated(): void
    {
        $user = User::create([
            'name' => 'Admin Test User',
            'username' => 'test_admin_user',
            'email' => 'admin_test@test.local',
            'password' => 'Password123!',
            'role' => 'SUPER_ADMIN',
            'must_change_password' => false,
        ]);

        $response = $this->post('/login', [
            'username' => 'test_admin_user',
            'password' => 'Password123!',
        ]);

        $this->assertAuthenticatedAs($user);
        $response->assertRedirect('/admin/dashboard');

        // Check audit log
        $this->assertDatabaseHas('audit_logs', [
            'user_id' => $user->id,
            'action' => 'LOGIN_SUCCESS',
        ]);
    }

    /**
     * Test login failure with generic error and audit logging.
     */
    public function test_login_fails_with_invalid_credentials_and_logs_failure(): void
    {
        $response = $this->post('/login', [
            'username' => 'non_existent_user',
            'password' => 'WrongPassword',
        ]);

        $this->assertGuest();
        $response->assertSessionHasErrors('username');

        $this->assertDatabaseHas('audit_logs', [
            'action' => 'LOGIN_FAILED',
        ]);
    }

    /**
     * Test user logout and audit log.
     */
    public function test_user_can_logout_and_audit_log_is_recorded(): void
    {
        $user = User::create([
            'name' => 'Logout Test User',
            'username' => 'test_logout_user',
            'email' => 'logout_test@test.local',
            'password' => 'Password123!',
            'role' => 'SUPER_ADMIN',
            'must_change_password' => false,
        ]);

        $response = $this->actingAs($user)->post('/logout');

        $this->assertGuest();
        $response->assertRedirect('/');

        $this->assertDatabaseHas('audit_logs', [
            'user_id' => $user->id,
            'action' => 'LOGOUT',
        ]);
    }

    /**
     * Test must_change_password middleware forces redirect to change-password.
     */
    public function test_user_with_must_change_password_is_redirected_to_change_password(): void
    {
        $user = User::create([
            'name' => 'Must Change User',
            'username' => 'must_change_user',
            'email' => 'mustchange@test.local',
            'password' => 'OldPassword123!',
            'role' => 'SUPER_ADMIN',
            'must_change_password' => true,
        ]);

        // Attempting to access admin dashboard should be blocked
        $response = $this->actingAs($user)->get('/admin/dashboard');
        $response->assertRedirect('/account/change-password');

        // Can access change-password screen
        $screenResponse = $this->actingAs($user)->get('/account/change-password');
        $screenResponse->assertStatus(200);

        // Can submit change password
        $updateResponse = $this->actingAs($user)->post('/account/change-password', [
            'current_password' => 'OldPassword123!',
            'password' => 'BrandNewPassword123!',
            'password_confirmation' => 'BrandNewPassword123!',
        ]);

        $updateResponse->assertRedirect('/admin/dashboard');

        $user->refresh();
        $this->assertFalse($user->must_change_password);
        $this->assertTrue(Hash::check('BrandNewPassword123!', $user->password));

        $this->assertDatabaseHas('audit_logs', [
            'user_id' => $user->id,
            'action' => 'PASSWORD_CHANGED',
        ]);
    }

    /**
     * Test role-based redirects after login for all 5 roles.
     */
    public function test_role_based_login_redirects(): void
    {
        $roles = [
            'SUPER_ADMIN' => '/admin/dashboard',
            'MINISTRY_ADMIN' => '/ministry/dashboard',
            'DIRECTORATE_ADMIN' => '/directorate/dashboard',
            'INSTITUTION_ADMIN' => '/institution/dashboard',
            'TRAINEE' => '/trainee/dashboard',
        ];

        foreach ($roles as $role => $expectedRedirect) {
            $user = User::create([
                'name' => "Test {$role}",
                'username' => "user_{$role}",
                'email' => "user_{$role}@test.local",
                'password' => 'Pass12345!',
                'role' => $role,
                'must_change_password' => false,
            ]);

            $response = $this->post('/login', [
                'username' => "user_{$role}",
                'password' => 'Pass12345!',
            ]);

            $response->assertRedirect($expectedRedirect);
            $this->actingAs($user)->post('/logout');
        }
    }

    /**
     * Test unauthorized role access is forbidden (403).
     */
    public function test_directorate_admin_cannot_access_super_admin_area(): void
    {
        $directorateUser = User::create([
            'name' => 'Directorate Admin',
            'username' => 'dfep_user_01',
            'email' => 'dfep@test.local',
            'password' => 'Pass12345!',
            'role' => 'DIRECTORATE_ADMIN',
            'wilaya_id' => 16,
            'must_change_password' => false,
        ]);

        // Accessing admin endpoint should return 403 Forbidden
        $response = $this->actingAs($directorateUser)->get('/admin/dashboard');
        $response->assertStatus(403);

        $this->assertDatabaseHas('audit_logs', [
            'user_id' => $directorateUser->id,
            'action' => 'UNAUTHORIZED_ACCESS_ATTEMPT',
        ]);
    }
}
