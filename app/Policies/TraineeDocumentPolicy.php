<?php

namespace App\Policies;

use App\Models\TraineeDocument;
use App\Models\User;

class TraineeDocumentPolicy
{
    /**
     * Determine whether the user can view/download the document.
     * Inherits Trainee access isolation.
     */
    public function view(User $user, TraineeDocument $document): bool
    {
        return $user->can('view', $document->trainee);
    }

    /**
     * Determine whether the user can upload documents for this trainee.
     */
    public function upload(User $user, TraineeDocument $document): bool
    {
        return $user->can('update', $document->trainee);
    }

    /**
     * Determine whether the user can delete the document.
     */
    public function delete(User $user, TraineeDocument $document): bool
    {
        if ($user->isSuperAdmin()) {
            return true;
        }

        if ($user->isInstitutionAdmin()) {
            return (int) $user->etablissement_id === (int) $document->trainee->etablissement_id
                && $document->trainee->status === 'DRAFT';
        }

        return false;
    }
}
