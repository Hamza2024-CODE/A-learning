<?php

namespace App\Http\Middleware;

use App\Services\AuditLogger;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  ...$roles
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (! $user) {
            return redirect()->guest(route('login'));
        }

        // Support comma-separated strings inside roles array (e.g. 'SUPER_ADMIN,MINISTRY_ADMIN')
        $allowedRoles = [];
        foreach ($roles as $roleGroup) {
            $allowedRoles = array_merge($allowedRoles, array_map('trim', explode(',', $roleGroup)));
        }

        if (! $user->hasRole($allowedRoles)) {
            AuditLogger::log(
                action: 'UNAUTHORIZED_ACCESS_ATTEMPT',
                description: sprintf(
                    'User #%d (%s) with role [%s] attempted to access route [%s] requiring roles [%s]',
                    $user->id,
                    $user->username ?? $user->email,
                    $user->role,
                    $request->path(),
                    implode(', ', $allowedRoles)
                )
            );

            abort(403, 'غير مصرح لك بالوصول إلى هذه الواجهة (Access Denied).');
        }

        return $next($request);
    }
}
