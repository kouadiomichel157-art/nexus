"use client";
import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { authError } from '@/lib/auth-errors';

export default function ProfilePage() {
    const [email, setEmail] = useState<string>();
    const [form, setForm] = useState({ full_name: '', phone: '' });
    const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [error, setError] = useState('');

    useEffect(() => {
        createClient().auth.getUser().then(({ data: { user } }) => {
            setEmail(user?.email ?? '');
            setForm({ full_name: user?.user_metadata?.full_name ?? '', phone: user?.user_metadata?.phone ?? '' });
        }).catch(() => setEmail(''));
    }, []);

    const save = async (e: FormEvent) => {
        e.preventDefault();
        setStatus('saving');
        setError('');
        try {
            const { error } = await createClient().auth.updateUser({ data: form });
            if (error) throw error;
            setStatus('saved');
        } catch (err) {
            setError(authError(err));
            setStatus('idle');
        }
    };
    const change = (key: keyof typeof form) => (e: { target: { value: string } }) => { setForm(f => ({ ...f, [key]: e.target.value })); setStatus('idle'); };
    if (email === undefined) return <p className="gris">Chargement de votre profil.</p>;
    return (
        <form className="profil" onSubmit={save}>
            <label className="champ">Adresse e-mail<input type="email" value={email} readOnly /><small>Vos clés sont envoyées ici.</small></label>
            <label className="champ">Nom complet<input autoComplete="name" value={form.full_name} onChange={change('full_name')} /></label>
            <label className="champ">Téléphone Mobile Money<input type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={change('phone')} /></label>
            {error && <p className="avis erreur" role="alert">{error}</p>}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <button type="submit" className="btn" disabled={status === 'saving'}><span aria-live="polite">{{ idle: 'Enregistrer', saving: 'Enregistrement en cours', saved: 'Enregistré' }[status]}</span></button>
                <Link href="/forgot-password" className="lien">Changer de mot de passe</Link>
            </div>
        </form>
    );
}
