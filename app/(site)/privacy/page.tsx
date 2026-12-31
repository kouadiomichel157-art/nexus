import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import TextPage from '@/components/layout/TextPage';

export const metadata: Metadata = { title: 'Données personnelles' };

/** Texte de départ, à faire relire avant l'ouverture. */
export default function PrivacyPage() {
    return <TextPage title="Vos données" rest="Le minimum, et rien à vendre." parts={[
        ['Pour acheter', "Votre adresse e-mail, pour envoyer la clé. Votre nom et votre adresse seulement si vous demandez un reçu."],
        ['Pour le compte', "Votre nom, votre e-mail, votre téléphone si vous l'ajoutez, et un mot de passe chiffré. Ils sont gardés par notre hébergeur de comptes, Supabase."],
        ['Sur votre appareil', "Le panier et les favoris sont enregistrés dans votre navigateur. Ils ne nous sont pas envoyés. Vider le navigateur les efface."],
        ['Paiement', "Le numéro de carte ou de téléphone est saisi chez l'opérateur de paiement. GhostMarket ne le voit pas."],
        ['Voir ou effacer vos données', `Écrivez à ${SITE.email} depuis l'adresse du compte.`],
    ]} />;
}
