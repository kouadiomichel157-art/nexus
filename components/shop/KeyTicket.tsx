"use client";
import { ReactNode, useState } from 'react';
import type { Product } from '@/lib/catalogue';
import HoldButton from '@/components/ui/HoldButton';
import CopyButton from '@/components/ui/CopyButton';
import { Thumb } from './Cover';

interface Props { product: Product; code: string; note: ReactNode; lines: [string, string][] }

/** Le ticket reçu : la clé reste cachée tant qu’on n’a pas maintenu le bouton. */
export default function KeyTicket({ product, code, note, lines }: Props) {
    const [shown, setShown] = useState(false);
    return (
        <div className="recu">
            <div className="recu-haut">
                <div className="recu-jeu">
                    <span><Thumb product={product} sizes="64px" /></span>
                    <span><b>{product.title}</b><span className="gris">{product.detail}</span></span>
                </div>
                <dl className="faits">{lines.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
            <div className="recu-bas">
                <p className="code" data-cachee={!shown} aria-live="polite">{shown ? code : <><span aria-hidden="true">•••• •••• ••••</span><span className="cache">Clé cachée</span></>}</p>
                {shown ? <CopyButton value={code} /> : <HoldButton label="Maintenir pour voir la clé" onDone={() => setShown(true)} />}
                <p className="text-[15px] leading-snug gris">{note}</p>
                <div className="code-barres" aria-hidden="true" />
            </div>
        </div>
    );
}
