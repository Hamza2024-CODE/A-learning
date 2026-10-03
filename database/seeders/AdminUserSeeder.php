<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use RuntimeException;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $password = env('INITIAL_ADMIN_PASSWORD');

        if (empty($password)) {
            if (app()->isProduction()) {
                throw new RuntimeException(
                    'SECURITY ERROR: INITIAL_ADMIN_PASSWORD must be configured in production environment before running seeders.'
                );
            }

            // Secure development default password
            $password = 'Admin@Nj2026!';
        }

        User::updateOrCreate(
            ['username' => 'superadmin'],
            [
                'name' => 'المشرف العام — وزارة التكوين المهني',
                'email' => 'admin@mfep.gov.dz',
                'password' => Hash::make($password),
                'role' => 'SUPER_ADMIN',
                'wilaya_id' => null,
                'etablissement_id' => null,
                'must_change_password' => true,
                'email_verified_at' => now(),
            ]
        );
    }
}
