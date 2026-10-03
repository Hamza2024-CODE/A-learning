<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Specialty extends Model
{
    protected $table = 'specialties';

    protected $fillable = [
        'name_ar',
        'name_fr',
        'code',
        'description',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function trainees(): HasMany
    {
        return $this->hasMany(Trainee::class, 'specialty_id');
    }
}
