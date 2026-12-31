"use client";
import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { authError } from '@/lib/auth-errors';
import AuthShell from '@/components/account/AuthShell';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { error } = await createClient().auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/update-password` });
            if (error) throw error;
            setSent(true);
        } catch (err) {
            setError(authError(err));
        }
        setLoading(false);
    };
    return (
        <AuthShell title="Mot de passe oublié" rest="Un lien suffit." game="red-dead-redemption-2">
            {sent ? <>
                <h2>Vérifiez vos e-mails</h2>
                <p>Si un compte existe pour {email}, un lien vient de partir. Il sert à choisir un nouveau mot de passe.</p>
                <Link href="/login" className="btn">Revenir à la connexion</Link>
            </> : <>
                <h2>Recevoir un lien</h2>
                <form onSubmit={submit}>
                    <label className="champ">Adresse e-mail<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
                    {error && <p className="avis erreur" role="alert">{error}</p>}
                    <button type="submit" className="btn" disabled={loading}>{loading ? 'Envoi en cours' : 'Envoyer le lien'}</button>
                </form>
                <p className="bas"><Link href="/login" className="lien">Revenir à la connexion</Link></p>
            </>}
        </AuthShell>
    );
}
