"use client";
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import Tabs from '@/components/ui/Tabs';

const PLATFORMS = [{ id: 'PC', name: 'PC' }, { id: 'PSN', name: 'PlayStation', size: 1.5 }, { id: 'Xbox', name: 'Xbox' }, { id: 'Nintendo', name: 'Nintendo', size: 1.3 }, { id: 'Software', name: 'Logiciel', size: 1.2 }] as const;
type PlatformId = (typeof PLATFORMS)[number]['id'];
const toSlug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function NewProductPage() {
    const router = useRouter();
    const [form, setForm] = useState({ title: '', slug: '', description: '', image_url: '', cover_url: '', release_date: '', is_weekly_offer: false });
    const [platform, setPlatform] = useState<PlatformId>('PC');
    const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [error, setError] = useState('');
    const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm(f => ({ ...f, [key]: e.target.value, ...(key === 'title' ? { slug: toSlug(e.target.value) } : {}) }));

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setStatus('saving');
        setError('');
        const { error } = await createClient().from('products').insert([{ ...form, slug: toSlug(form.slug), platform, cover_url: form.cover_url || null, release_date: form.release_date || null }]);
        if (error) {
            setError(error.code === '23505' ? 'Cette adresse est déjà prise par un autre produit. Changez-la.' : `Le produit n'est pas enregistré : ${error.message}`);
            return setStatus('idle');
        }
        setStatus('saved');
        setTimeout(() => router.push('/admin/products'), 900);
    };
    return (
        <>
            <h1>Nouveau produit <span>Il apparaît en boutique avec sa première offre.</span></h1>
            <div className="fiche-gestion">
                <form onSubmit={submit}>
                    <label className="champ">Titre<input required value={form.title} onChange={set('title')} placeholder="Call of Duty: Modern Warfare III" /></label>
                    <label className="champ">Adresse de la fiche<input required value={form.slug} onChange={set('slug')} /><small>/product/{form.slug || 'titre-du-jeu'}</small></label>
                    <div className="groupe"><span className="titre">Plateforme</span><Tabs label="Plateforme" options={PLATFORMS} value={platform} onChange={setPlatform} /></div>
                    <label className="champ">Description<textarea value={form.description} onChange={set('description')} /></label>
                    <label className="champ">Date de sortie<input type="date" value={form.release_date} onChange={set('release_date')} /></label>
                    <label className="champ">Jaquette verticale<input type="url" required value={form.image_url} onChange={set('image_url')} placeholder="https://" /></label>
                    <label className="champ">Grande illustration<input type="url" value={form.cover_url} onChange={set('cover_url')} placeholder="https://" /><small>Facultative. Sans texte, au format paysage.</small></label>
                    <label className="bascule"><input type="checkbox" checked={form.is_weekly_offer} onChange={e => setForm({ ...form, is_weekly_offer: e.target.checked })} /><i aria-hidden="true" />Montrer en premier sur l&apos;accueil</label>
                    {error && <p className="avis erreur" role="alert">{error}</p>}
                    <button type="submit" className="btn justify-self-start" disabled={status !== 'idle'}><span aria-live="polite">{{ idle: 'Enregistrer le produit', saving: 'Enregistrement en cours', saved: 'Produit enregistré' }[status]}</span></button>
                </form>
                <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <div className="apercu aspect-[2/3] max-w-[260px] w-full">{form.image_url ? <img src={form.image_url} alt="Aperçu de la jaquette" /> : 'Jaquette'}</div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <div className="apercu aspect-video">{form.cover_url ? <img src={form.cover_url} alt="Aperçu de l'illustration" /> : 'Illustration'}</div>
                </div>
            </div>
        </>
    );
}
