"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { discount, money, type Product } from '@/lib/catalogue';
import { DEMO } from '@/lib/demo';
import { soldBy, type Offer } from '@/lib/vendeurs';
import Tabs from '@/components/ui/Tabs';
import { Certified, SellerMark } from './SoldBy';

const SORTS = [{ id: 'prix', name: 'Moins cher' }, { id: 'note', name: 'Mieux noté' }] as const;
const PROOFS = ['Clés contrôlées avant la vente', 'Remplacée ou remboursée si elle est refusée', 'Aide directe de la boutique'];
const FIRST = 4;

/** Tous les vendeurs d’un produit : le stock certifié de la boutique à part, puis les indépendants, une ligne chacun. */
export default function Offers({ product, offers }: { product: Product; offers: Offer[] }) {
    const router = useRouter();
    const { show, unit } = useCurrency();
    const { cart, addToCart, ensureInCart } = useCart();
    const [sort, setSort] = useState<'prix' | 'note'>('prix');
    const [open, setOpen] = useState(false);
    const own = offers.find(o => o.certified), least = Math.min(...offers.map(o => o.price)), off = discount(product);
    const others = offers.filter(o => !o.certified).sort((a, b) => (sort === 'note' ? (b.positive ?? 0) - (a.positive ?? 0) : 0) || a.price - b.price);
    const seen = open || others.length <= FIRST + 1 ? others : others.slice(0, FIRST), hidden = others.length - seen.length;

    const actions = (o: Offer) => {
        const item = soldBy(product, o), inside = cart.some(i => i.id === o.id);
        return (
            <div className="offre-actions">
                <button type="button" className={o.certified ? 'btn' : 'btn btn-calme'} onClick={() => { ensureInCart(item); router.push('/checkout'); }}>Acheter<span className="cache"> chez {o.seller}</span></button>
                <button type="button" className="ajout" data-pris={inside} aria-label={`Ajouter l’offre de ${o.seller} au panier`} onClick={() => addToCart(item)}>{inside ? <Check aria-hidden="true" /> : <ShoppingCart aria-hidden="true" />}</button>
            </div>
        );
    };
    const price = (o: Offer) => (
        <p className="offre-prix">
            {o.price === least && <span className="offre-moins">Le moins cher</span>}
            {o.certified && off > 0 && <span><s className="prix"><span className="cache">Au lieu de </span>{show(product.oldPrice!)}</s><span className="remise">-{off}&nbsp;%</span></span>}
            <b className="prix">{show(o.price)} <small>{unit}</small></b>
        </p>
    );
    return (
        <section id="vendeurs" className="bloc" aria-labelledby="titre-vendeurs">
            <div className="bloc-tete">
                <h2 id="titre-vendeurs">Choisissez votre vendeur <span>{own ? 'Le stock de la boutique, ou un vendeur indépendant.' : 'Du moins cher au plus cher.'}</span></h2>
            </div>
            <div className="offres" data-boutique={!!own}>
                {own && (
                    <article className="offre-boutique">
                        <div className="offre-nom"><SellerMark /><div><h3>GhostMarket</h3><Certified /></div></div>
                        <ul>{PROOFS.map(t => <li key={t}><Check aria-hidden="true" />{t}</li>)}</ul>
                        {price(own)}
                        {actions(own)}
                    </article>
                )}
                <div>
                    {own && others.length > 2 && (
                        <div className="offres-tete">
                            <p>{others.length} vendeurs indépendants</p>
                            <Tabs label="Trier les vendeurs" options={SORTS} value={sort} onChange={setSort} />
                        </div>
                    )}
                    <ul className="offres-liste">
                        {seen.map(o => (
                            <li key={o.id}>
                                <div className="offre-nom">
                                    <SellerMark seller={o.seller} />
                                    <div>
                                        <h3>{o.seller}</h3>
                                        <p>{o.positive && <span><b>{o.positive}&nbsp;%</b> d’avis positifs</span>}{o.sales && <span>{money(o.sales)} ventes</span>}{o.region !== product.region && <span>{o.region}</span>}{o.stock && o.stock < 6 && <span className="offre-reste">Plus que {o.stock}</span>}</p>
                                    </div>
                                </div>
                                {price(o)}
                                {actions(o)}
                            </li>
                        ))}
                    </ul>
                    {hidden > 0 && <button type="button" className="btn btn-calme offres-plus" onClick={() => setOpen(true)}>Voir {hidden} autres vendeurs</button>}
                    {DEMO && <p className="petit">Vendeurs, notes et prix d’exemple.</p>}
                </div>
            </div>
        </section>
    );
}
