<?php

namespace Database\Seeders;

use App\Models\Exam;
use App\Models\ExamQuestion;
use App\Models\Specialty;
use App\Models\User;
use Illuminate\Database\Seeder;

class ExamSeeder extends Seeder
{
    public function run(): void
    {
        $superAdmin = User::where('role', 'SUPER_ADMIN')->first();
        $infSpecialty = Specialty::where('code', 'INF-001')->first();
        $eleSpecialty = Specialty::where('code', 'ELE-001')->first();

        if ($infSpecialty) {
            $exam1 = Exam::updateOrCreate(
                ['title' => 'الامتحان التقييمي السداسي: أساسيات تطوير الويب وقواعد البيانات'],
                [
                    'specialty_id' => $infSpecialty->id,
                    'description' => 'تقييم شامل للمعارف النظرية في هيكلة صفحات الويب وتصميم الجداول العلائقية.',
                    'duration_minutes' => 30,
                    'total_score' => 20.00,
                    'passing_score' => 10.00,
                    'is_active' => true,
                    'created_by' => $superAdmin?->id,
                ]
            );

            ExamQuestion::where('exam_id', $exam1->id)->delete();

            $questions1 = [
                [
                    'question_text' => 'ما هو البروتوكول القياسي المشفر المستخدم في نقل صفحات الويب عبر الإنترنت بأمان؟',
                    'option_a' => 'HTTP',
                    'option_b' => 'HTTPS',
                    'option_c' => 'FTP',
                    'option_d' => 'SMTP',
                    'correct_option' => 'B',
                    'points' => 4.00,
                ],
                [
                    'question_text' => 'في لغة SQL، ما هو الأمر المستخدم لاسترجاع البيانات والصفوف من جدول محدد؟',
                    'option_a' => 'SELECT',
                    'option_b' => 'UPDATE',
                    'option_c' => 'INSERT',
                    'option_d' => 'FETCH_ALL',
                    'correct_option' => 'A',
                    'points' => 4.00,
                ],
                [
                    'question_text' => 'ما هو الدور الرئيسي لملفات التنسيق الانسيابية CSS في تطوير واجهات الويب؟',
                    'option_a' => 'معالجة الاتصال المباشر بقاعدة البيانات',
                    'option_b' => 'تحديد التصميم والألوان وتنسيق المظهر الخارجي للصفحات',
                    'option_c' => 'تشفير كلمات المرور في الخادم',
                    'option_d' => 'إدارة جلسات المستخدمين في المتصفح',
                    'correct_option' => 'B',
                    'points' => 4.00,
                ],
                [
                    'question_text' => 'ماذا يُقصد بمفهوم المفتاح الأساسي (Primary Key) في قواعد البيانات العلائقية؟',
                    'option_a' => 'حقل يقبل القيم المكررة في نفس الجدول',
                    'option_b' => 'حقل فريد يميز كل سجل عن غيره ولا يقبل القيمة الفارغة (NULL)',
                    'option_c' => 'مفتاح يُستخدم لتشفير كلمة مرور المستخدم فقط',
                    'option_d' => 'حقل نصي لا يمكن البحث فيه',
                    'correct_option' => 'B',
                    'points' => 4.00,
                ],
                [
                    'question_text' => 'أي من هذه التقنيات تُعد مسؤولة عن التفاعل الديناميكي في جهة العميل (Client-side)؟',
                    'option_a' => 'JavaScript',
                    'option_b' => 'Apache Server',
                    'option_c' => 'MariaDB SQL',
                    'option_d' => 'DNS Gateway',
                    'correct_option' => 'A',
                    'points' => 4.00,
                ],
            ];

            foreach ($questions1 as $q) {
                ExamQuestion::create(array_merge($q, ['exam_id' => $exam1->id]));
            }
        }

        if ($eleSpecialty) {
            $exam2 = Exam::updateOrCreate(
                ['title' => 'الامتحان التقييمي: قواعد الأمن الكهربائي والتركيبات المعمارية'],
                [
                    'specialty_id' => $eleSpecialty->id,
                    'description' => 'اختبار تحصيلي لمعايير السلامة الصناعية وقواطع الحماية في المنشآت الكهربائية.',
                    'duration_minutes' => 25,
                    'total_score' => 20.00,
                    'passing_score' => 10.00,
                    'is_active' => true,
                    'created_by' => $superAdmin?->id,
                ]
            );

            ExamQuestion::where('exam_id', $exam2->id)->delete();

            $questions2 = [
                [
                    'question_text' => 'ما هو الجهاز المستخدم لحماية الأفراد من خطر الصعق الكهربائي الناتج عن تسرب التيار؟',
                    'option_a' => 'القاطع التفاضلي (Disjoncteur Différentiel)',
                    'option_b' => 'الفيوز الحراري البسيط',
                    'option_c' => 'مقاومة الحمل',
                    'option_d' => 'المحول الرافع للجهد',
                    'correct_option' => 'A',
                    'points' => 5.00,
                ],
                [
                    'question_text' => 'ما هو لون السلك القياسي المخصص للتأريض (Mise à la terre) في التمديدات المعتمدة؟',
                    'option_a' => 'أحمر فقط',
                    'option_b' => 'أزرق فاتح',
                    'option_c' => 'أصفر مع أخضر (Jaune/Vert)',
                    'option_d' => 'أسود أو بني',
                    'correct_option' => 'C',
                    'points' => 5.00,
                ],
                [
                    'question_text' => 'ما هي وحدة قياس شدة التيار الكهربائي وفق النظام الدولي للوحدات؟',
                    'option_a' => 'الفولت (Volt)',
                    'option_b' => 'الأمبير (Ampère)',
                    'option_c' => 'الواط (Watt)',
                    'option_d' => 'الأوم (Ohm)',
                    'correct_option' => 'B',
                    'points' => 5.00,
                ],
                [
                    'question_text' => 'قبل الشروع في أي عمل صيانة على لوحة كهربائية، ما هو الإجراء الأمني الأول الواجب اتخاذه؟',
                    'option_a' => 'استبدال الأسلاك فوراً',
                    'option_b' => 'فصل القاطع الرئيسي والتأكد من غياب الجهد (VAT)',
                    'option_c' => 'زيادة شدة التيار للتجربة',
                    'option_d' => 'رش رذاذ تنظيف على التوصيلات وهي تحت الجهد',
                    'correct_option' => 'B',
                    'points' => 5.00,
                ],
            ];

            foreach ($questions2 as $q) {
                ExamQuestion::create(array_merge($q, ['exam_id' => $exam2->id]));
            }
        }
    }
}
