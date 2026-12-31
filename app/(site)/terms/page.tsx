import type { Metadata } from 'next';
import TextPage from '@/components/layout/TextPage';

export const metadata: Metadata = { title: 'Conditions de vente' };

/** Texte de départ, à faire relire avant l’ouverture : raison sociale, RCCM et adresse restent à ajouter. */
export default function TermsPage() {
    return <TextPage title="Conditions" rest="Ce que vous achetez, et comment." parts={[
        ['Ce que nous vendons', "Des clés de jeux, des cartes cadeaux, des abonnements et des licences, sous forme de codes. Rien n’est envoyé par la poste."],
        ['Qui vend', "Le stock certifié est vendu par GhostMarket. Les autres offres sont vendues par des vendeurs indépendants, dont le nom figure sur la fiche, dans le panier et sur le reçu."],
        ['Prix et frais', "Les prix sont fixés en francs CFA. L’affichage en dollars ou en euros suit le taux de la boutique : 1 $ pour 670 FCFA, 1 € pour 690 FCFA. Les frais du moyen de paiement s’ajoutent et s’affichent avant de valider : 6,5 % en Mobile Money, 4 % par carte, en crypto ou avec Binance Pay."],
        ['Livraison', "Le code part à l’adresse e-mail indiquée au paiement. Il apparaît aussi dans votre compte si vous en avez un."],
        ['Région et plateforme', "Chaque fiche indique où le code s’active. Un code acheté pour une autre région ou une autre console ne peut pas être échangé après avoir été affiché."],
        ['Remboursement', "Un code qui n’a pas été affiché peut être remboursé. Afficher la clé vaut renoncement au droit de rétractation."],
        ['Version de démonstration', "Ce site est une démonstration. Les paiements sont simulés et aucune vente n’est conclue."],
    ]} />;
}
