"use client";
import { FormEvent, ReactNode, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { authError } from '@/lib/auth-errors';
import PasswordField from '@/components/account/PasswordField';

/** Connexion à un espace de gestion. */
export default function LoginForm({ title, to, children }: { title: string; to: string; children?: ReactNode }) {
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
            router.push(to);
            router.refresh();
        } catch (err) {
            setError(authError(err).replace(' Vous pouvez acheter sans compte.', ' Réessayez plus tard.'));
            setLoading(false);
        }
    };
    return (
        <>
            <h2>{title}</h2>
            <form onSubmit={submit}>
                <label className="champ">Adresse e-mail<input type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} /></label>
                <PasswordField label="Mot de passe" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} />
                {error && <p className="avis erreur" role="alert">{error}</p>}
                <button type="submit" className="btn" disabled={loading}>{loading ? 'Connexion en cours' : 'Se connecter'}</button>
            </form>
            {children}
        </>
    );
}
