import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/catalogue';
import ProductCard from '@/components/shop/ProductCard';

export default function GiftCards({ products }: { products: Product[] }) {
    return (
        <section className="bloc cadre duo" aria-labelledby="titre-cadeaux">
            <div className="duo-tete">
                <h2 id="titre-cadeaux">Cartes et abonnements</h2>
                <p>Le code arrive par e-mail et se saisit dans la boutique de votre console.</p>
                <Link href="/cartes" className="lien">Toutes les cartes<ArrowRight aria-hidden="true" /></Link>
            </div>
            <ul className="grille">{products.map(p => <ProductCard key={p.id} product={p} />)}</ul>
        </section>
    );
}
