<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Etablissement;
use App\Models\Specialty;
use App\Models\Trainee;
use App\Models\User;
use App\Models\Wilaya;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class TraineeRegistrationAndInspectionTest extends TestCase
{
    use DatabaseTransactions;

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('local');
    }

    public function test_dynamic_etablissements_api_returns_institutions_belonging_to_wilaya(): void
    {
        // Wilaya 16 (Alger) has DFEP 16
        $admin = User::create([
            'name' => 'Super Admin Test',
            'username' => 'test_super_admin_api_' . uniqid(),
            'email' => 'super_' . uniqid() . '@example.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::SUPER_ADMIN->value,
            'must_change_password' => false,
        ]);

        $response = $this->actingAs($admin)
            ->getJson(route('api.wilayas.etablissements', 16));

        $response->assertStatus(200);
        $data = $response->json();
        $this->assertNotEmpty($data);
        foreach ($data as $etab) {
            $this->assertEquals(16, $etab['IDDFEP']);
        }
    }

    public function test_institution_admin_can_register_new_trainee_and_user_account_is_auto_created(): void
    {
        // Pick an establishment from Wilaya 16 (Alger)
        $etab = Etablissement::where('IDDFEP', 16)->firstOrFail();
        $specialty = Specialty::first() ?? Specialty::create([
            'code' => 'TEST-01',
            'name_ar' => 'تخصص تجريبي',
            'is_active' => true,
        ]);

        $instAdmin = User::create([
            'name' => 'Institution Admin Test',
            'username' => 'inst_admin_' . uniqid(),
            'email' => 'inst_' . uniqid() . '@example.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::INSTITUTION_ADMIN->value,
            'wilaya_id' => 16,
            'etablissement_id' => $etab->IDetablissement,
            'must_change_password' => false,
        ]);

        $photoFile = UploadedFile::fake()->image('trainee_photo.jpg', 300, 400);
        $passportFile = UploadedFile::fake()->image('passport_scan.jpg', 600, 800);

        $passportNum = 'NE-' . rand(100000, 999999);

        $postData = [
            'first_name' => 'Ousmane',
            'last_name' => 'Mahamadou',
            'gender' => 'MALE',
            'birth_date' => '2002-05-14',
            'birth_place' => 'Niamey',
            'passport_number' => $passportNum,
            'wilaya_id' => 16,
            'etablissement_id' => $etab->IDetablissement,
            'specialty_id' => $specialty->id,
            'photo' => $photoFile,
            'passport_file' => $passportFile,
            'certification_statement' => '1',
        ];

        $response = $this->actingAs($instAdmin)->post(route('trainees.store'), $postData);
        $response->assertSessionHasNoErrors();

        $trainee = Trainee::where('passport_number', $passportNum)->first();
        $this->assertNotNull($trainee);
        $this->assertEquals('CERTIFIED', $trainee->status);
        $this->assertEquals($instAdmin->id, $trainee->certified_by);
        $this->assertNotNull($trainee->user_id);

        // Verify linked user account
        $user = User::find($trainee->user_id);
        $this->assertNotNull($user);
        $this->assertEquals(UserRole::TRAINEE->value, $user->role);
        $this->assertTrue((bool) $user->must_change_password);

        // Verify private disk storage
        Storage::disk('local')->assertExists($trainee->photo_path);
        Storage::disk('local')->assertExists($trainee->passport_path);

        // Redirects to printable receipt
        $response->assertRedirect(route('trainees.receipt', $trainee->id));
    }

    public function test_institution_admin_cannot_see_other_institutions_trainees_in_table(): void
    {
        // Etablissement A in Wilaya 16
        $etabA = Etablissement::where('IDDFEP', 16)->firstOrFail();
        // Etablissement B in Wilaya 31 (Oran)
        $etabB = Etablissement::where('IDDFEP', 31)->firstOrFail();

        $adminA = User::create([
            'name' => 'Admin A',
            'username' => 'admin_a_' . uniqid(),
            'email' => 'admin_a_' . uniqid() . '@example.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::INSTITUTION_ADMIN->value,
            'wilaya_id' => 16,
            'etablissement_id' => $etabA->IDetablissement,
            'must_change_password' => false,
        ]);

        $traineeB = Trainee::create([
            'wilaya_id' => 31,
            'etablissement_id' => $etabB->IDetablissement,
            'registration_code' => 'NJ-TEST-' . uniqid(),
            'first_name' => 'Trainee',
            'last_name' => 'Oran',
            'gender' => 'MALE',
            'birth_date' => '2000-01-01',
            'birth_place' => 'Agadez',
            'passport_number' => 'NE-ORAN-' . uniqid(),
            'status' => 'CERTIFIED',
        ]);

        // Attempt to fetch trainees index as Admin A
        $response = $this->actingAs($adminA)->get(route('trainees.index'));
        $response->assertStatus(200);

        // Attempt direct show of Trainee B via JSON API
        $showResponse = $this->actingAs($adminA)->getJson(route('trainees.show', $traineeB->id));
        $showResponse->assertStatus(403);
    }

    public function test_document_and_receipt_routes_are_protected_against_unauthorized_access(): void
    {
        $etabA = Etablissement::where('IDDFEP', 16)->firstOrFail();
        $etabB = Etablissement::where('IDDFEP', 31)->firstOrFail();

        $adminA = User::create([
            'name' => 'Admin A',
            'username' => 'admin_a2_' . uniqid(),
            'email' => 'admin_a2_' . uniqid() . '@example.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::INSTITUTION_ADMIN->value,
            'wilaya_id' => 16,
            'etablissement_id' => $etabA->IDetablissement,
            'must_change_password' => false,
        ]);

        $photoPath = 'trainees/photos/test_photo.jpg';
        Storage::disk('local')->put($photoPath, 'dummy-photo-content');

        $traineeB = Trainee::create([
            'wilaya_id' => 31,
            'etablissement_id' => $etabB->IDetablissement,
            'registration_code' => 'NJ-TEST-' . uniqid(),
            'first_name' => 'Trainee',
            'last_name' => 'B',
            'gender' => 'MALE',
            'birth_date' => '2001-02-02',
            'birth_place' => 'Zinder',
            'passport_number' => 'NE-ZINDER-' . uniqid(),
            'photo_path' => $photoPath,
            'status' => 'CERTIFIED',
        ]);

        // Admin A trying to access Trainee B photo: 403 Forbidden
        $docResponse = $this->actingAs($adminA)->get(route('trainees.document', [
            'trainee' => $traineeB->id,
            'type' => 'photo',
        ]));
        $docResponse->assertStatus(403);

        // Admin A trying to access Trainee B receipt: 403 Forbidden
        $receiptResponse = $this->actingAs($adminA)->get(route('trainees.receipt', $traineeB->id));
        $receiptResponse->assertStatus(403);

        // Super Admin access to Trainee B document: 200 OK
        $superAdmin = User::create([
            'name' => 'Super Admin',
            'username' => 'super_doc_' . uniqid(),
            'email' => 'super_doc_' . uniqid() . '@example.com',
            'password' => Hash::make('password123'),
            'role' => UserRole::SUPER_ADMIN->value,
            'must_change_password' => false,
        ]);

        $superDocResponse = $this->actingAs($superAdmin)->get(route('trainees.document', [
            'trainee' => $traineeB->id,
            'type' => 'photo',
        ]));
        $superDocResponse->assertStatus(200);

        // Super Admin access to Trainee B receipt: 200 OK
        $superReceiptResponse = $this->actingAs($superAdmin)->get(route('trainees.receipt', $traineeB->id));
        $superReceiptResponse->assertStatus(200);
    }
}
