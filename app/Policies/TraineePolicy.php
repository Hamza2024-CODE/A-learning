<?php

namespace App\Policies;

use App\Enums\UserRole;
use App\Models\Trainee;
use App\Models\User;

class TraineePolicy
{
    /**
     * Determine whether the user can view any trainees.
     */
    public function viewAny(User $user): bool
    {
        return in_array($user->role, [
            UserRole::SUPER_ADMIN->value,
            UserRole::MINISTRY_ADMIN->value,
            UserRole::DIRECTORATE_ADMIN->value,
            UserRole::INSTITUTION_ADMIN->value,
        ], true);
    }

    /**
     * Determine whether the user can view the specific trainee.
     * Enforces strict multi-tenant data isolation.
     */
    public function view(User $user, Trainee $trainee): bool
    {
        if ($user->isSuperAdmin() || $user->isMinistryAdmin()) {
            return true;
        }

        if ($user->isDirectorateAdmin()) {
            // Must belong to the directorate's wilaya
            return (int) $user->wilaya_id === (int) $trainee->wilaya_id;
        }

        if ($user->isInstitutionAdmin()) {
            // Must belong to the exact same etablissement
            return (int) $user->etablissement_id === (int) $trainee->etablissement_id;
        }

        if ($user->isTrainee()) {
            // Trainee can only view their own linked record
            return (int) $user->id === (int) $trainee->user_id;
        }

        return false;
    }

    /**
     * Determine whether the user can register a new trainee.
     */
    public function create(User $user): bool
    {
        return in_array($user->role, [
            UserRole::SUPER_ADMIN->value,
            UserRole::MINISTRY_ADMIN->value,
            UserRole::INSTITUTION_ADMIN->value,
        ], true);
    }

    /**
     * Determine whether the user can update the trainee.
     */
    public function update(User $user, Trainee $trainee): bool
    {
        if ($user->isSuperAdmin() || $user->isMinistryAdmin()) {
            return true;
        }

        if ($user->isInstitutionAdmin()) {
            // Institution can update only its own trainee and only if not archived/suspended
            return (int) $user->etablissement_id === (int) $trainee->etablissement_id
                && in_array($trainee->status, ['DRAFT', 'CERTIFIED'], true);
        }

        // Directorate and Trainee cannot edit core trainee registration data
        return false;
    }

    /**
     * Determine whether the user can formally certify the trainee data.
     */
    public function certify(User $user, Trainee $trainee): bool
    {
        if ($user->isSuperAdmin()) {
            return true;
        }

        if ($user->isInstitutionAdmin()) {
            return (int) $user->etablissement_id === (int) $trainee->etablissement_id;
        }

        return false;
    }

    /**
     * Determine whether the user can delete the trainee.
     */
    public function delete(User $user, Trainee $trainee): bool
    {
        // Only Central Super Admin can permanently remove records
        return $user->isSuperAdmin();
    }
}
