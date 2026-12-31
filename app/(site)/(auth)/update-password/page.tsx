"use client";
import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { authError } from '@/lib/auth-errors';
import AuthShell from '@/components/account/AuthShell';
import PasswordField from '@/components/account/PasswordField';

/** Arrivée du lien « mot de passe oublié », après /auth/callback. */
export default function UpdatePasswordPage() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { error } = await createClient().auth.updateUser({ password });
            if (error) throw error;
            setDone(true);
        } catch (err) {
            setError(authError(err));
        }
        setLoading(false);
    };
    return (
        <AuthShell title="Nouveau mot de passe" rest="Puis retour à vos clés." game="red-dead-redemption-2">
            {done ? <>
                <h2>C&apos;est changé</h2>
                <Link href="/orders" className="btn">Voir mes commandes</Link>
            </> : <>
                <h2>Choisir un mot de passe</h2>
                <form onSubmit={submit}>
                    <PasswordField label="Nouveau mot de passe" hint="8 caractères au moins" autoComplete="new-password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} />
                    {error && <p className="avis erreur" role="alert">{error}</p>}
                    <button type="submit" className="btn" disabled={loading}>{loading ? 'Enregistrement en cours' : 'Enregistrer'}</button>
                </form>
                <p className="bas"><Link href="/forgot-password" className="lien">Demander un autre lien</Link></p>
            </>}
        </AuthShell>
    );
}
