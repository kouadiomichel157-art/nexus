"use client";
import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { authError } from '@/lib/auth-errors';
import AuthShell from '@/components/account/AuthShell';
import PasswordField from '@/components/account/PasswordField';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { error } = await createClient().auth.signInWithPassword({ email, password });
            if (error) throw error;
            router.push('/orders');
            router.refresh();
        } catch (err) {
            setError(authError(err));
            setLoading(false);
        }
    };
    return (
        <AuthShell title="Votre compte" rest="Vos commandes et vos clés." game="black-myth-wukong">
            <h2>Connexion</h2>
            <form onSubmit={submit}>
                <label className="champ">Adresse e-mail<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
                <PasswordField label="Mot de passe" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} />
                {error && <p className="avis erreur" role="alert">{error}</p>}
                <button type="submit" className="btn" disabled={loading}>{loading ? 'Connexion en cours' : 'Se connecter'}</button>
            </form>
            <p className="bas"><Link href="/register" className="lien">Créer un compte</Link><Link href="/forgot-password" className="lien">Mot de passe oublié</Link></p>
        </AuthShell>
    );
}
