<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\Etablissement;
use App\Models\Specialty;
use App\Models\Trainee;
use App\Models\TraineeDocument;
use App\Models\User;
use App\Models\Wilaya;
use App\Services\AuditLogger;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class TraineeController extends Controller
{
    /**
     * Display a listing of trainees with advanced search, filtering, and pagination.
     */
    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Trainee::class);

        $user = $request->user();

        $query = Trainee::query()
            ->with([
                'wilaya:IDWilayaa,Nom,NomFr,Code',
                'etablissement:IDetablissement,Nom,NomFr,IDDFEP',
                'specialty:id,name_ar,name_fr,code',
                'user:id,username,email,avatar_path',
            ]);

        // Multi-tenant scope isolation
        if ($user->isDirectorateAdmin()) {
            $query->where('wilaya_id', $user->wilaya_id);
        } elseif ($user->isInstitutionAdmin()) {
            $query->where('etablissement_id', $user->etablissement_id);
        } elseif ($user->isTrainee()) {
            $query->where('user_id', $user->id);
        }

        // Search keyword
        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%")
                    ->orWhere('passport_number', 'like', "%{$search}%")
                    ->orWhere('registration_code', 'like', "%{$search}%");
            });
        }

        // Filters
        if ($user->isSuperAdmin() || $user->isMinistryAdmin()) {
            if ($request->filled('wilaya_id')) {
                $query->where('wilaya_id', $request->input('wilaya_id'));
            }
        }

        if ($request->filled('etablissement_id')) {
            if ($user->isDirectorateAdmin()) {
                // Must ensure requested etablissement is in user's wilaya
                $query->where('etablissement_id', $request->input('etablissement_id'))
                    ->where('wilaya_id', $user->wilaya_id);
            } elseif ($user->isSuperAdmin() || $user->isMinistryAdmin()) {
                $query->where('etablissement_id', $request->input('etablissement_id'));
            }
        }

        if ($request->filled('specialty_id')) {
            $query->where('specialty_id', $request->input('specialty_id'));
        }

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        // Sorting
        $sortField = $request->input('sort_by', 'created_at');
        $sortDirection = $request->input('sort_dir', 'desc') === 'asc' ? 'asc' : 'desc';
        $allowedSorts = ['first_name', 'last_name', 'registration_code', 'created_at', 'status'];

        if (in_array($sortField, $allowedSorts, true)) {
            $query->orderBy($sortField, $sortDirection);
        } else {
            $query->orderBy('created_at', 'desc');
        }

        $perPage = min(max((int) $request->input('per_page', 10), 5), 100);
        $trainees = $query->paginate($perPage)->withQueryString();

        // Dropdown reference data based on user scope
        $wilayas = [];
        $etablissements = [];

        if ($user->isSuperAdmin() || $user->isMinistryAdmin()) {
            $wilayas = Wilaya::select('IDWilayaa', 'Nom', 'NomFr', 'Code')->orderBy('IDWilayaa')->get();
            if ($request->filled('wilaya_id')) {
                $etablissements = Etablissement::where('IDDFEP', $request->input('wilaya_id'))
                    ->select('IDetablissement', 'Nom', 'NomFr', 'IDDFEP')
                    ->orderBy('Nom')
                    ->get();
            }
        } elseif ($user->isDirectorateAdmin()) {
            $etablissements = Etablissement::where('IDDFEP', $user->wilaya_id)
                ->select('IDetablissement', 'Nom', 'NomFr', 'IDDFEP')
                ->orderBy('Nom')
                ->get();
        }

        $specialties = Specialty::where('is_active', true)
            ->select('id', 'name_ar', 'code')
            ->orderBy('name_ar')
            ->get();

        return Inertia::render('Trainees/Index', [
            'trainees' => $trainees,
            'filters' => $request->only(['search', 'wilaya_id', 'etablissement_id', 'specialty_id', 'status', 'sort_by', 'sort_dir', 'per_page']),
            'wilayas' => $wilayas,
            'etablissements' => $etablissements,
            'specialties' => $specialties,
            'canCreate' => $user->can('create', Trainee::class),
        ]);
    }

    /**
     * Show registration form for creating a new trainee.
     */
    public function create(Request $request): Response
    {
        Gate::authorize('create', Trainee::class);

        $user = $request->user();

        $wilayas = [];
        $etablissements = [];

        if ($user->isSuperAdmin() || $user->isMinistryAdmin()) {
            $wilayas = Wilaya::select('IDWilayaa', 'Nom', 'NomFr', 'Code')->orderBy('IDWilayaa')->get();
        } elseif ($user->isDirectorateAdmin()) {
            $wilayas = Wilaya::where('IDWilayaa', $user->wilaya_id)
                ->select('IDWilayaa', 'Nom', 'NomFr', 'Code')
                ->get();
            $etablissements = Etablissement::where('IDDFEP', $user->wilaya_id)
                ->select('IDetablissement', 'Nom', 'NomFr', 'IDDFEP')
                ->orderBy('Nom')
                ->get();
        } elseif ($user->isInstitutionAdmin()) {
            $wilayas = Wilaya::where('IDWilayaa', $user->wilaya_id)
                ->select('IDWilayaa', 'Nom', 'NomFr', 'Code')
                ->get();
            $etablissements = Etablissement::where('IDetablissement', $user->etablissement_id)
                ->select('IDetablissement', 'Nom', 'NomFr', 'IDDFEP')
                ->get();
        }

        $specialties = Specialty::where('is_active', true)
            ->select('id', 'name_ar', 'name_fr', 'code')
            ->orderBy('name_ar')
            ->get();

        return Inertia::render('Trainees/Create', [
            'wilayas' => $wilayas,
            'defaultEtablissements' => $etablissements,
            'specialties' => $specialties,
            'userRole' => $user->role,
            'userWilayaId' => $user->wilaya_id,
            'userEtablissementId' => $user->etablissement_id,
        ]);
    }

    /**
     * Store a newly created trainee in storage and auto-provision user credentials.
     */
    public function store(Request $request)
    {
        Gate::authorize('create', Trainee::class);

        $user = $request->user();

        // Enforce user's assigned scope
        if ($user->isInstitutionAdmin()) {
            $request->merge([
                'wilaya_id' => $user->wilaya_id,
                'etablissement_id' => $user->etablissement_id,
            ]);
        } elseif ($user->isDirectorateAdmin()) {
            $request->merge([
                'wilaya_id' => $user->wilaya_id,
            ]);
        }

        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'gender' => ['required', 'in:MALE,FEMALE'],
            'birth_date' => ['required', 'date', 'before:today'],
            'birth_place' => ['required', 'string', 'max:255'],
            'passport_number' => ['required', 'string', 'max:50', 'unique:trainees,passport_number'],
            'wilaya_id' => ['required', 'integer', 'exists:wilaya,IDWilayaa'],
            'etablissement_id' => [
                'required',
                'integer',
                'exists:etablissement,IDetablissement',
                function ($attribute, $value, $fail) use ($request) {
                    $existsInWilaya = Etablissement::where('IDetablissement', $value)
                        ->where('IDDFEP', $request->input('wilaya_id'))
                        ->exists();
                    if (! $existsInWilaya) {
                        $fail('المؤسسة المختارة لا تتبع الولاية المحددة.');
                    }
                },
            ],
            'specialty_id' => ['required', 'integer', 'exists:specialties,id'],
            'photo' => ['required', 'image', 'mimes:jpeg,png,jpg,webp', 'max:3072'],
            'passport_file' => ['required', 'file', 'mimes:jpeg,png,jpg,pdf,webp', 'max:5120'],
            'certification_statement' => ['required', 'accepted'],
        ], [
            'first_name.required' => 'الاسم مطلوب.',
            'last_name.required' => 'اللقب مطلوب.',
            'passport_number.required' => 'رقم جواز السفر مطلوب.',
            'passport_number.unique' => 'رقم جواز السفر هذا مسجل مسبقاً في النظام.',
            'wilaya_id.required' => 'يرجى اختيار الولاية.',
            'etablissement_id.required' => 'يرجى اختيار المؤسسة التكوينية.',
            'specialty_id.required' => 'يرجى اختيار التخصص.',
            'photo.required' => 'الصورة الشخصية للمتربص مطلوبة.',
            'passport_file.required' => 'نسخة جواز السفر مطلوبة.',
            'certification_statement.accepted' => 'يجب المصادقة والإقرار بصحة البيانات.',
        ]);

        return DB::transaction(function () use ($request, $validated, $user) {
            // Generate unique registration code: NJ-YYYY-XXXXX
            $year = date('Y');
            do {
                $code = sprintf('NJ-%s-%05d', $year, random_int(1, 99999));
            } while (Trainee::where('registration_code', $code)->exists());

            // Store files in secure private disk
            $photoPath = $request->file('photo')->store('trainees/photos', 'local');
            $passportPath = $request->file('passport_file')->store('trainees/passports', 'local');

            // Generate trainee user account
            $cleanPassport = preg_replace('/[^a-zA-Z0-9]/', '', strtolower($validated['passport_number']));
            $usernameBase = 'tr_' . ($cleanPassport ?: strtolower(str_replace('-', '', $code)));
            $username = $usernameBase;
            $counter = 1;
            while (User::where('username', $username)->exists()) {
                $username = $usernameBase . $counter++;
            }

            // Secure initial temporary password
            $tempPassword = 'NJ-' . Str::upper(Str::random(6));

            $traineeUser = User::create([
                'name' => trim($validated['first_name'] . ' ' . $validated['last_name']),
                'username' => $username,
                'email' => $username . '@trainee.nj.dz',
                'password' => Hash::make($tempPassword),
                'role' => UserRole::TRAINEE->value,
                'wilaya_id' => $validated['wilaya_id'],
                'etablissement_id' => $validated['etablissement_id'],
                'must_change_password' => true,
            ]);

            // Create Trainee record
            $trainee = Trainee::create([
                'user_id' => $traineeUser->id,
                'wilaya_id' => $validated['wilaya_id'],
                'etablissement_id' => $validated['etablissement_id'],
                'specialty_id' => $validated['specialty_id'],
                'registration_code' => $code,
                'first_name' => $validated['first_name'],
                'last_name' => $validated['last_name'],
                'gender' => $validated['gender'],
                'birth_date' => $validated['birth_date'],
                'birth_place' => $validated['birth_place'],
                'passport_number' => $validated['passport_number'],
                'initial_password' => $tempPassword,
                'photo_path' => $photoPath,
                'passport_path' => $passportPath,
                'status' => 'CERTIFIED',
                'certification_statement' => 'أنا أشهد أن جميع المعلومات المدخلة صحيحة وأصادق عليها',
                'certified_at' => now(),
                'certified_by' => $user->id,
            ]);

            // Create Trainee Documents records
            TraineeDocument::create([
                'trainee_id' => $trainee->id,
                'document_type' => 'PHOTO',
                'file_path' => $photoPath,
                'original_name' => $request->file('photo')->getClientOriginalName(),
                'mime_type' => $request->file('photo')->getMimeType(),
                'file_size' => $request->file('photo')->getSize(),
                'uploaded_by' => $user->id,
            ]);

            TraineeDocument::create([
                'trainee_id' => $trainee->id,
                'document_type' => 'PASSPORT',
                'file_path' => $passportPath,
                'original_name' => $request->file('passport_file')->getClientOriginalName(),
                'mime_type' => $request->file('passport_file')->getMimeType(),
                'file_size' => $request->file('passport_file')->getSize(),
                'uploaded_by' => $user->id,
            ]);

            AuditLogger::log(
                action: 'TRAINEE_REGISTERED',
                description: "تم تسجيل واعتماد المتربص {$trainee->first_name} {$trainee->last_name} برقم تسجيل {$trainee->registration_code}",
                entity: $trainee,
                oldValues: null,
                newValues: [
                    'trainee_id' => $trainee->id,
                    'registration_code' => $trainee->registration_code,
                    'wilaya_id' => $trainee->wilaya_id,
                    'etablissement_id' => $trainee->etablissement_id,
                ],
                userId: $user->id
            );

            // Store temporary credentials in session flash for one-time receipt display
            session()->flash('new_trainee_credentials', [
                'username' => $username,
                'temp_password' => $tempPassword,
                'registration_code' => $code,
                'trainee_id' => $trainee->id,
            ]);

            return redirect()->route('trainees.receipt', $trainee->id)
                ->with('success', 'تم تسجيل واعتماد المتربص وتوليد حسابه بنجاح.');
        });
    }

    /**
     * Fetch single trainee details for Drawer / Modal lazy loading.
     */
    public function show(Request $request, Trainee $trainee): JsonResponse
    {
        Gate::authorize('view', $trainee);

        if (! $trainee->photo_path && $trainee->user?->avatar_path) {
            $trainee->photo_path = $trainee->user->avatar_path;
            $trainee->saveQuietly();
        }

        $trainee->load([
            'wilaya:IDWilayaa,Nom,NomFr,Code',
            'etablissement:IDetablissement,Nom,NomFr,IDDFEP',
            'specialty:id,name_ar,name_fr,code,description',
            'user:id,username,email,avatar_path,created_at',
            'certifier:id,name,role',
            'documents',
            'examAttempts.exam',
        ]);

        return response()->json([
            'trainee' => $trainee,
            'canEdit' => $request->user()->can('update', $trainee),
        ]);
    }

    /**
     * Stream secure protected trainee document (photo or passport preview).
     */
    public function document(Request $request, Trainee $trainee, string $type)
    {
        Gate::authorize('view', $trainee);

        $path = match ($type) {
            'photo' => $trainee->photo_path ?: $trainee->user?->avatar_path,
            'passport' => $trainee->passport_path,
            default => null,
        };

        if (! $path || ! Storage::disk('local')->exists($path)) {
            if ($type === 'photo') {
                $fallback = public_path('images/ministry-logo-trimmed.png');
                if (file_exists($fallback)) {
                    return response()->file($fallback, [
                        'Content-Type' => 'image/png',
                        'Cache-Control' => 'public, max-age=86400',
                    ]);
                }
            }
            abort(404, 'الوثيقة المطلوبة غير موجودة.');
        }

        $fullPath = Storage::disk('local')->path($path);
        $mime = Storage::disk('local')->mimeType($path) ?: 'application/octet-stream';

        return response()->file($fullPath, [
            'Content-Type' => $mime,
            'Cache-Control' => 'private, no-cache, no-store, must-revalidate',
            'Pragma' => 'no-cache',
            'Expires' => '0',
        ]);
    }

    /**
     * Display printable official registration receipt with QR Code.
     */
    public function receipt(Request $request, Trainee $trainee): Response
    {
        Gate::authorize('view', $trainee);

        $trainee->load([
            'wilaya:IDWilayaa,Nom,NomFr,Code',
            'etablissement:IDetablissement,Nom,NomFr,IDDFEP',
            'specialty:id,name_ar,name_fr,code',
            'user:id,username,name,email,must_change_password',
            'certifier:id,name,role',
        ]);

        $sessionCredentials = session('new_trainee_credentials');

        $credentials = [
            'username' => $sessionCredentials['username'] ?? $trainee->user?->username ?? $trainee->passport_number,
            'temp_password' => $sessionCredentials['temp_password'] ?? $trainee->initial_password ?? 'Admin@Nj2026!',
            'registration_code' => $trainee->registration_code,
            'email' => $trainee->user?->email,
            'must_change' => (bool) ($trainee->user?->must_change_password ?? false),
        ];

        // Generate digital verification signature hash
        $verificationPayload = [
            'code' => $trainee->registration_code,
            'passport' => $trainee->passport_number,
            'name' => "{$trainee->first_name} {$trainee->last_name}",
            'etab_id' => $trainee->etablissement_id,
            'certified_at' => $trainee->certified_at?->toIso8601String() ?? $trainee->created_at->toIso8601String(),
        ];
        $digitalSignature = hash('sha256', json_encode($verificationPayload) . config('app.key'));
        $visaNumber = sprintf('DZ-MFEP-%s-%06d', date('Y', strtotime($trainee->created_at)), $trainee->id);

        return Inertia::render('Trainees/Receipt', [
            'trainee' => $trainee,
            'credentials' => $credentials,
            'verification' => [
                'visa_number' => $visaNumber,
                'signature_hash' => $digitalSignature,
                'verified_at' => ($trainee->certified_at ?? $trainee->created_at)->format('Y-m-d H:i:s'),
                'issuer' => 'الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين',
                'system_name' => 'المنظومة الوطنية لمتابعة وتقييم متربصي دولة النيجر الشقيقة',
                'verification_url' => route('trainees.receipt', $trainee->id),
            ],
        ]);
    }

    /**
     * Dynamic API to load institutions for a given wilaya.
     */
    public function getEtablissementsByWilaya(Request $request, int $wilayaId): JsonResponse
    {
        $user = $request->user();

        // If directorate admin, enforce their wilaya
        if ($user->isDirectorateAdmin() && (int) $user->wilaya_id !== $wilayaId) {
            return response()->json([], 403);
        }

        // If institution admin, return only their institution
        if ($user->isInstitutionAdmin()) {
            $etablissements = Etablissement::where('IDetablissement', $user->etablissement_id)
                ->where('IDDFEP', $wilayaId)
                ->select('IDetablissement', 'Nom', 'NomFr', 'IDDFEP')
                ->get();
            return response()->json($etablissements);
        }

        $etablissements = Etablissement::where('IDDFEP', $wilayaId)
            ->select('IDetablissement', 'Nom', 'NomFr', 'IDDFEP')
            ->orderBy('Nom')
            ->get();

        return response()->json($etablissements);
    }
}
