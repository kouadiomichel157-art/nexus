import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/utils/supabase/server';

/** Les liens envoyés par Supabase arrivent ici avec un code, échangé contre une session. */
export async function GET(request: NextRequest) {
    const { searchParams, origin } = request.nextUrl;
    const code = searchParams.get('code'), wanted = searchParams.get('next') ?? '/orders';
    // Seulement une page de ce site : jamais une adresse extérieure glissée dans le lien.
    const next = /^\/(?![/\\])/.test(wanted) ? wanted : '/orders';
    if (code) {
        try {
            const { error } = await createClient().auth.exchangeCodeForSession(code);
            if (!error) return NextResponse.redirect(new URL(next, origin));
        } catch { /* service de comptes injoignable */ }
    }
    return NextResponse.redirect(new URL('/forgot-password', origin));
}
