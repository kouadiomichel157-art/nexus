"use client";
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import type { Product } from '@/lib/catalogue';
import Heart from '@/components/ui/Heart';
import { Voucher, optimised } from './Cover';
import { canPlay } from './ProductCard';
import { launch, sources } from '@/lib/video';

/** L’extrait vidéo d’abord, puis les captures officielles. */
export default function Gallery({ product }: { product: Product }) {
    const pictures = [product.art ?? product.cover, ...(product.shots ?? [])].filter((s): s is string => !!s);
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(false);
    const video = useRef<HTMLVideoElement>(null);
    useEffect(() => { if (product.clip && canPlay()) setPlaying(true); }, [product.clip]);
    const onClip = index === 0 && !!product.clip;
    useEffect(() => { if (onClip && playing && video.current) return launch(video.current); }, [onClip, playing]);
    if (!pictures.length) return <div className="galerie"><div className="galerie-grande galerie-bon"><Voucher product={product} sizes="(max-width: 1000px) 100vw, 880px" /><Heart id={product.id} title={product.title} /></div></div>;
    return (
        <div className="galerie">
            <div className="galerie-grande">
                {pictures.map((src, i) => <Image key={src} src={src} alt={i ? `Capture ${i} de ${product.title}` : `Illustration de ${product.title}`} fill priority={i === 0} loading={i ? 'lazy' : undefined} unoptimized={!optimised(src)} sizes="(max-width: 1000px) 100vw, 880px" data-vue={i === index} aria-hidden={i !== index} style={i ? undefined : { objectPosition: product.focus }} />)}
                {onClip && playing && <video ref={video} data-large={product.clipWide} muted loop playsInline onPlaying={e => { e.currentTarget.dataset.pret = 'true'; }}>{sources(product.clip!).map(s => <source key={s.type} {...s} />)}</video>}
                {onClip && <button type="button" className="fleche" aria-label={playing ? "Arrêter l’extrait" : "Lire l’extrait"} onClick={() => setPlaying(p => !p)}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</button>}
                <Heart id={product.id} title={product.title} />
            </div>
            {pictures.length > 1 && <div className="galerie-vignettes">{pictures.map((src, i) => <button key={src} type="button" aria-label={i ? `Capture ${i}` : product.clip ? 'Extrait vidéo' : 'Illustration'} aria-current={i === index} onClick={() => setIndex(i)}><Image src={src} alt="" fill sizes="150px" unoptimized={!optimised(src)} />{i === 0 && product.clip && <Play aria-hidden="true" />}</button>)}</div>}
        </div>
    );
}
