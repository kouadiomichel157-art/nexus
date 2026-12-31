"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Thumb } from '@/components/shop/Cover';

/** « Ajouté au panier », avec le chemin vers le panier. S’efface seul. */
export default function AddedToast() {
    const { lastAdded } = useCart();
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    useEffect(() => {
        if (!lastAdded || /^\/(cart|checkout)/.test(pathname)) return setOpen(false);
        setOpen(true);
        const t = setTimeout(() => setOpen(false), 4500);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lastAdded]);
    useEffect(() => setOpen(false), [pathname]);
    return (
        <div role="status">
            {open && lastAdded && (
                <div className="ajoute" key={lastAdded.n}>
                    <span><Thumb product={lastAdded.product} sizes="84px" /></span>
                    <p><b>{lastAdded.product.title}</b><span><Check aria-hidden="true" />Au panier</span></p>
                    <Link href="/cart" className="btn">Voir</Link>
                </div>
            )}
        </div>
    );
}
