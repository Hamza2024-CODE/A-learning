<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Etablissement extends Model
{
    protected $table = 'etablissement';
    protected $primaryKey = 'IDetablissement';
    public $incrementing = true;
    protected $keyType = 'int';
    public $timestamps = false;

    protected $guarded = [];

    protected $appends = ['NomAr'];

    /**
     * Virtual attribute alias to Arabic name column 'Nom'
     */
    public function getNomArAttribute(): string
    {
        return $this->Nom ?? $this->NomFr ?? '';
    }

    /**
     * The Wilaya / DFEP this etablissement belongs to
     */
    public function wilaya(): BelongsTo
    {
        return $this->belongsTo(Wilaya::class, 'IDDFEP', 'IDWilayaa');
    }

    /**
     * Trainees registered at this etablissement
     */
    public function trainees(): HasMany
    {
        return $this->hasMany(Trainee::class, 'etablissement_id', 'IDetablissement');
    }

    /**
     * Users associated with this institution
     */
    public function users(): HasMany
    {
        return $this->hasMany(User::class, 'etablissement_id', 'IDetablissement');
    }
}
