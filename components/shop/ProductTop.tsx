"use client";
import { useState } from 'react';
import Link from 'next/link';
import { stars, type Product } from '@/lib/catalogue';
import type { Options } from '@/lib/options';
import BrandLogo from '@/components/ui/BrandLogo';
import Stars from '@/components/ui/Stars';
import { offersOf, type Offer } from '@/lib/vendeurs';
import BuyPanel from './BuyPanel';
import Gallery from './Gallery';
import Offers from './Offers';

/** Le haut de la fiche : l’image, le nom, l’achat et les vendeurs suivent ensemble l’option choisie. `offers` : les offres de la base, s’il y en a. */
export default function ProductTop({ product, options, extras, offers }: { product: Product; offers?: Offer[]; options: Options | null; extras: Product[] }) {
    const [id, setId] = useState(product.id);
    const chosen = options?.items.find(i => i.product.id === id)?.product ?? product;
    const list = offers ? (chosen.id === product.id ? offers : []) : offersOf(chosen);
    return (<>
        <div className="fiche-haut">
            <Gallery key={chosen.art ? product.id : chosen.id} product={chosen} />
            <div className="fiche-achat">
                <div className="fiche-titre">
                    <Link href={`/catalogue?plateforme=${encodeURIComponent(product.platform)}`} className="puce-marque"><BrandLogo name={product.platform} />{product.platform}</Link>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <h1>{product.logo ? <><span className="cache">{chosen.title}</span><img className="fiche-logo" src={product.logo} alt="" /></> : chosen.title}</h1>
                    <p className="gris">{chosen.detail}</p>
                    <Stars value={stars(product)} sold={product.sold} source={product.rating ? 'avis des joueurs Steam' : undefined} />
                </div>
                <BuyPanel product={chosen} options={options} onOption={setId} extras={extras} offers={list} />
            </div>
        </div>
        {list.length > 1 && <Offers product={chosen} offers={list} />}
    </>);
}
