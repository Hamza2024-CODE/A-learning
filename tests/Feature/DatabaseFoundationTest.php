<?php

namespace Tests\Feature;

use App\Models\Etablissement;
use App\Models\Specialty;
use App\Models\Trainee;
use App\Models\User;
use App\Models\Wilaya;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class DatabaseFoundationTest extends TestCase
{
    /**
     * Test 1: إمكانية الاتصال بقاعدة البيانات.
     */
    public function test_1_database_connection_is_successful(): void
    {
        $result = DB::select('SELECT 1 as connected');
        $this->assertNotEmpty($result);
        $this->assertEquals(1, $result[0]->connected);
    }

    /**
     * Test 2: وجود 59 سجلاً في wilaya.
     */
    public function test_2_wilaya_table_has_59_records(): void
    {
        $count = Wilaya::count();
        $this->assertEquals(59, $count, 'Wilaya table should contain exactly 59 records (58 wilayas + code 99 abroad).');

        $abroad = Wilaya::where('IDWilayaa', 99)->first();
        $this->assertNotNull($abroad);
        $this->assertEquals('في الخارج', $abroad->Nom);
    }

    /**
     * Test 3: وجود 2046 مؤسسة في etablissement.
     */
    public function test_3_etablissement_table_has_2046_records(): void
    {
        $count = Etablissement::count();
        $this->assertEquals(2046, $count, 'Etablissement table should contain exactly 2046 records.');
    }

    /**
     * Test 4: وجود علاقة صحيحة بين مؤسسة وWilaya.
     */
    public function test_4_etablissement_belongs_to_wilaya_relationship(): void
    {
        // Sample establishment: e.g. IDetablissement 4 is in Djelfa (IDDFEP = 17)
        $ets = Etablissement::where('IDetablissement', 4)->first();
        $this->assertNotNull($ets);
        $this->assertEquals(17, $ets->IDDFEP);

        $wilaya = $ets->wilaya;
        $this->assertNotNull($wilaya);
        $this->assertEquals(17, $wilaya->IDWilayaa);
        $this->assertEquals('الجلفة', $wilaya->Nom);

        // Check inverse relationship
        $hasEts = $wilaya->etablissements()->where('IDetablissement', 4)->exists();
        $this->assertTrue($hasEts);
    }

    /**
     * Test 5: إمكانية إنشاء Trainee مرتبط بمؤسسة وWilaya.
     */
    public function test_5_can_create_trainee_associated_with_etablissement_and_wilaya(): void
    {
        $ets = Etablissement::first();
        $this->assertNotNull($ets);

        $trainee = Trainee::create([
            'registration_code' => 'TEST-NJ-2026-0001',
            'etablissement_id' => $ets->IDetablissement,
            'wilaya_id' => $ets->IDDFEP,
            'first_name' => 'Moussa',
            'last_name' => 'Ibrahim',
            'gender' => 'MALE',
            'birth_date' => '2002-05-15',
            'birth_place' => 'Niamey',
            'passport_number' => 'NIG12345678',
            'status' => 'DRAFT',
        ]);

        $this->assertDatabaseHas('trainees', [
            'registration_code' => 'TEST-NJ-2026-0001',
            'passport_number' => 'NIG12345678',
        ]);

        $this->assertEquals($ets->IDetablissement, $trainee->etablissement->IDetablissement);
        $this->assertEquals($ets->IDDFEP, $trainee->wilaya->IDWilayaa);

        // Clean up
        $trainee->delete();
    }

    /**
     * Test 6: عدم إمكانية إنشاء Trainee بدون مؤسسة إذا كانت العلاقة إلزامية.
     */
    public function test_6_cannot_create_trainee_without_etablissement(): void
    {
        $this->expectException(QueryException::class);

        Trainee::create([
            'registration_code' => 'TEST-INVALID-0002',
            'etablissement_id' => null, // Required
            'wilaya_id' => 16,
            'first_name' => 'Ali',
            'last_name' => 'Oumarou',
            'gender' => 'MALE',
            'birth_date' => '2001-01-01',
            'birth_place' => 'Agadez',
            'passport_number' => 'NIG99999999',
            'status' => 'DRAFT',
        ]);
    }

    /**
     * Test 7: عدم تخزين password كنص صريح.
     */
    public function test_7_passwords_are_not_stored_as_plain_text(): void
    {
        $rawPassword = 'SecretPassword123!';
        $user = User::create([
            'name' => 'Test Trainee Account',
            'username' => 'test_trainee_01',
            'email' => 'trainee01@test.local',
            'password' => $rawPassword, // cast 'hashed' automatically hashes
            'role' => 'TRAINEE',
        ]);

        // Direct query to check raw DB string
        $dbPassword = DB::table('users')->where('id', $user->id)->value('password');

        $this->assertNotEquals($rawPassword, $dbPassword);
        $this->assertTrue(Hash::check($rawPassword, $dbPassword));
        $this->assertTrue(str_starts_with($dbPassword, '$2y$') || str_starts_with($dbPassword, '$2a$'));

        // Clean up
        $user->delete();
    }

    /**
     * Test 8: وجود العلاقة User -> Trainee.
     */
    public function test_8_user_has_one_trainee_relationship(): void
    {
        $ets = Etablissement::first();

        $user = User::create([
            'name' => 'Amadou Dan Baki',
            'username' => 'nj_amadou_01',
            'email' => 'amadou@test.local',
            'password' => 'SecurePass2026!',
            'role' => 'TRAINEE',
            'etablissement_id' => $ets->IDetablissement,
            'wilaya_id' => $ets->IDDFEP,
        ]);

        $trainee = Trainee::create([
            'user_id' => $user->id,
            'registration_code' => 'NJ-2026-AMADOU-01',
            'etablissement_id' => $ets->IDetablissement,
            'wilaya_id' => $ets->IDDFEP,
            'first_name' => 'Amadou',
            'last_name' => 'Dan Baki',
            'gender' => 'MALE',
            'birth_date' => '2003-08-20',
            'birth_place' => 'Zinder',
            'passport_number' => 'NIG55443322',
            'status' => 'ACTIVE',
        ]);

        // Test User -> Trainee
        $this->assertNotNull($user->trainee);
        $this->assertEquals($trainee->id, $user->trainee->id);

        // Test Trainee -> User
        $this->assertNotNull($trainee->user);
        $this->assertEquals($user->id, $trainee->user->id);

        // Clean up
        $trainee->delete();
        $user->delete();
    }
}
