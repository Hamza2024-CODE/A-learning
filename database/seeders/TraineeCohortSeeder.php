<?php

namespace Database\Seeders;

use App\Models\Etablissement;
use App\Models\Exam;
use App\Models\Specialty;
use App\Models\Trainee;
use App\Models\TraineeExamAttempt;
use App\Models\User;
use App\Models\Wilaya;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class TraineeCohortSeeder extends Seeder
{
    public function run(): void
    {
        $superAdmin = User::where('role', 'SUPER_ADMIN')->first();
        $password = Hash::make('Admin@Nj2026!');

        $centerWilayas = [
            16 => 6,   // Alger - Bab El Oued
            31 => 105, // Oran - Bethioua
            25 => 39,  // Constantine
            30 => 445, // Ouargla
            23 => 397, // Annaba
            9  => 222, // Blida
            13 => 274, // Tlemcen
        ];

        $specialties = Specialty::where('is_active', true)->get()->keyBy('id');
        if ($specialties->isEmpty()) {
            return;
        }

        $traineesData = [
            [
                'first_name' => 'عمر',
                'last_name' => 'موسى إبراهيم',
                'gender' => 'MALE',
                'birth_date' => '2002-05-14',
                'birth_place' => 'نيامي، النيجر',
                'passport' => 'NE1234567',
                'reg_code' => 'REG-2026-NE001',
                'wilaya_id' => 16,
                'specialty_id' => 1,
                'status' => 'CERTIFIED',
                'months_ago' => 7,
                'score' => 20.0,
            ],
            [
                'first_name' => 'فاطمة',
                'last_name' => 'عبد الله مامان',
                'gender' => 'FEMALE',
                'birth_date' => '2003-08-22',
                'birth_place' => 'مارادي، النيجر',
                'passport' => 'NE1000002',
                'reg_code' => 'REG-2026-NE002',
                'wilaya_id' => 16,
                'specialty_id' => 1,
                'status' => 'CERTIFIED',
                'months_ago' => 7,
                'score' => 17.5,
            ],
            [
                'first_name' => 'إبراهيم',
                'last_name' => 'سيسيه تاندجا',
                'gender' => 'MALE',
                'birth_date' => '2001-11-03',
                'birth_place' => 'زيندر، النيجر',
                'passport' => 'NE1000003',
                'reg_code' => 'REG-2026-NE003',
                'wilaya_id' => 31,
                'specialty_id' => 6,
                'status' => 'CERTIFIED',
                'months_ago' => 6,
                'score' => 18.0,
            ],
            [
                'first_name' => 'عائشة',
                'last_name' => 'أمادو ديالو',
                'gender' => 'FEMALE',
                'birth_date' => '2003-02-19',
                'birth_place' => 'نيامي، النيجر',
                'passport' => 'NE1000004',
                'reg_code' => 'REG-2026-NE004',
                'wilaya_id' => 31,
                'specialty_id' => 6,
                'status' => 'CERTIFIED',
                'months_ago' => 6,
                'score' => 16.5,
            ],
            [
                'first_name' => 'مامادو',
                'last_name' => 'باه كايتا',
                'gender' => 'MALE',
                'birth_date' => '2002-09-10',
                'birth_place' => 'طاهوا، النيجر',
                'passport' => 'NE1000005',
                'reg_code' => 'REG-2026-NE005',
                'wilaya_id' => 25,
                'specialty_id' => 3,
                'status' => 'CERTIFIED',
                'months_ago' => 5,
                'score' => 15.0,
            ],
            [
                'first_name' => 'مريم',
                'last_name' => 'ساليفو إسوفو',
                'gender' => 'FEMALE',
                'birth_date' => '2004-01-30',
                'birth_place' => 'دوسو، النيجر',
                'passport' => 'NE1000006',
                'reg_code' => 'REG-2026-NE006',
                'wilaya_id' => 25,
                'specialty_id' => 2,
                'status' => 'CERTIFIED',
                'months_ago' => 5,
                'score' => 14.0,
            ],
            [
                'first_name' => 'عبد الرشيد',
                'last_name' => 'زاكاري حاميدو',
                'gender' => 'MALE',
                'birth_date' => '2001-04-12',
                'birth_place' => 'أغاديز، النيجر',
                'passport' => 'NE1000007',
                'reg_code' => 'REG-2026-NE007',
                'wilaya_id' => 30,
                'specialty_id' => 6,
                'status' => 'CERTIFIED',
                'months_ago' => 5,
                'score' => 19.0,
            ],
            [
                'first_name' => 'خديجة',
                'last_name' => 'بكاري أوسمان',
                'gender' => 'FEMALE',
                'birth_date' => '2003-07-15',
                'birth_place' => 'ديفا، النيجر',
                'passport' => 'NE1000008',
                'reg_code' => 'REG-2026-NE008',
                'wilaya_id' => 30,
                'specialty_id' => 9,
                'status' => 'CERTIFIED',
                'months_ago' => 4,
                'score' => 13.5,
            ],
            [
                'first_name' => 'حميدو',
                'last_name' => 'سانوغو تراوري',
                'gender' => 'MALE',
                'birth_date' => '2002-12-05',
                'birth_place' => 'تيلابيري، النيجر',
                'passport' => 'NE1000009',
                'reg_code' => 'REG-2026-NE009',
                'wilaya_id' => 23,
                'specialty_id' => 5,
                'status' => 'CERTIFIED',
                'months_ago' => 4,
                'score' => 16.0,
            ],
            [
                'first_name' => 'زينب',
                'last_name' => 'أومارو دنداو',
                'gender' => 'FEMALE',
                'birth_date' => '2004-03-18',
                'birth_place' => 'نيامي، النيجر',
                'passport' => 'NE1000010',
                'reg_code' => 'REG-2026-NE010',
                'wilaya_id' => 23,
                'specialty_id' => 7,
                'status' => 'CERTIFIED',
                'months_ago' => 4,
                'score' => 11.5,
            ],
            [
                'first_name' => 'إدريسا',
                'last_name' => 'توري بوبكر',
                'gender' => 'MALE',
                'birth_date' => '2000-08-25',
                'birth_place' => 'مارادي، النيجر',
                'passport' => 'NE1000011',
                'reg_code' => 'REG-2026-NE011',
                'wilaya_id' => 9,
                'specialty_id' => 8,
                'status' => 'CERTIFIED',
                'months_ago' => 3,
                'score' => 12.0,
            ],
            [
                'first_name' => 'حليمة',
                'last_name' => 'سليمان سيني',
                'gender' => 'FEMALE',
                'birth_date' => '2003-10-11',
                'birth_place' => 'طاهوا، النيجر',
                'passport' => 'NE1000012',
                'reg_code' => 'REG-2026-NE012',
                'wilaya_id' => 9,
                'specialty_id' => 11,
                'status' => 'CERTIFIED',
                'months_ago' => 3,
                'score' => 15.5,
            ],
            [
                'first_name' => 'عثمان',
                'last_name' => 'حاميدو سيديبي',
                'gender' => 'MALE',
                'birth_date' => '2001-06-20',
                'birth_place' => 'زيندر، النيجر',
                'passport' => 'NE1000013',
                'reg_code' => 'REG-2026-NE013',
                'wilaya_id' => 13,
                'specialty_id' => 4,
                'status' => 'CERTIFIED',
                'months_ago' => 3,
                'score' => 13.0,
            ],
            [
                'first_name' => 'نافيساتو',
                'last_name' => 'كانتي ديارا',
                'gender' => 'FEMALE',
                'birth_date' => '2002-04-09',
                'birth_place' => 'دوسو، النيجر',
                'passport' => 'NE1000014',
                'reg_code' => 'REG-2026-NE014',
                'wilaya_id' => 13,
                'specialty_id' => 10,
                'status' => 'CERTIFIED',
                'months_ago' => 2,
                'score' => 17.0,
            ],
            [
                'first_name' => 'موسى',
                'last_name' => 'درامان كوناتي',
                'gender' => 'MALE',
                'birth_date' => '2002-01-14',
                'birth_place' => 'نيامي، النيجر',
                'passport' => 'NE1000015',
                'reg_code' => 'REG-2026-NE015',
                'wilaya_id' => 16,
                'specialty_id' => 2,
                'status' => 'DRAFT',
                'months_ago' => 2,
                'score' => 10.5,
            ],
            [
                'first_name' => 'أمينة',
                'last_name' => 'براهيما تال',
                'gender' => 'FEMALE',
                'birth_date' => '2003-09-03',
                'birth_place' => 'أغاديز، النيجر',
                'passport' => 'NE1000016',
                'reg_code' => 'REG-2026-NE016',
                'wilaya_id' => 16,
                'specialty_id' => 12,
                'status' => 'DRAFT',
                'months_ago' => 2,
                'score' => 11.0,
            ],
            [
                'first_name' => 'سليمان',
                'last_name' => 'ديكو يحيى',
                'gender' => 'MALE',
                'birth_date' => '2001-03-27',
                'birth_place' => 'مارادي، النيجر',
                'passport' => 'NE1000017',
                'reg_code' => 'REG-2026-NE017',
                'wilaya_id' => 31,
                'specialty_id' => 5,
                'status' => 'DRAFT',
                'months_ago' => 2,
                'score' => 8.5,
            ],
            [
                'first_name' => 'هاوا',
                'last_name' => 'آدم إدريس',
                'gender' => 'FEMALE',
                'birth_date' => '2004-06-16',
                'birth_place' => 'تيلابيري، النيجر',
                'passport' => 'NE1000018',
                'reg_code' => 'REG-2026-NE018',
                'wilaya_id' => 31,
                'specialty_id' => 1,
                'status' => 'DRAFT',
                'months_ago' => 1,
                'score' => 14.5,
            ],
            [
                'first_name' => 'حسن',
                'last_name' => 'علي جبريل',
                'gender' => 'MALE',
                'birth_date' => '2000-11-19',
                'birth_place' => 'نيامي، النيجر',
                'passport' => 'NE1000019',
                'reg_code' => 'REG-2026-NE019',
                'wilaya_id' => 25,
                'specialty_id' => 3,
                'status' => 'DRAFT',
                'months_ago' => 1,
                'score' => 9.0,
            ],
            [
                'first_name' => 'بلال',
                'last_name' => 'ماهامان لامين',
                'gender' => 'MALE',
                'birth_date' => '2002-07-08',
                'birth_place' => 'طاهوا، النيجر',
                'passport' => 'NE1000020',
                'reg_code' => 'REG-2026-NE020',
                'wilaya_id' => 30,
                'specialty_id' => 6,
                'status' => 'DRAFT',
                'months_ago' => 1,
                'score' => 15.0,
            ],
            [
                'first_name' => 'سلمى',
                'last_name' => 'أليو باري',
                'gender' => 'FEMALE',
                'birth_date' => '2003-12-01',
                'birth_place' => 'دوسو، النيجر',
                'passport' => 'NE1000021',
                'reg_code' => 'REG-2026-NE021',
                'wilaya_id' => 23,
                'specialty_id' => 2,
                'status' => 'DRAFT',
                'months_ago' => 1,
                'score' => 16.0,
            ],
            [
                'first_name' => 'عبد الجليل',
                'last_name' => 'باوا عيسى',
                'gender' => 'MALE',
                'birth_date' => '2001-05-17',
                'birth_place' => 'ديفا، النيجر',
                'passport' => 'NE1000022',
                'reg_code' => 'REG-2026-NE022',
                'wilaya_id' => 9,
                'specialty_id' => 8,
                'status' => 'DRAFT',
                'months_ago' => 0.5,
                'score' => 12.5,
            ],
            [
                'first_name' => 'رقية',
                'last_name' => 'مصطفى سوماهورو',
                'gender' => 'FEMALE',
                'birth_date' => '2004-02-14',
                'birth_place' => 'أغاديز، النيجر',
                'passport' => 'NE1000023',
                'reg_code' => 'REG-2026-NE023',
                'wilaya_id' => 13,
                'specialty_id' => 9,
                'status' => 'DRAFT',
                'months_ago' => 0.5,
                'score' => 13.0,
            ],
            [
                'first_name' => 'شريف',
                'last_name' => 'عبد الكريم كمارا',
                'gender' => 'MALE',
                'birth_date' => '2002-10-30',
                'birth_place' => 'زيندر، النيجر',
                'passport' => 'NE1000024',
                'reg_code' => 'REG-2026-NE024',
                'wilaya_id' => 16,
                'specialty_id' => 1,
                'status' => 'DRAFT',
                'months_ago' => 0.2,
                'score' => 18.5,
            ],
        ];

        $exam1 = Exam::first();

        foreach ($traineesData as $item) {
            $user = User::updateOrCreate(
                ['username' => $item['passport']],
                [
                    'name' => $item['first_name'] . ' ' . $item['last_name'],
                    'email' => strtolower($item['passport']) . '@mfep.gov.dz',
                    'password' => $password,
                    'role' => 'TRAINEE',
                    'wilaya_id' => $item['wilaya_id'],
                    'etablissement_id' => $centerWilayas[$item['wilaya_id']] ?? 6,
                    'must_change_password' => false,
                    'email_verified_at' => Carbon::now(),
                ]
            );

            $date = Carbon::now()->subDays((int)($item['months_ago'] * 30));

            $trainee = Trainee::updateOrCreate(
                ['passport_number' => $item['passport']],
                [
                    'user_id' => $user->id,
                    'etablissement_id' => $centerWilayas[$item['wilaya_id']] ?? 6,
                    'wilaya_id' => $item['wilaya_id'],
                    'specialty_id' => $item['specialty_id'],
                    'registration_code' => $item['reg_code'],
                    'first_name' => $item['first_name'],
                    'last_name' => $item['last_name'],
                    'gender' => $item['gender'],
                    'birth_date' => $item['birth_date'],
                    'birth_place' => $item['birth_place'],
                    'passport_number' => $item['passport'],
                    'status' => $item['status'],
                    'certification_statement' => $item['status'] === 'CERTIFIED' ? 'تم استيفاء وتأكيد جميع الوثائق الرسمية للمتربص الدولي' : null,
                    'certified_at' => $item['status'] === 'CERTIFIED' ? (clone $date)->addDays(15) : null,
                    'certified_by' => $item['status'] === 'CERTIFIED' ? $superAdmin?->id : null,
                    'created_at' => $date,
                    'updated_at' => $date,
                ]
            );

            if ($exam1 && isset($item['score'])) {
                $passed = $item['score'] >= 10.0;
                $attemptDate = (clone $date)->addDays(20);
                TraineeExamAttempt::updateOrCreate(
                    [
                        'trainee_id' => $trainee->id,
                        'exam_id' => $exam1->id,
                    ],
                    [
                        'started_at' => $attemptDate,
                        'completed_at' => (clone $attemptDate)->addMinutes(25),
                        'score' => $item['score'],
                        'total_possible' => 20.0,
                        'status' => 'COMPLETED',
                        'passed' => $passed,
                        'answers' => [
                            '1' => 'B',
                            '2' => 'A',
                            '3' => 'B',
                            '4' => $passed ? 'B' : 'A',
                            '5' => $passed ? 'A' : 'C',
                        ],
                        'created_at' => $attemptDate,
                        'updated_at' => $attemptDate,
                    ]
                );
            }
        }
    }
}
