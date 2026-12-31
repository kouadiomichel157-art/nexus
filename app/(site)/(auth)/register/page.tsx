"use client";
import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { authError } from '@/lib/auth-errors';
import AuthShell from '@/components/account/AuthShell';
import PasswordField from '@/components/account/PasswordField';

export default function RegisterPage() {
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm(f => ({ ...f, [key]: e.target.value }));

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (form.password !== form.confirm) return setError('Les deux mots de passe sont différents.');
        setLoading(true);
        setError('');
        try {
            const { error } = await createClient().auth.signUp({ email: form.email, password: form.password, options: { data: { full_name: form.name } } });
            if (error) throw error;
            setSent(true);
        } catch (err) {
            setError(authError(err));
        }
        setLoading(false);
    };
    return (
        <AuthShell title="Un compte" rest="Toutes vos clés au même endroit." game="hogwarts-legacy">
            {sent ? <>
                <h2>Vérifiez vos e-mails</h2>
                <p>Un lien de confirmation est parti à {form.email}. Ouvrez-le, puis connectez-vous.</p>
                <Link href="/login" className="btn">Se connecter</Link>
            </> : <>
                <h2>Créer un compte</h2>
                <form onSubmit={submit}>
                    <label className="champ">Nom complet<input autoComplete="name" required value={form.name} onChange={set('name')} /></label>
                    <label className="champ">Adresse e-mail<input type="email" autoComplete="email" required value={form.email} onChange={set('email')} /></label>
                    <PasswordField label="Mot de passe" hint="8 caractères au moins" autoComplete="new-password" minLength={8} value={form.password} onChange={set('password')} />
                    <PasswordField label="Le même mot de passe" autoComplete="new-password" minLength={8} value={form.confirm} onChange={set('confirm')} />
                    {error && <p className="avis erreur" role="alert">{error}</p>}
                    <button type="submit" className="btn" disabled={loading}>{loading ? 'Création en cours' : 'Créer mon compte'}</button>
                </form>
                <p className="bas"><Link href="/login" className="lien">J&apos;ai déjà un compte</Link></p>
            </>}
        </AuthShell>
    );
}
