<?php

namespace Database\Seeders;

use App\Models\Specialty;
use Illuminate\Database\Seeder;

class SpecialtySeeder extends Seeder
{
    public function run(): void
    {
        $specialties = [
            [
                'code' => 'INF-001',
                'name_ar' => 'إعلام آلي / خيار مطور الويب والوسائط المتعددة',
                'name_fr' => 'Informatique / Développeur Web & Multimédia',
                'description' => 'تطوير تطبيقات الويب، واجهات المستخدم، وإدارة قواعد البيانات الرقمية.',
                'is_active' => true,
            ],
            [
                'code' => 'INF-002',
                'name_ar' => 'شبكات وأنظمة معلوماتية',
                'name_fr' => 'Réseaux & Systèmes Informatiques',
                'description' => 'تركيب وإدارة الشبكات السلكية واللاسلكية وتأمين الخوادم.',
                'is_active' => true,
            ],
            [
                'code' => 'ELE-001',
                'name_ar' => 'الكهرباء المعمارية والتركيبات الذكية',
                'name_fr' => 'Électricité Bâtiment & Installations Intelligentes',
                'description' => 'تنفيذ المخططات الكهربائية للمباني وتركيب أنظمة الحماية والتحكم.',
                'is_active' => true,
            ],
            [
                'code' => 'ELE-002',
                'name_ar' => 'صيانة الأجهزة الكهرومنزلية والإلكترونية',
                'name_fr' => 'Maintenance des Équipements Électroménagers',
                'description' => 'تشخيص الأعطال وصيانة مختلف الأجهزة الكهربائية والإلكترونية.',
                'is_active' => true,
            ],
            [
                'code' => 'MEC-001',
                'name_ar' => 'ميكانيك وتصليح المركبات والتشخيص الإلكتروني',
                'name_fr' => 'Mécanique Auto & Diagnostic Électronique',
                'description' => 'صيانة المحركات، أنظمة المكابح، وتشخيص الأعطال بالماسح الإلكتروني.',
                'is_active' => true,
            ],
            [
                'code' => 'NRG-001',
                'name_ar' => 'الطاقات المتجددة وخيار الطاقة الشمسية الكهروضوئية',
                'name_fr' => 'Énergies Renouvelables / Solaire Photovoltaïque',
                'description' => 'تركيب وصيانة ألواح الطاقة الشمسية والمحولات وتخزين الطاقة.',
                'is_active' => true,
            ],
            [
                'code' => 'CLIM-001',
                'name_ar' => 'التبريد الصناعي وتكييف الهواء',
                'name_fr' => 'Froid Industriel & Climatisation',
                'description' => 'تركيب ومتابعة غرف التبريد ووحدات التكييف المركزية.',
                'is_active' => true,
            ],
            [
                'code' => 'MET-001',
                'name_ar' => 'اللحام وتركيب الهياكل المعدنية',
                'name_fr' => 'Soudure & Chaudronnerie Industrielle',
                'description' => 'تقنيات اللحام الحديثة وبناء الهياكل المعدنية المقاومة.',
                'is_active' => true,
            ],
            [
                'code' => 'AGR-001',
                'name_ar' => 'الزراعة الصحراوية والري الحديث والبيوت المحمية',
                'name_fr' => 'Agriculture Saharienne & Irrigation Moderne',
                'description' => 'إدارة البيوت البلاستيكية، أنظمة التقطير، وتسميد المحاصيل الاستراتيجية.',
                'is_active' => true,
            ],
            [
                'code' => 'HOT-001',
                'name_ar' => 'الفندقة والإطعام / خيار فن الطبخ والحلويات',
                'name_fr' => 'Hôtellerie & Restauration / Art Culinaire',
                'description' => 'إعداد المأكولات الفندقية، معايير النظافة والسلامة الغذائية الدولية.',
                'is_active' => true,
            ],
            [
                'code' => 'GES-001',
                'name_ar' => 'المحاسبة والتسيير المالي والمكتبي',
                'name_fr' => 'Comptabilité & Gestion Financière',
                'description' => 'مسك الدفاتر المحاسبية، الجباية، وإعداد البيانات المالية للشركات.',
                'is_active' => true,
            ],
            [
                'code' => 'LOG-001',
                'name_ar' => 'إدارة المخازن واللوجستيك والإمداد',
                'name_fr' => 'Logistique & Gestion des Stocks',
                'description' => 'سلاسل الإمداد، تخطيط المخزون وتنسيق النقل والشحن.',
                'is_active' => true,
            ],
        ];

        foreach ($specialties as $data) {
            Specialty::updateOrCreate(
                ['code' => $data['code']],
                $data
            );
        }
    }
}
