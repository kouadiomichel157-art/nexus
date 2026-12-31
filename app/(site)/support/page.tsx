import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import ActivationGuide from '@/components/shop/ActivationGuide';

export const metadata: Metadata = { title: 'Aide', description: 'Activer une clé Steam, PlayStation, Xbox, Nintendo ou EA app, retrouver une commande, demander un remboursement.' };

const QUESTIONS = [
    ['Où est ma clé ?', <>Dans l’e-mail envoyé après le paiement, et dans <Link href="/keys" className="underline underline-offset-4">vos clés</Link> si vous avez un compte. Regardez aussi les courriers indésirables.</>],
    ['Ma clé est refusée.', <>Vérifiez la plateforme et la région écrites sur la fiche du produit, puis recopiez la clé avec ses tirets. Si elle est toujours refusée, envoyez-nous le numéro de commande et une capture du message.</>],
    ['Puis-je être remboursé ?', <>Oui, tant que la clé n’a pas été affichée. Le détail est sur la page <Link href="/remboursements" className="underline underline-offset-4">Remboursements</Link>.</>],
    ['Stock certifié ou vendeur ?', <>Le stock certifié est celui de GhostMarket : la boutique contrôle les clés avant de les vendre. Les autres offres viennent de vendeurs indépendants, avec leur prix et leur note. Le vendeur choisi est écrit dans le panier et sur le reçu.</>],
    ['Pourquoi des frais ?', <>Ils paient l’opérateur : 6,5 % en Mobile Money, 4 % par carte ou en crypto. Ils s’affichent avant chaque paiement.</>],
    ['Faut-il un compte ?', <>Non. Une adresse e-mail suffit pour acheter. Le compte sert à retrouver vos commandes.</>],
] as const;

export default function SupportPage() {
    return (
        <>
            <section><div className="cadre">
                <h1>Activer une clé <span>Choisissez votre plateforme.</span></h1>
                <ActivationGuide />
            </div></section>
            <section className="bloc cadre">
                <div className="aide">
                    <div>
                        <h2>Avant de nous écrire <span>La réponse est peut-être ici.</span></h2>
                        <a className="btn mt-6" href={`mailto:${SITE.email}?subject=Aide%20pour%20ma%20commande`}>Écrire à l’aide</a>
                    </div>
                    <dl className="questions">{QUESTIONS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
                </div>
            </section>
        </>
    );
}
