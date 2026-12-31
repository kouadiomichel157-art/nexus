"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, MapPin, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { discount, money, type Product } from '@/lib/catalogue';
import { METHODS, feeOf, saveMethod, type MethodId } from '@/lib/payment';
import { Countdown } from '@/components/home/FlashSale';
import BrandLogo from '@/components/ui/BrandLogo';
import Heart from '@/components/ui/Heart';
import Rolling from '@/components/ui/Rolling';
import Tabs from '@/components/ui/Tabs';

const CHOICES = METHODS.filter(m => m.id !== 'binance');

export default function BuyPanel({ product }: { product: Product }) {
    const router = useRouter();
    const { cart, addToCart, ensureInCart } = useCart();
    const [method, setMethod] = useState<MethodId>('momo');
    const fee = feeOf(product.price, method), chosen = METHODS.find(m => m.id === method)!, off = discount(product);
    const count = cart.find(i => i.id === product.id)?.quantity ?? 0;
    const buy = () => { ensureInCart(product); saveMethod(method); router.push('/checkout'); };

    if (!product.price) return <div className="acheter"><p>Aucun vendeur ne propose ce produit en ce moment.</p><Heart id={product.id} title={product.title} /></div>;
    return (
        <>
            <div className="acheter">
                {product.flashEnd && <div className="acheter-flash"><b>Vente flash</b><Countdown end={product.flashEnd} /></div>}
                <div className="acheter-prix">
                    <span className="montant"><Rolling value={product.price} /><small>FCFA</small></span>
                    {off > 0 && <><span className="remise">-{off}&nbsp;%</span><s className="prix"><span className="cache">Au lieu de </span>{money(product.oldPrice!)}</s></>}
                </div>
                <div>
                    <Tabs label="Moyen de paiement" options={CHOICES} value={method} onChange={setMethod} />
                    <p className="acheter-frais">Avec {money(fee)} FCFA de frais ({String(chosen.fee).replace('.', ',')}&nbsp;%), vous payez <b><Rolling value={product.price + fee} /> FCFA</b></p>
                </div>
                <div className="acheter-boutons">
                    <button type="button" className="btn" onClick={buy}>Acheter maintenant</button>
                    <button type="button" className="btn btn-calme" onClick={() => addToCart(product)}><ShoppingCart aria-hidden="true" />{count ? `Au panier (${count})` : 'Ajouter au panier'}</button>
                </div>
                <ul className="acheter-faits">
                    <li><BrandLogo name={product.platform} />S&apos;active sur {product.platform === 'PC' ? 'votre PC' : product.platform}</li>
                    <li><MapPin aria-hidden="true" />Région : {product.region}</li>
                    <li><Mail aria-hidden="true" />Code envoyé par e-mail</li>
                </ul>
            </div>
            <div className="acheter-barre">
                <span className="montant">{money(product.price)}<small>FCFA</small></span>
                <button type="button" className="btn btn-calme btn-icone" aria-label="Ajouter au panier" onClick={() => addToCart(product)}><ShoppingCart aria-hidden="true" /></button>
                <button type="button" className="btn" onClick={buy}>Acheter</button>
            </div>
        </>
    );
}
