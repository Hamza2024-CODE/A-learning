<?php

namespace App\Models;

use App\Enums\UserRole;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'username',
        'email',
        'avatar_path',
        'password',
        'role',
        'is_active',
        'wilaya_id',
        'etablissement_id',
        'must_change_password',
        'email_verified_at',
    ];

    protected $appends = [
        'avatar_url',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'must_change_password' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    /**
     * Role Helper Methods
     */
        /**
     * Get user avatar URL or fallback to trainee photo
     */
    public function getAvatarUrlAttribute(): ?string
    {
        if ($this->avatar_path) {
            return route('users.avatar', $this->id);
        }

        if ($this->isTrainee() && $this->trainee && $this->trainee->photo_path) {
            return route('trainees.document', ['trainee' => $this->trainee->id, 'type' => 'photo']);
        }

        return null;
    }

    public function isSuperAdmin(): bool
    {
        return $this->role === UserRole::SUPER_ADMIN->value;
    }

    public function isMinistryAdmin(): bool
    {
        return $this->role === UserRole::MINISTRY_ADMIN->value;
    }

    public function isDirectorateAdmin(): bool
    {
        return $this->role === UserRole::DIRECTORATE_ADMIN->value;
    }

    public function isInstitutionAdmin(): bool
    {
        return $this->role === UserRole::INSTITUTION_ADMIN->value;
    }

    public function isTrainee(): bool
    {
        return $this->role === UserRole::TRAINEE->value;
    }

    /**
     * Check if user has any of the given roles
     *
     * @param string|array $roles
     */
    public function hasRole(string|array $roles): bool
    {
        if (is_string($roles)) {
            $roles = explode(',', $roles);
        }

        $roles = array_map('trim', $roles);

        return in_array($this->role, $roles, true);
    }

    /**
     * Returns the appropriate dashboard route name for this user's role
     */
    public function dashboardRoute(): string
    {
        return match ($this->role) {
            UserRole::SUPER_ADMIN->value => 'admin.dashboard',
            UserRole::MINISTRY_ADMIN->value => 'ministry.dashboard',
            UserRole::DIRECTORATE_ADMIN->value => 'directorate.dashboard',
            UserRole::INSTITUTION_ADMIN->value => 'institution.dashboard',
            UserRole::TRAINEE->value => 'trainee.dashboard',
            default => 'dashboard',
        };
    }

    /**
     * Wilaya scope for DIRECTORATE_ADMIN
     */
    public function wilaya(): BelongsTo
    {
        return $this->belongsTo(Wilaya::class, 'wilaya_id', 'IDWilayaa');
    }

    /**
     * Etablissement scope for INSTITUTION_ADMIN
     */
    public function etablissement(): BelongsTo
    {
        return $this->belongsTo(Etablissement::class, 'etablissement_id', 'IDetablissement');
    }

    /**
     * Linked trainee profile for TRAINEE role
     */
    public function trainee(): HasOne
    {
        return $this->hasOne(Trainee::class, 'user_id', 'id');
    }

    /**
     * Audit logs created by this user
     */
    public function auditLogs(): HasMany
    {
        return $this->hasMany(AuditLog::class, 'user_id');
    }
}
