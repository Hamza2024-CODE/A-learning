<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Trainee;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoAccountsSeeder extends Seeder
{
    public function run(): void
    {
        $password = 'Admin@Nj2026!';
        $hashed = Hash::make($password);

        // 1. SUPER_ADMIN
        $super = User::updateOrCreate(
            ['username' => 'superadmin'],
            [
                'name' => 'المشرف العام — وزارة التكوين المهني',
                'email' => 'admin@mfep.gov.dz',
                'password' => $hashed,
                'role' => 'SUPER_ADMIN',
                'wilaya_id' => null,
                'etablissement_id' => null,
                'must_change_password' => false,
                'email_verified_at' => now(),
            ]
        );

        // 2. MINISTRY_ADMIN
        User::updateOrCreate(
            ['username' => 'ministry'],
            [
                'name' => 'مسؤول الإدارة المركزية — وزارة التكوين المهني',
                'email' => 'direction@mfep.gov.dz',
                'password' => $hashed,
                'role' => 'MINISTRY_ADMIN',
                'wilaya_id' => null,
                'etablissement_id' => null,
                'must_change_password' => false,
                'email_verified_at' => now(),
            ]
        );

        // 3. DIRECTORATE_ADMIN (Alger DFEP)
        User::updateOrCreate(
            ['username' => 'directorate_16'],
            [
                'name' => 'مديرية التكوين والتعليم المهنيين — ولاية الجزائر',
                'email' => 'dfep16@mfep.gov.dz',
                'password' => $hashed,
                'role' => 'DIRECTORATE_ADMIN',
                'wilaya_id' => 16,
                'etablissement_id' => null,
                'must_change_password' => false,
                'email_verified_at' => now(),
            ]
        );

        // 4. INSTITUTION_ADMIN
        User::updateOrCreate(
            ['username' => 'inst_admin_1'],
            [
                'name' => 'إدارة المعهد التكويني — باب الواد الجزائر',
                'email' => 'ets6@mfep.gov.dz',
                'password' => $hashed,
                'role' => 'INSTITUTION_ADMIN',
                'wilaya_id' => 16,
                'etablissement_id' => 6,
                'must_change_password' => false,
                'email_verified_at' => now(),
            ]
        );

        // 5. TRAINEE
        $traineeUser = User::updateOrCreate(
            ['username' => 'NE1234567'],
            [
                'name' => 'عمر موسى إبراهيم',
                'email' => 'trainee.niger@mfep.gov.dz',
                'password' => $hashed,
                'role' => 'TRAINEE',
                'wilaya_id' => 16,
                'etablissement_id' => 6,
                'must_change_password' => false,
                'email_verified_at' => now(),
            ]
        );

        Trainee::updateOrCreate(
            ['passport_number' => 'NE1234567'],
            [
                'user_id' => $traineeUser->id,
                'etablissement_id' => 6,
                'wilaya_id' => 16,
                'specialty_id' => 1,
                'registration_code' => 'REG-2026-NE001',
                'first_name' => 'عمر',
                'last_name' => 'موسى إبراهيم',
                'gender' => 'MALE',
                'birth_date' => '2002-05-14',
                'birth_place' => 'نيامي، النيجر',
                'passport_number' => 'NE1234567',
                'status' => 'CERTIFIED',
                'certification_statement' => 'تم استيفاء وتأكيد جميع الوثائق الرسمية للمتربص الدولي',
                'certified_at' => now(),
                'certified_by' => $super->id,
            ]
        );
    }
}
