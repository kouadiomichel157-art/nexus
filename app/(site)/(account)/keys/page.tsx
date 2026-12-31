import type { Metadata } from 'next';
import { bySlugs } from '@/lib/catalogue';
import KeyTicket from '@/components/shop/KeyTicket';

export const metadata: Metadata = { title: 'Mes clés' };

/** Clés d’exemple. À remplacer par la table `keys`, filtrée sur l’acheteur connecté. */
const KEYS = [{ slug: 'fc-24-standard', order: 'GM-88321', code: 'GHST-S24F-C24X' }, { slug: 'xbox-game-pass-ultimate-1-mois', order: 'GM-88204', code: 'GHST-SGPU-1M0X' }];

export default function KeysPage() {
    return (
        <div className="livraison">
            <div className="tickets">
                {KEYS.map(k => {
                    const [product] = bySlugs(k.slug);
                    return <KeyTicket key={k.order} product={product} code={k.code} lines={[['Commande', k.order], ['Activation', product.platform]]} note="Une clé vue n’est plus remboursable. Ceci est une clé d’exemple." />;
                })}
            </div>
        </div>
    );
}
