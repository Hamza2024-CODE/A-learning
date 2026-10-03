<?php

namespace App\Policies;

use App\Models\AuditLog;
use App\Models\User;

class AuditLogPolicy
{
    /**
     * Only Super Admin and Ministry Admin can view audit logs.
     */
    public function viewAny(User $user): bool
    {
        return $user->isSuperAdmin() || $user->isMinistryAdmin();
    }

    public function view(User $user, AuditLog $auditLog): bool
    {
        return $user->isSuperAdmin() || $user->isMinistryAdmin();
    }

    public function create(User $user): bool
    {
        return false; // Created via service only
    }

    public function update(User $user, AuditLog $auditLog): bool
    {
        return false; // Immutable
    }

    public function delete(User $user, AuditLog $auditLog): bool
    {
        return false; // Immutable audit trail
    }
}
