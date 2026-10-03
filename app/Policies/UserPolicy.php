<?php

namespace App\Policies;

use App\Models\User;

class UserPolicy
{
    /**
     * Determine whether the user can view any users list.
     */
    public function viewAny(User $currentUser): bool
    {
        return $currentUser->isSuperAdmin() || $currentUser->isMinistryAdmin();
    }

    /**
     * Determine whether the user can view another user's profile.
     */
    public function view(User $currentUser, User $model): bool
    {
        if ($currentUser->isSuperAdmin() || $currentUser->isMinistryAdmin()) {
            return true;
        }

        if ($currentUser->id === $model->id) {
            return true;
        }

        if ($currentUser->isDirectorateAdmin()) {
            return (int) $currentUser->wilaya_id === (int) $model->wilaya_id;
        }

        if ($currentUser->isInstitutionAdmin()) {
            return (int) $currentUser->etablissement_id === (int) $model->etablissement_id;
        }

        return false;
    }

    /**
     * Determine whether the user can create new users.
     */
    public function create(User $currentUser): bool
    {
        return $currentUser->isSuperAdmin() || $currentUser->isMinistryAdmin() || $currentUser->isInstitutionAdmin();
    }

    /**
     * Determine whether the user can update the specified user.
     */
    public function update(User $currentUser, User $model): bool
    {
        if ($currentUser->isSuperAdmin()) {
            return true;
        }

        if ($currentUser->id === $model->id) {
            return true;
        }

        return false;
    }

    /**
     * Determine whether the user can delete the specified user.
     */
    public function delete(User $currentUser, User $model): bool
    {
        return $currentUser->isSuperAdmin() && $currentUser->id !== $model->id;
    }
}
