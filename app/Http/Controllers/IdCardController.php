<?php

namespace App\Http\Controllers;

use App\Models\Trainee;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class IdCardController extends Controller
{
    /**
     * Display the authenticated user's official ID Card (Trainee or Administrative).
     */
    public function myCard(Request $request): Response
    {
        $user = $request->user();

        if ($user->isTrainee()) {
            $trainee = $user->trainee;
            if (! $trainee) {
                abort(404, 'ملف المتربص غير موجود.');
            }
            $trainee->load(['specialty', 'etablissement', 'wilaya']);
            return $this->renderTraineeCard($trainee, $user, true);
        }

        return $this->renderAdminCard($user, true);
    }

    /**
     * Display a specific trainee's ID card (for administrative staff).
     */
    public function traineeCard(Request $request, Trainee $trainee): Response
    {
        $user = $request->user();

        // Scope check for institutions/directorates
        if ($user->isInstitutionAdmin() && (int) $trainee->etablissement_id !== (int) $user->etablissement_id) {
            abort(403, 'غير مصرح لك بالاطلاع على بطاقة متربص خارج مؤسستك.');
        }

        if ($user->isDirectorateAdmin() && (int) $trainee->wilaya_id !== (int) $user->wilaya_id) {
            abort(403, 'غير مصرح لك بالاطلاع على بطاقة متربص خارج ولايتك.');
        }

        $trainee->load(['specialty', 'etablissement', 'wilaya', 'user']);
        return $this->renderTraineeCard($trainee, $trainee->user, false);
    }

    /**
     * Public Verification endpoint for scanned QR codes.
     */
    public function verifyPublic(Request $request, string $code): Response
    {
        // Try finding trainee first
        $trainee = Trainee::where('registration_code', $code)
            ->with(['specialty', 'etablissement', 'wilaya'])
            ->first();

        if ($trainee) {
            return Inertia::render('IdCard/Verify', [
                'isValid' => true,
                'cardType' => 'TRAINEE',
                'code' => $code,
                'name' => "{$trainee->first_name} {$trainee->last_name}",
                'roleTitle' => 'متربص دولي معتمد (جمهورية النيجر 🇳🇪)',
                'entity' => $trainee->specialty?->name_ar ?? 'تكوين مهني متخصص',
                'institution' => $trainee->etablissement?->NomAr ?? $trainee->etablissement?->NomFr ?? '—',
                'wilaya' => $trainee->wilaya?->Nom ?? '—',
                'issueDate' => $trainee->certified_at ? $trainee->certified_at->format('Y/m/d') : $trainee->created_at->format('Y/m/d'),
                'expiryDate' => '2028/06/30',
                'status' => $trainee->status === 'CERTIFIED' ? 'معتمدة ومصادق عليها رسمياً' : 'قيد المراجعة الإدارية',
                'signatureHash' => hash('sha256', "MFEP-DZ-NE-{$trainee->id}-{$trainee->registration_code}"),
            ]);
        }

        // Try finding administrative user
        $adminId = (int) str_replace(['ADM-MFEP-', 'MIN-MFEP-', 'DIR-DFEP-', 'INS-MFEP-'], '', $code);
        $adminUser = User::find($adminId);

        if ($adminUser) {
            $adminUser->load(['etablissement', 'wilaya']);
            return Inertia::render('IdCard/Verify', [
                'isValid' => true,
                'cardType' => 'ADMIN',
                'code' => $code,
                'name' => $adminUser->name,
                'roleTitle' => $this->getAdminRoleTitle($adminUser)['role_ar'],
                'entity' => $this->getAdminRoleTitle($adminUser)['dept_ar'],
                'institution' => $adminUser->etablissement?->NomAr ?? 'الإدارة المركزية — وزارة التكوين والتعليم المهنيين',
                'wilaya' => $adminUser->wilaya?->Nom ?? 'الجزائر العاصمة',
                'issueDate' => $adminUser->created_at ? $adminUser->created_at->format('Y/m/d') : '2026/01/15',
                'expiryDate' => '2028/12/31',
                'status' => $adminUser->is_active ? 'بطاقة مهنية نشطة ومصرحة' : 'بطاقة موقوفة أو معطلة',
                'signatureHash' => hash('sha256', "MFEP-ADMIN-{$adminUser->id}-{$adminUser->role}"),
            ]);
        }

        return Inertia::render('IdCard/Verify', [
            'isValid' => false,
            'code' => $code,
            'message' => 'تعذر التحقق من صحة هذه البطاقة. الرمز غير مسجل في السجل الوطني لوزارة التكوين والتعليم المهنيين.',
        ]);
    }

    /**
     * Helper to render Trainee ID card response
     */
    protected function renderTraineeCard(Trainee $trainee, ?User $traineeUser, bool $isOwner): Response
    {
        $issueDate = $trainee->certified_at ?? $trainee->created_at;
        $issueFormatted = $issueDate ? $issueDate->format('Y/m/d') : date('Y/m/d');
        $expiryFormatted = '2028/06/30';
        $signatureHash = hash('sha256', "MFEP-DZ-NE-{$trainee->id}-{$trainee->registration_code}");

        $photoUrl = $trainee->photo_path 
            ? route('trainees.document', [$trainee->id, 'photo']) 
            : ($traineeUser?->avatar_url ?? null);

        $cardData = [
            'type' => 'TRAINEE',
            'isOwner' => $isOwner,
            'title_ar' => 'بطاقة المتربص الدولي',
            'title_fr' => 'CARTE DU STAGIAIRE INTERNATIONAL',
            'country_badge' => 'جمهورية النيجر 🇳🇪',
            'name' => "{$trainee->first_name} {$trainee->last_name}",
            'first_name' => $trainee->first_name,
            'last_name' => $trainee->last_name,
            'role_ar' => 'متربص دولي معتمد',
            'role_fr' => 'Stagiaire International Certifié',
            'id_number' => $trainee->registration_code,
            'passport_number' => $trainee->passport_number ?? '—',
            'specialty_ar' => $trainee->specialty?->name_ar ?? 'عام',
            'specialty_fr' => $trainee->specialty?->name_fr ?? '',
            'specialty_code' => $trainee->specialty?->code ?? '',
            'etablissement' => $trainee->etablissement?->NomAr ?? $trainee->etablissement?->NomFr ?? '—',
            'wilaya' => $trainee->wilaya?->Nom ?? $trainee->wilaya?->Wilayaa ?? '—',
            'wilaya_code' => $trainee->wilaya?->Code ?? '16',
            'issue_date' => $issueFormatted,
            'expiry_date' => $expiryFormatted,
            'photo_url' => $photoUrl,
            'status' => $trainee->status,
            'blood_type' => 'O+',
            'verification_code' => $trainee->registration_code,
            'verification_url' => route('idcard.verify', $trainee->registration_code),
            'signature_hash' => substr($signatureHash, 0, 32),
            'trainee_id' => $trainee->id,
        ];

        return Inertia::render('IdCard/Show', [
            'card' => $cardData,
        ]);
    }

    /**
     * Helper to render Administrative ID card response
     */
    protected function renderAdminCard(User $user, bool $isOwner): Response
    {
        $user->load(['etablissement', 'wilaya']);
        $roleInfo = $this->getAdminRoleTitle($user);

        $codePrefix = match ($user->role) {
            'SUPER_ADMIN' => 'ADM-MFEP-',
            'MINISTRY_ADMIN' => 'MIN-MFEP-',
            'DIRECTORATE_ADMIN' => 'DIR-DFEP-',
            'INSTITUTION_ADMIN' => 'INS-MFEP-',
            default => 'USR-MFEP-',
        };

        $idNumber = $codePrefix . str_pad($user->id, 5, '0', STR_PAD_LEFT);
        $issueFormatted = $user->created_at ? $user->created_at->format('Y/m/d') : '2026/01/15';
        $expiryFormatted = '2028/12/31';
        $signatureHash = hash('sha256', "MFEP-ADMIN-{$user->id}-{$user->role}");

        $cardData = [
            'type' => 'ADMIN',
            'isOwner' => $isOwner,
            'title_ar' => $roleInfo['card_title_ar'],
            'title_fr' => $roleInfo['card_title_fr'],
            'country_badge' => 'الجمهورية الجزائرية 🇩🇿',
            'name' => $user->name,
            'role_ar' => $roleInfo['role_ar'],
            'role_fr' => $roleInfo['role_fr'],
            'id_number' => $idNumber,
            'specialty_ar' => $roleInfo['dept_ar'],
            'specialty_fr' => $roleInfo['dept_fr'],
            'etablissement' => $user->etablissement?->NomAr ?? 'الإدارة المركزية — وزارة التكوين المهني',
            'wilaya' => $user->wilaya?->Nom ?? ($user->etablissement?->wilaya?->Nom ?? 'الجزائر العاصمة'),
            'wilaya_code' => $user->wilaya?->Code ?? '16',
            'issue_date' => $issueFormatted,
            'expiry_date' => $expiryFormatted,
            'photo_url' => $user->avatar_url,
            'status' => $user->is_active ? 'ACTIVE' : 'INACTIVE',
            'blood_type' => 'A+',
            'verification_code' => $idNumber,
            'verification_url' => route('idcard.verify', $idNumber),
            'signature_hash' => substr($signatureHash, 0, 32),
            'user_id' => $user->id,
        ];

        return Inertia::render('IdCard/Show', [
            'card' => $cardData,
        ]);
    }

    /**
     * Map User role to administrative badges
     */
    protected function getAdminRoleTitle(User $user): array
    {
        return match ($user->role) {
            'SUPER_ADMIN' => [
                'card_title_ar' => 'بطاقة مهنية — المشرف العام',
                'card_title_fr' => 'CARTE PROFESSIONNELLE — SUPER ADMIN',
                'role_ar' => 'المشرف العام المركزي على المنظومة',
                'role_fr' => 'Super Administrateur Central du Système',
                'dept_ar' => 'الإدارة المركزية للأنظمة المعلوماتية والرقمنة',
                'dept_fr' => 'Direction Centrale des Systèmes d\'Information',
            ],
            'MINISTRY_ADMIN' => [
                'card_title_ar' => 'بطاقة مهنية — وزارة التكوين المهني',
                'card_title_fr' => 'CARTE PROFESSIONNELLE — MINISTÈRE',
                'role_ar' => 'إطار بالإدارة المركزية — وزارة التكوين',
                'role_fr' => 'Cadre d\'Administration Centrale',
                'dept_ar' => 'مديرية التعاون والتبادل البيداغوجي الدولي',
                'dept_fr' => 'Direction de la Coopération et Échanges',
            ],
            'DIRECTORATE_ADMIN' => [
                'card_title_ar' => 'بطاقة مهنية — مديرية ولاية (DFEP)',
                'card_title_fr' => 'CARTE PROFESSIONNELLE — DIRECTION DE WILAYA',
                'role_ar' => 'مسؤول بمديرية التكوين والتعليم المهنيين',
                'role_fr' => 'Responsable de Direction de Wilaya',
                'dept_ar' => 'مصلحة متابعة المتربصين والتأطير البيداغوجي',
                'dept_fr' => 'Service Suivi des Stagiaires & Pédagogie',
            ],
            'INSTITUTION_ADMIN' => [
                'card_title_ar' => 'بطاقة مهنية — إدارة المؤسسة التكوينية',
                'card_title_fr' => 'CARTE PROFESSIONNELLE — ÉTABLISSEMENT',
                'role_ar' => 'مسؤول إدارة المؤسسة التكوينية',
                'role_fr' => 'Directeur / Responsable d\'Établissement',
                'dept_ar' => 'مصلحة التمدرس والتدريب التطبيقي',
                'dept_fr' => 'Service Scolarité et Formation Pratique',
            ],
            default => [
                'card_title_ar' => 'بطاقة مهنية معتمدة',
                'card_title_fr' => 'CARTE PROFESSIONNELLE OFFICIELLE',
                'role_ar' => 'إطار وموظف معتمد بالمنظومة',
                'role_fr' => 'Cadre et Agent Agréé du Secteur',
                'dept_ar' => 'وزارة التكوين والتعليم المهنيين',
                'dept_fr' => 'Ministère de la Formation Professionnelle',
            ],
        };
    }
}
