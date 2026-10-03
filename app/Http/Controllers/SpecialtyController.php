<?php

namespace App\Http\Controllers;

use App\Models\Specialty;
use App\Services\AuditLogger;
use Illuminate\Http\Request;

class SpecialtyController extends Controller
{
    /**
     * Store a newly created specialty in storage.
     */
    public function store(Request $request)
    {
        $user = $request->user();
        if (! ($user->isSuperAdmin() || $user->isMinistryAdmin())) {
            abort(403, 'إضافة التخصصات مقتصرة على الإدارة المركزية.');
        }

        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:255'],
            'name_fr' => ['nullable', 'string', 'max:255'],
            'code' => ['required', 'string', 'max:50', 'unique:specialties,code'],
            'description' => ['nullable', 'string'],
            'is_active' => ['boolean'],
        ]);

        $specialty = Specialty::create([
            'name_ar' => $validated['name_ar'],
            'name_fr' => $validated['name_fr'] ?? null,
            'code' => strtoupper(trim($validated['code'])),
            'description' => $validated['description'] ?? null,
            'is_active' => $request->boolean('is_active', true),
        ]);

        AuditLogger::log(
            action: 'SPECIALTY_CREATED',
            description: "تم إضافة تخصص تكويني جديد: {$specialty->name_ar} ({$specialty->code})",
            entity: $specialty,
            userId: $user->id
        );

        return back()->with('success', "تم إضافة التخصص التكويني {$specialty->name_ar} بنجاح.");
    }

    /**
     * Update an existing specialty.
     */
    public function update(Request $request, Specialty $specialty)
    {
        $user = $request->user();
        if (! ($user->isSuperAdmin() || $user->isMinistryAdmin())) {
            abort(403, 'تعديل التخصصات مقتصر على الإدارة المركزية.');
        }

        $validated = $request->validate([
            'name_ar' => ['required', 'string', 'max:255'],
            'name_fr' => ['nullable', 'string', 'max:255'],
            'code' => ['required', 'string', 'max:50', 'unique:specialties,code,' . $specialty->id],
            'description' => ['nullable', 'string'],
            'is_active' => ['boolean'],
        ]);

        $specialty->update([
            'name_ar' => $validated['name_ar'],
            'name_fr' => $validated['name_fr'] ?? null,
            'code' => strtoupper(trim($validated['code'])),
            'description' => $validated['description'] ?? null,
            'is_active' => $request->boolean('is_active', true),
        ]);

        AuditLogger::log(
            action: 'SPECIALTY_UPDATED',
            description: "تم تعديل بيانات التخصص: {$specialty->name_ar} ({$specialty->code})",
            entity: $specialty,
            userId: $user->id
        );

        return back()->with('success', "تم تحديث بيانات التخصص {$specialty->name_ar} بنجاح.");
    }

    /**
     * Toggle specialty active status.
     */
    public function toggleActive(Request $request, Specialty $specialty)
    {
        $user = $request->user();
        if (! ($user->isSuperAdmin() || $user->isMinistryAdmin())) {
            abort(403, 'غير مصرح بتعديل حالة التخصص.');
        }

        $specialty->is_active = ! $specialty->is_active;
        $specialty->save();

        AuditLogger::log(
            action: $specialty->is_active ? 'SPECIALTY_ACTIVATED' : 'SPECIALTY_DEACTIVATED',
            description: ($specialty->is_active ? 'تفعيل التخصص التكويني: ' : 'تعطيل التخصص التكويني: ') . "{$specialty->name_ar} (#{$specialty->id})",
            entity: $specialty,
            userId: $user->id
        );

        return back()->with('success', 'تم تعديل حالة تفعيل التخصص بنجاح.');
    }
}
