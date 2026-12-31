import type { Product } from '@/lib/catalogue';
import { money } from '@/lib/catalogue';

/** La pièce et le nombre de V-Bucks du pack. Dans un pack de quêtes, ils se gagnent en jouant : c’est écrit. */
export default function VBucks({ product }: { product: Pick<Product, 'vbucks' | 'quest'> }) {
    if (!product.vbucks) return null;
    return (
        <span className="vbucks">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/fortnite/vbuck.webp" alt="" width={28} height={28} draggable={false} />
            <b>{money(product.vbucks)}</b> V-Bucks{product.quest && <small>à gagner</small>}
        </span>
    );
}
