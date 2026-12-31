import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import TextPage from '@/components/layout/TextPage';

export const metadata: Metadata = { title: 'Remboursements' };

/** Texte de départ, à faire relire avant l'ouverture. */
export default function RefundsPage() {
    return <TextPage title="Remboursements" rest="Tant que la clé reste cachée." parts={[
        ["La clé n'a pas été affichée", "Vous pouvez demander le remboursement de la commande. Il est fait sur le moyen de paiement utilisé."],
        ['La clé a été affichée', "Elle n'est plus remboursable : on ne peut plus vérifier qu'elle n'a pas servi. C'est pour cela que le bouton demande un appui maintenu."],
        ['La clé ne fonctionne pas', "Envoyez le numéro de commande et une capture du message d'erreur. Si la clé est défectueuse, elle est remplacée ou remboursée."],
        ['Faire la demande', `Écrivez à ${SITE.email} avec votre numéro de commande, par exemple GM-88321.`],
    ]} />;
}
