<?php

namespace App\Policies;

use App\Models\Specialty;
use App\Models\User;

class SpecialtyPolicy
{
    /**
     * Anyone authenticated can view active specialties for selection/display.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Specialty $specialty): bool
    {
        return true;
    }

    /**
     * Only Central administrators can manage specialties.
     */
    public function create(User $user): bool
    {
        return $user->isSuperAdmin() || $user->isMinistryAdmin();
    }

    public function update(User $user, Specialty $specialty): bool
    {
        return $user->isSuperAdmin() || $user->isMinistryAdmin();
    }

    public function delete(User $user, Specialty $specialty): bool
    {
        return $user->isSuperAdmin();
    }
}
