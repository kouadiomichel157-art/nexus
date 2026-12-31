import Link from 'next/link';
import { SITE } from '@/lib/site';
import { DEMO } from '@/lib/demo';
import { Wordmark } from '@/components/ui/Logo';
import PayLogos from '@/components/ui/PayLogos';

const COLUMNS = [
    { title: 'Boutique', links: [['Promotions', '/offres'], ['Jeux', '/jeux'], ['Fortnite', '/fortnite'], ['Cartes cadeaux', '/cartes'], ['Abonnements', '/abonnements'], ['Logiciels', '/logiciels']] },
    { title: 'Compte', links: [['Mes commandes', '/orders'], ['Mes clés', '/keys'], ['Mes favoris', '/catalogue?plateforme=favoris'], ['Panier', '/cart'], ['Espace vendeur', '/vendor/login']] },
    { title: 'Aide', links: [['Activer une clé', '/support'], ['Remboursements', '/remboursements'], ['Conditions', '/terms'], ['Données personnelles', '/privacy']] },
];

export default function Footer() {
    return (
        <footer className="pied">
            <div className="cadre">
                <div className="pied-haut">
                    <div>
                        <Link href="/" className="marque" aria-label="GhostMarket, accueil"><Wordmark /></Link>
                        <h2>Une question avant d’acheter&nbsp;?</h2>
                        <p>Le support répond par e-mail, avec votre numéro de commande si vous en avez un.</p>
                        <a className="btn btn-calme" href={`mailto:${SITE.email}`}>Écrire au support</a>
                    </div>
                    {COLUMNS.map(c => (
                        <nav key={c.title} aria-label={c.title}>
                            <h3>{c.title}</h3>
                            <ul>{c.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
                        </nav>
                    ))}
                </div>
                <PayLogos />
                <div className="pied-bas">
                    <p>© {new Date().getFullYear()} {SITE.name}, {SITE.city}.{DEMO && " Produits et prix d’exemple, paiement simulé."}</p>
                    <p>Images des jeux, des packs et des cartes : leurs éditeurs. Vidéos et notes : Steam. {SITE.name} n’est pas affilié aux marques vendues.</p>
                </div>
            </div>
        </footer>
    );
}
