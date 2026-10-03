<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TraineeExamAttempt extends Model
{
    protected $fillable = [
        'trainee_id',
        'exam_id',
        'started_at',
        'completed_at',
        'score',
        'total_possible',
        'status',
        'passed',
        'answers',
    ];

    protected $casts = [
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
        'score' => 'float',
        'total_possible' => 'float',
        'passed' => 'boolean',
        'answers' => 'array',
    ];

    public function trainee(): BelongsTo
    {
        return $this->belongsTo(Trainee::class);
    }

    public function exam(): BelongsTo
    {
        return $this->belongsTo(Exam::class);
    }
}
