<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Wilaya extends Model
{
    protected $table = 'wilaya';
    protected $primaryKey = 'IDWilayaa';
    public $incrementing = false;
    protected $keyType = 'int';
    public $timestamps = false;

    protected $guarded = [];

    protected $appends = ['Wilayaa'];

    /**
     * Virtual attribute mapping to Arabic / official name
     */
    public function getWilayaaAttribute(): string
    {
        return $this->Nom ?? $this->NomFr ?? (string) $this->IDWilayaa;
    }

    /**
     * Etablissements in this wilaya (matched via IDDFEP -> IDWilayaa)
     */
    public function etablissements(): HasMany
    {
        return $this->hasMany(Etablissement::class, 'IDDFEP', 'IDWilayaa');
    }

    /**
     * Trainees residing/registered in this wilaya
     */
    public function trainees(): HasMany
    {
        return $this->hasMany(Trainee::class, 'wilaya_id', 'IDWilayaa');
    }

    /**
     * Directorate or regional users scoped to this wilaya
     */
    public function users(): HasMany
    {
        return $this->hasMany(User::class, 'wilaya_id', 'IDWilayaa');
    }
}
