<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Trainee extends Model
{
    protected $table = 'trainees';

    protected $fillable = [
        'user_id',
        'etablissement_id',
        'wilaya_id',
        'specialty_id',
        'registration_code',
        'first_name',
        'last_name',
        'gender',
        'birth_date',
        'birth_place',
        'passport_number',
        'initial_password',
        'photo_path',
        'passport_path',
        'status',
        'certification_statement',
        'certified_at',
        'certified_by',
    ];

    protected $casts = [
        'birth_date' => 'date',
        'certified_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function etablissement(): BelongsTo
    {
        return $this->belongsTo(Etablissement::class, 'etablissement_id', 'IDetablissement');
    }

    public function wilaya(): BelongsTo
    {
        return $this->belongsTo(Wilaya::class, 'wilaya_id', 'IDWilayaa');
    }

    public function specialty(): BelongsTo
    {
        return $this->belongsTo(Specialty::class, 'specialty_id');
    }

    public function certifier(): BelongsTo
    {
        return $this->belongsTo(User::class, 'certified_by');
    }

    public function documents(): HasMany
    {
        return $this->hasMany(TraineeDocument::class, 'trainee_id');
    }

    public function approvals(): HasMany
    {
        return $this->hasMany(RegistrationApproval::class, 'trainee_id');
    }

    public function examAttempts(): HasMany
    {
        return $this->hasMany(TraineeExamAttempt::class, 'trainee_id');
    }
}
