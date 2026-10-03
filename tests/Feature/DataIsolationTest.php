<?php

namespace Tests\Feature;

use App\Models\Etablissement;
use App\Models\Trainee;
use App\Models\User;
use App\Models\Wilaya;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Support\Facades\Gate;
use Tests\TestCase;

class DataIsolationTest extends TestCase
{
    use DatabaseTransactions;

    protected User $directorateA;
    protected User $institutionAdminA;
    protected User $traineeUserA;
    protected Trainee $traineeA;
    protected Etablissement $etsA;

    protected User $directorateB;
    protected User $institutionAdminB;
    protected User $traineeUserB;
    protected Trainee $traineeB;
    protected Etablissement $etsB;

    protected function setUp(): void
    {
        parent::setUp();

        // 1. Setup Wilaya A (Adrar: IDWilayaa = 1)
        $this->etsA = Etablissement::where('IDDFEP', 1)->firstOrFail();

        $this->directorateA = User::create([
            'name' => 'DFEP Adrar Director',
            'username' => 'dfep_adrar_01',
            'email' => 'dfep01@test.local',
            'password' => 'Password123!',
            'role' => 'DIRECTORATE_ADMIN',
            'wilaya_id' => 1,
            'must_change_password' => false,
        ]);

        $this->institutionAdminA = User::create([
            'name' => 'Institution A Director',
            'username' => 'inst_adrar_01',
            'email' => 'inst01@test.local',
            'password' => 'Password123!',
            'role' => 'INSTITUTION_ADMIN',
            'wilaya_id' => 1,
            'etablissement_id' => $this->etsA->IDetablissement,
            'must_change_password' => false,
        ]);

        $this->traineeUserA = User::create([
            'name' => 'Abdoulaye Trainee A',
            'username' => 'trainee_a_01',
            'email' => 'trainee_a@test.local',
            'password' => 'Password123!',
            'role' => 'TRAINEE',
            'wilaya_id' => 1,
            'etablissement_id' => $this->etsA->IDetablissement,
            'must_change_password' => false,
        ]);

        $this->traineeA = Trainee::create([
            'user_id' => $this->traineeUserA->id,
            'etablissement_id' => $this->etsA->IDetablissement,
            'wilaya_id' => 1,
            'registration_code' => 'NJ-2026-TEST-A1',
            'first_name' => 'Abdoulaye',
            'last_name' => 'Seydou',
            'gender' => 'MALE',
            'birth_date' => '2003-01-10',
            'birth_place' => 'Niamey',
            'passport_number' => 'NIG11111111',
            'status' => 'ACTIVE',
        ]);

        // 2. Setup Wilaya B (Chlef: IDWilayaa = 2)
        $this->etsB = Etablissement::where('IDDFEP', 2)->firstOrFail();

        $this->directorateB = User::create([
            'name' => 'DFEP Chlef Director',
            'username' => 'dfep_chlef_02',
            'email' => 'dfep02@test.local',
            'password' => 'Password123!',
            'role' => 'DIRECTORATE_ADMIN',
            'wilaya_id' => 2,
            'must_change_password' => false,
        ]);

        $this->institutionAdminB = User::create([
            'name' => 'Institution B Director',
            'username' => 'inst_chlef_02',
            'email' => 'inst02@test.local',
            'password' => 'Password123!',
            'role' => 'INSTITUTION_ADMIN',
            'wilaya_id' => 2,
            'etablissement_id' => $this->etsB->IDetablissement,
            'must_change_password' => false,
        ]);

        $this->traineeUserB = User::create([
            'name' => 'Mahamadou Trainee B',
            'username' => 'trainee_b_02',
            'email' => 'trainee_b@test.local',
            'password' => 'Password123!',
            'role' => 'TRAINEE',
            'wilaya_id' => 2,
            'etablissement_id' => $this->etsB->IDetablissement,
            'must_change_password' => false,
        ]);

        $this->traineeB = Trainee::create([
            'user_id' => $this->traineeUserB->id,
            'etablissement_id' => $this->etsB->IDetablissement,
            'wilaya_id' => 2,
            'registration_code' => 'NJ-2026-TEST-B2',
            'first_name' => 'Mahamadou',
            'last_name' => 'Issoufou',
            'gender' => 'MALE',
            'birth_date' => '2004-03-25',
            'birth_place' => 'Maradi',
            'passport_number' => 'NIG22222222',
            'status' => 'ACTIVE',
        ]);
    }

    /**
     * Test Directorate A can access its own institutions & trainees, but blocked (403) from Wilaya B.
     */
    public function test_directorate_isolation(): void
    {
        // Allowed within Wilaya A
        $resInstA = $this->actingAs($this->directorateA)->get("/directorate/institutions/{$this->etsA->IDetablissement}");
        $resInstA->assertStatus(200);

        $resTraineeA = $this->actingAs($this->directorateA)->get("/directorate/trainees/{$this->traineeA->id}");
        $resTraineeA->assertStatus(200);

        // FORBIDDEN when attempting to access Wilaya B data
        $resInstB = $this->actingAs($this->directorateA)->get("/directorate/institutions/{$this->etsB->IDetablissement}");
        $resInstB->assertStatus(403);

        $resTraineeB = $this->actingAs($this->directorateA)->get("/directorate/trainees/{$this->traineeB->id}");
        $resTraineeB->assertStatus(403);
    }

    /**
     * Test Institution Admin A can access its own trainees, but blocked (403) from Institution B.
     */
    public function test_institution_isolation(): void
    {
        // Allowed within Institution A
        $resTraineeA = $this->actingAs($this->institutionAdminA)->get("/institution/trainees/{$this->traineeA->id}");
        $resTraineeA->assertStatus(200);

        // FORBIDDEN when attempting to access Institution B's trainee
        $resTraineeB = $this->actingAs($this->institutionAdminA)->get("/institution/trainees/{$this->traineeB->id}");
        $resTraineeB->assertStatus(403);
    }

    /**
     * Test Trainee A can access own profile, but blocked (403) from Trainee B.
     */
    public function test_trainee_isolation(): void
    {
        // Trainee A dashboard renders 200
        $resTraineeA = $this->actingAs($this->traineeUserA)->get('/trainee/dashboard');
        $resTraineeA->assertStatus(200);

        // FORBIDDEN when attempting to access Trainee B
        $resOther = $this->actingAs($this->traineeUserA)->get("/trainee/other/{$this->traineeB->id}");
        $resOther->assertStatus(403);
    }

    /**
     * Test Laravel Policy Gate behavior for data scopes.
     */
    public function test_trainee_policy_gates(): void
    {
        // Institution Admin A Policy checks
        $this->assertTrue($this->institutionAdminA->can('view', $this->traineeA));
        $this->assertFalse($this->institutionAdminA->can('view', $this->traineeB));

        // Directorate Admin A Policy checks
        $this->assertTrue($this->directorateA->can('view', $this->traineeA));
        $this->assertFalse($this->directorateA->can('view', $this->traineeB));

        // Trainee User A Policy checks
        $this->assertTrue($this->traineeUserA->can('view', $this->traineeA));
        $this->assertFalse($this->traineeUserA->can('view', $this->traineeB));
    }
}
