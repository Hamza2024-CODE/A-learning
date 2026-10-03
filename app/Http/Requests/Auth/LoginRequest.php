<?php

namespace App\Http\Requests\Auth;

use App\Services\AuditLogger;
use Illuminate\Auth\Events\Lockout;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class LoginRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     * Supports both 'username' and legacy 'email' input parameters.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'username' => ['nullable', 'string'],
            'email' => ['nullable', 'string'],
            'password' => ['required', 'string'],
        ];
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        if (! $this->filled('username') && $this->filled('email')) {
            $this->merge([
                'username' => $this->input('email'),
            ]);
        }
    }

    /**
     * Attempt to authenticate the request's credentials.
     * Supports both username and email transparently.
     *
     * @throws ValidationException
     */
    public function authenticate(): void
    {
        $this->ensureIsNotRateLimited();

        $input = $this->filled('username')
            ? $this->string('username')->trim()->toString()
            : $this->string('email')->trim()->toString();

        if (empty($input)) {
            throw ValidationException::withMessages([
                'username' => 'يرجى إدخال اسم المستخدم أو البريد الإلكتروني.',
            ]);
        }

        $password = $this->string('password')->toString();
        $remember = $this->boolean('remember');

        // Check whether the input looks like an email or a username
        $isEmail = filter_var($input, FILTER_VALIDATE_EMAIL) !== false;
        $primaryField = $isEmail ? 'email' : 'username';
        $secondaryField = $isEmail ? 'username' : 'email';

        $authenticated = Auth::attempt([$primaryField => $input, 'password' => $password], $remember);

        if (! $authenticated) {
            // Try fallback field in case username looks like email or vice versa
            $authenticated = Auth::attempt([$secondaryField => $input, 'password' => $password], $remember);
        }

        if ($authenticated && !Auth::user()->is_active) {
            $deactivatedUser = Auth::user();
            Auth::logout();
            AuditLogger::log(
                action: 'LOGIN_BLOCKED_INACTIVE',
                description: "محاولة دخول مرفوضة لحساب معطل: #{$deactivatedUser->id} [{$input}]",
                userId: $deactivatedUser->id
            );
            throw ValidationException::withMessages([
                'username' => 'تم تعطيل هذا الحساب من طرف إدارة النظام. يرجى التواصل مع المشرف العام.',
            ]);
        }

        if (! $authenticated) {
            RateLimiter::hit($this->throttleKey());

            AuditLogger::log(
                action: 'LOGIN_FAILED',
                description: "Failed login attempt for identifier [{$input}] from IP [{$this->ip()}]"
            );

            throw ValidationException::withMessages([
                'username' => 'بيانات تسجيل الدخول المدخلة غير صحيحة. يرجى التحقق من اسم المستخدم وكلمة المرور.',
            ]);
        }

        RateLimiter::clear($this->throttleKey());

        AuditLogger::log(
            action: 'LOGIN_SUCCESS',
            description: "Successful login for user #".Auth::id()." [{$input}]",
            entity: Auth::user()
        );
    }

    /**
     * Ensure the login request is not rate limited.
     *
     * @throws ValidationException
     */
    public function ensureIsNotRateLimited(): void
    {
        if (! RateLimiter::tooManyAttempts($this->throttleKey(), 5)) {
            return;
        }

        event(new Lockout($this));

        $seconds = RateLimiter::availableIn($this->throttleKey());

        AuditLogger::log(
            action: 'LOGIN_LOCKOUT',
            description: "Rate limit lockout triggered from IP [{$this->ip()}]"
        );

        throw ValidationException::withMessages([
            'username' => trans('auth.throttle', [
                'seconds' => $seconds,
                'minutes' => ceil($seconds / 60),
            ]),
        ]);
    }

    /**
     * Get the rate limiting throttle key for the request.
     */
    public function throttleKey(): string
    {
        $identifier = $this->string('username')->trim()->toString() ?: $this->string('email')->trim()->toString();
        return Str::transliterate(Str::lower($identifier).'|'.$this->ip());
    }
}
