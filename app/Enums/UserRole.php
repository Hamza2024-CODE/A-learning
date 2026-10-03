<?php

namespace App\Enums;

enum UserRole: string
{
    case SUPER_ADMIN = 'SUPER_ADMIN';
    case MINISTRY_ADMIN = 'MINISTRY_ADMIN';
    case DIRECTORATE_ADMIN = 'DIRECTORATE_ADMIN';
    case INSTITUTION_ADMIN = 'INSTITUTION_ADMIN';
    case TRAINEE = 'TRAINEE';

    public function label(): string
    {
        return match ($this) {
            self::SUPER_ADMIN => 'المشرف العام المركزي',
            self::MINISTRY_ADMIN => 'إدارة وزارة التكوين المهني',
            self::DIRECTORATE_ADMIN => 'مديرية التكوين المهني الولائية (DFEP)',
            self::INSTITUTION_ADMIN => 'المؤسسة التكوينية (معهد / مركز)',
            self::TRAINEE => 'متربص',
        };
    }
}
