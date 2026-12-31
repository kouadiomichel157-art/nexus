"use client";
import { useCurrency } from '@/context/CurrencyContext';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowDown, Check, Mail, MapPin, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { discount, type Product } from '@/lib/catalogue';
import type { Options } from '@/lib/options';
import { METHODS, feeOf, saveMethod, type MethodId } from '@/lib/payment';
import { Countdown } from '@/components/home/FlashSale';
import BrandLogo from '@/components/ui/BrandLogo';
import Heart from '@/components/ui/Heart';
import Rolling from '@/components/ui/Rolling';
import Tabs from '@/components/ui/Tabs';
import type { Offer } from '@/lib/vendeurs';
import { Thumb } from './Cover';
import { Certified, SellerMark } from './SoldBy';

const CHOICES = METHODS.filter(m => m.id !== 'binance');
const MOST = 10;

interface Props { product: Product; options: Options | null; onOption: (id: string) => void; extras: Product[]; offers: Offer[] }

export default function BuyPanel({ product, options, onOption, extras, offers }: Props) {
    const router = useRouter();
    const { show, full, unit } = useCurrency();
    const { cart, addToCart, ensureInCart, removeFromCart } = useCart();
    const [method, setMethod] = useState<MethodId>('momo');
    const [quantity, setQuantity] = useState(1);
    const total = product.price * quantity, fee = feeOf(total, method), chosen = METHODS.find(m => m.id === method)!, off = discount(product);
    const others = offers.filter(o => o.id !== product.id), least = Math.min(...others.map(o => o.price)), limit = Math.min(MOST, product.stock ?? MOST);
    const count = cart.find(i => i.id === product.id)?.quantity ?? 0;
    const buy = () => { ensureInCart(product, quantity); saveMethod(method); router.push('/checkout'); };

    if (!product.price) return <div className="acheter"><p>Aucun vendeur ne propose ce produit en ce moment.</p><Heart id={product.id} title={product.title} /></div>;
    return (
        <>
            <div className="acheter">
                {product.flashEnd && <div className="acheter-flash"><i className="hachures" aria-hidden="true" /><b>Vente flash</b><Countdown end={product.flashEnd} /></div>}
                {options && (
                    <fieldset className="choix" data-court={options.label !== 'Édition'}>
                        <legend>{options.label}</legend>
                        {options.items.map(({ name, product: p }) => (
                            <label key={p.id}>
                                <input type="radio" name="option" value={p.id} checked={p.id === product.id} onChange={() => onOption(p.id)} />
                                <b>{name}</b><span className="prix">{show(p.price)}<span className="cache"> {unit}</span></span>
                            </label>
                        ))}
                    </fieldset>
                )}
                <div className="acheter-ligne">
                    <div className="acheter-prix">
                        {off > 0 && <span><s className="prix"><span className="cache">Au lieu de </span>{show(product.oldPrice! * quantity)}</s><span className="remise">-{off}&nbsp;%</span></span>}
                        <span className="montant"><Rolling value={total} /><small>{unit}</small></span>
                    </div>
                    <div className="quantite" role="group" aria-label="Quantité">
                        <button type="button" aria-label="Un de moins" disabled={quantity < 2} onClick={() => setQuantity(q => q - 1)}><Minus aria-hidden="true" /></button>
                        <output aria-live="polite">{quantity}</output>
                        <button type="button" aria-label="Un de plus" disabled={quantity >= limit} onClick={() => setQuantity(q => q + 1)}><Plus aria-hidden="true" /></button>
                    </div>
                </div>
                <div className="acheter-vendeur">
                    <SellerMark seller={product.seller} />
                    <p><span className="cache">Vendu par </span><b>{product.seller ?? 'GhostMarket'}</b>{!product.seller && <Certified />}</p>
                    {others.length > 0 && <a href="#vendeurs" className="lien">{others.length} autre{others.length > 1 && 's'} vendeur{others.length > 1 && 's'}, dès {full(least)}<ArrowDown aria-hidden="true" /></a>}
                </div>
                <div>
                    <Tabs label="Moyen de paiement" options={CHOICES} value={method} onChange={setMethod} />
                    <p className="acheter-frais">{chosen.providers}. Avec {full(fee)} de frais ({String(chosen.fee).replace('.', ',')}&nbsp;%), vous payez <b><Rolling value={total + fee} /> {unit}</b></p>
                </div>
                <div className="acheter-boutons">
                    <button type="button" className="btn" onClick={buy}>Acheter maintenant</button>
                    <button type="button" className="btn btn-calme" onClick={() => addToCart(product, quantity)}><ShoppingCart aria-hidden="true" />{count ? `Au panier (${count})` : 'Ajouter au panier'}</button>
                </div>
                <ul className="acheter-faits">
                    <li><BrandLogo name={product.platform} />S’active sur {product.platform === 'PC' ? 'votre PC' : product.platform}</li>
                    <li><MapPin aria-hidden="true" />Région : {product.region}</li>
                    <li><Mail aria-hidden="true" />Code envoyé par e-mail</li>
                </ul>
            </div>
            {extras.length > 0 && (
                <div className="avec">
                    <h2>À prendre avec</h2>
                    <ul>
                        {extras.map(p => {
                            const inside = cart.some(i => i.id === p.id);
                            return (
                                <li key={p.id}>
                                    <span><Thumb product={p} sizes="92px" /></span>
                                    <Link href={`/product/${p.slug}`}><b>{p.title}</b><span className="prix">{full(p.price)}</span></Link>
                                    <button type="button" className="ajout" data-pris={inside} aria-label={inside ? `Retirer ${p.title} du panier` : `Ajouter ${p.title} au panier`} onClick={() => (inside ? removeFromCart(p.id) : addToCart(p))}>{inside ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}</button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
            <div className="acheter-barre">
                <div>
                    {off > 0 && <span><s className="prix"><span className="cache">Au lieu de </span>{show(product.oldPrice! * quantity)}</s><span className="remise">-{off}&nbsp;%</span></span>}
                    <span className="montant">{show(total)}<small>{unit}</small></span>
                </div>
                <button type="button" className="btn btn-calme btn-icone" aria-label="Ajouter au panier" onClick={() => addToCart(product, quantity)}><ShoppingCart aria-hidden="true" /></button>
                <button type="button" className="btn" onClick={buy}>Acheter</button>
            </div>
        </>
    );
}
