"use client";
import { useCurrency } from '@/context/CurrencyContext';
import Link from 'next/link';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { most, useCart } from '@/context/CartContext';
import Rolling from '@/components/ui/Rolling';
import { Thumb } from './Cover';
import SoldBy from './SoldBy';

export default function CartView() {
    const { full, unit } = useCurrency();
    const { cart, addToCart, decreaseQuantity, removeFromCart, totalPrice, totalItems, ready } = useCart();
    if (ready && !cart.length) return (
        <section><div className="cadre">
            <h1>Votre panier est vide <span>Le catalogue ne l’est pas.</span></h1>
            <div className="flex flex-wrap gap-2"><Link href="/jeux" className="btn">Voir les jeux</Link><Link href="/cartes" className="btn btn-calme">Voir les cartes</Link></div>
        </div></section>
    );
    return (
        <section><div className="cadre">
            <h1>Votre panier <span>{ready ? `${totalItems} article${totalItems > 1 ? 's' : ''}.` : 'Un instant.'}</span></h1>
            {ready && (
                <div className="achat">
                    <ul className="lignes">
                        {cart.map(item => (
                            <li key={item.id}>
                                <Link href={`/product/${item.slug}`} className="vignette" tabIndex={-1} aria-hidden="true"><Thumb product={item} /></Link>
                                <div>
                                    <Link href={`/product/${item.slug}`}><b>{item.title}</b></Link>
                                    <span className="gris">{item.detail}, {item.platform}</span>
                                    <SoldBy seller={item.seller} />
                                    <div className="quantite">
                                        <button type="button" aria-label={`Un ${item.title} de moins`} disabled={item.quantity < 2} onClick={() => decreaseQuantity(item.id)}><Minus aria-hidden="true" /></button>
                                        <output aria-label="Quantité">{item.quantity}</output>
                                        <button type="button" disabled={item.quantity >= most(item)} aria-label={`Un ${item.title} de plus`} onClick={() => addToCart(item)}><Plus aria-hidden="true" /></button>
                                        <button type="button" className="lien" onClick={() => removeFromCart(item.id)}>Retirer</button>
                                    </div>
                                </div>
                                <span className="prix">{full(item.price * item.quantity)}</span>
                            </li>
                        ))}
                    </ul>
                    <aside className="resume" aria-label="Total">
                        <h2>Total avant frais</h2>
                        <span className="montant"><Rolling value={totalPrice} /><small>{unit}</small></span>
                        <p className="gris">Les frais dépendent du moyen de paiement : 6,5 % en Mobile Money, 4 % par carte ou en crypto. Vous les voyez avant de payer.</p>
                        <Link href="/checkout" className="btn btn-rond">Passer au paiement<i aria-hidden="true"><ArrowRight /></i></Link>
                        <Link href="/catalogue" className="lien justify-self-center">Continuer mes achats</Link>
                    </aside>
                </div>
            )}
        </div></section>
    );
}
