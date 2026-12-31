"use client";
import { useCurrency } from '@/context/CurrencyContext';
import { CSSProperties, PointerEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { BadgeCheck, Check, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { discount, stars, type Product } from '@/lib/catalogue';
import { flashStock } from '@/lib/demo';
import BrandLogo from '@/components/ui/BrandLogo';
import Heart from '@/components/ui/Heart';
import Stars from '@/components/ui/Stars';
import VBucks from '@/components/ui/VBucks';
import Banner from './Cover';

/**
 * Faux quand la personne réduit les animations ou a une connexion très lente.
 * L’économiseur de données ne coupe pas l’extrait à l’écran (1 à 2 Mo) : beaucoup de téléphones l’ont toujours actif. Il coupe le préchargement.
 * « 3g » ne compte pas : le navigateur l’annonce dès 270 ms de délai, même sur une bonne connexion loin des serveurs.
 */
export const canPlay = () => {
    const link = (navigator as any).connection;
    return !matchMedia('(prefers-reduced-motion: reduce)').matches && !/2g/.test(link?.effectiveType ?? '');
};

/** `flash` : montre ce qui reste du lot. `square` : la jaquette carrée du pack au lieu de la bannière. */
export default function ProductCard({ product, priority, flash, square }: { product: Product; priority?: boolean; flash?: boolean; square?: boolean }) {
    const { show, unit } = useCurrency();
    const { addToCart } = useCart();
    const wait = useRef<ReturnType<typeof setTimeout>>();
    const [added, setAdded] = useState(0);
    const [playing, setPlaying] = useState(false);
    useEffect(() => {
        if (!added) return;
        const t = setTimeout(() => setAdded(0), 1500);
        return () => clearTimeout(t);
    }, [added]);
    useEffect(() => () => clearTimeout(wait.current), []);

    /** L’extrait du jeu part si la souris s’attarde. */
    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse' && product.clip && canPlay()) wait.current = setTimeout(() => setPlaying(true), 600); };
    const leave = () => { clearTimeout(wait.current); setPlaying(false); };
    const off = discount(product), stock = flash ? flashStock(product.slug) : null;
    return (
        <li className="carte" onPointerEnter={enter} onPointerLeave={leave}>
            <article>
                <div className="carte-image" data-carree={square}>
                    <Banner product={square ? { ...product, banner: product.cover } : product} priority={priority} sizes="(max-width: 620px) 48vw, (max-width: 1000px) 32vw, 300px" />
                    {playing && <video src={product.clip} data-large={product.clipWide} muted loop playsInline autoPlay onPlaying={e => { e.currentTarget.dataset.pret = 'true'; }} />}
                    <VBucks product={product} />
                </div>
                <div className="carte-texte">
                    <h3><Link href={`/product/${product.slug}`}>{product.title}</Link></h3>
                    <p><BrandLogo name={product.platform} /><span>{product.platform}, {product.region.replace('Compte ', '')}</span></p>
                    <Stars value={stars(product)} sold={product.sold} source={product.rating ? 'avis des joueurs Steam' : undefined} />
                    {stock && <span className="carte-stock" style={{ '--part': stock.gone / stock.total } as CSSProperties}><i /><span>Plus que {stock.total - stock.gone} sur {stock.total}</span></span>}
                    <div className="carte-bas">
                        <span className="carte-prix">{off > 0 && <span><s className="prix"><span className="cache">Au lieu de </span>{show(product.oldPrice!)}</s><span className="remise">-{off}&nbsp;%</span></span>}<b className="prix">{show(product.price)} <small>{unit}</small></b>{(product.sellers ?? 0) > 1 && <span className="carte-vendeurs">{!product.seller && <><BadgeCheck aria-hidden="true" /><span className="cache">Stock certifié, </span></>}{product.sellers} vendeurs</span>}</span>
                        <button type="button" className="ajout" data-pris={added > 0} aria-label={`Ajouter ${product.title} au panier`} onClick={() => { addToCart(product); setAdded(n => n + 1); }}>
                            {added ? <Check aria-hidden="true" /> : <ShoppingCart aria-hidden="true" />}
                        </button>
                    </div>
                </div>
                <Heart id={product.id} title={product.title} />
            </article>
        </li>
    );
}
