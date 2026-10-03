<?php

namespace App\Services;

use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Request;

class AuditLogger
{
    /**
     * Keys to strictly strip from logs for security.
     */
    protected static array $hiddenKeys = [
        'password',
        'password_confirmation',
        'current_password',
        'token',
        'remember_token',
        'passport_image',
        'photo_image',
    ];

    /**
     * Record an audit log entry safely.
     */
    public static function log(
        string $action,
        ?string $description = null,
        ?Model $entity = null,
        ?array $oldValues = null,
        ?array $newValues = null,
        ?int $userId = null
    ): AuditLog {
        $user = Auth::user();
        $finalUserId = $userId ?? ($user ? $user->id : null);

        return AuditLog::create([
            'user_id' => $finalUserId,
            'action' => $action,
            'entity_type' => $entity ? get_class($entity) : null,
            'entity_id' => $entity ? (string) $entity->getKey() : null,
            'description' => $description,
            'ip_address' => Request::ip(),
            'user_agent' => substr(Request::userAgent() ?? '', 0, 500),
            'old_values' => $oldValues ? self::sanitize($oldValues) : null,
            'new_values' => $newValues ? self::sanitize($newValues) : null,
        ]);
    }

    /**
     * Sanitize values to remove sensitive keys.
     */
    protected static function sanitize(array $data): array
    {
        $sanitized = [];

        foreach ($data as $key => $value) {
            if (in_array(strtolower($key), self::$hiddenKeys, true)) {
                $sanitized[$key] = '[FILTERED]';
            } elseif (is_array($value)) {
                $sanitized[$key] = self::sanitize($value);
            } else {
                $sanitized[$key] = $value;
            }
        }

        return $sanitized;
    }
}
