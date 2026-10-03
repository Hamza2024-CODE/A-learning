export interface User {
    id: number;
    name: string;
    email: string;
    username?: string;
    avatar_url?: string | null;
    role?: 'SUPER_ADMIN' | 'MINISTRY_ADMIN' | 'DIRECTORATE_ADMIN' | 'INSTITUTION_ADMIN' | 'TRAINEE';
    wilaya_id?: number | null;
    etablissement_id?: number | null;
    email_verified_at?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    ziggy?: Record<string, unknown>;
    locale?: string;
};
