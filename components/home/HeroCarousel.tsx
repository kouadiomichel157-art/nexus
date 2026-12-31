"use client";
import { useCurrency } from '@/context/CurrencyContext';
import { KeyboardEvent, PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { discount, stars, type Product } from '@/lib/catalogue';
import BrandLogo from '@/components/ui/BrandLogo';
import Stars from '@/components/ui/Stars';
import VBucks from '@/components/ui/VBucks';
import { optimised } from '@/components/shop/Cover';
import { canPlay } from '@/components/shop/ProductCard';
import { launch, mute, sources } from '@/lib/video';

/**
 * Un extrait sans son, par-dessus l’image fixe. Il passe une seule fois : ces extraits durent
 * 6 à 8 secondes, et les reprendre au début faisait un saut.
 * Entre l’image et la vidéo, dans les deux sens, des lames en diagonale se ferment puis s’ouvrent (`.hachures-video`, styles/home.css).
 * Tout part de deux attributs posés sur la vidéo : `data-pret` quand elle joue, `data-fin` quand elle rend la place à l’image.
 */
const BLADES = Array.from({ length: 9 }, (_, i) => i);
const leave = (v: HTMLVideoElement) => { if (v.dataset.pret) { delete v.dataset.pret; v.dataset.fin = 'true'; } };
const nearEnd = (v: HTMLVideoElement) => v.duration - v.currentTime < 0.75;

function Clip({ src, wide, play }: { src: string; wide?: boolean; play: boolean }) {
    const video = useRef<HTMLVideoElement>(null), born = useRef(0);
    useEffect(() => { born.current = performance.now(); mute(video.current!); }, []);
    useEffect(() => {
        const v = video.current!;
        if (!play) return;
        /* Le navigateur annonce « prêt » trop tôt et la vidéo se figeait en route. Elle part quand tout est là, ou quand le débit mesuré
           garantit que le reste arrivera à temps. Un iPhone ne charge rien avant la lecture : si rien n’est venu, on lance quand même.
           Et jamais plus de 4,5 s d’attente : l’affiche n’en dure que 10. */
        const asked = performance.now();
        let stop = () => { /* pas encore lancée */ };
        const go = () => {
            const total = v.duration, got = v.buffered.length ? v.buffered.end(0) : 0, rate = got / (performance.now() - born.current) * 1000;
            const safe = got >= total - 0.2 || (got >= 1.5 && (total - got) / rate < total * 0.6) || (v.networkState === 1 && v.readyState > 0);
            const waited = performance.now() - asked;
            if (!safe && waited < (got ? 4500 : 1500)) return;
            clearInterval(look);
            stop = launch(v);
        };
        const look = setInterval(go, 120);
        if (v.currentTime) v.currentTime = 0;
        go();
        return () => { clearInterval(look); stop(); leave(v); setTimeout(() => { if (!v.dataset.pret) v.pause(); }, 520); };
    }, [play]);
    return (<>
        <video ref={video} data-large={wide} muted playsInline preload="auto" tabIndex={-1} aria-hidden="true"
            onPlaying={e => { const v = e.currentTarget; if (play && !nearEnd(v)) { delete v.dataset.fin; v.dataset.pret = 'true'; } }} onTimeUpdate={e => { if (nearEnd(e.currentTarget)) leave(e.currentTarget); }}>
            {sources(src).map(s => <source key={s.type} {...s} />)}
        </video>
        <span className="hachures-video" aria-hidden="true">{BLADES.map(i => <i key={i} style={{ animationDelay: `${i * 20}ms` }} />)}</span>
    </>);
}

const at = (pos: number, dx = 0) => `translate3d(calc(var(--pas) * ${-pos} + ${dx}px), 0, 0)`;

/**
 * Le carrousel d’accueil. Un seul élément bouge, la piste, par une transition que la carte graphique calcule seule.
 * Il avance seul toutes les 10 secondes quand les trois quarts de l’affiche sont à l’écran, même si la souris est posée dessus.
 * Il ne retient le changement que pendant un glissement, un geste vers les boutons de l’affiche, ou quand le clavier y est.
 * La vidéo officielle du jeu se lance seule sur l’affiche en cours.
 * `pos` grandit sans fin : chaque affiche se replace d’elle-même du côté où la piste va, hors de la vue.
 */
export default function HeroCarousel({ games }: { games: Product[] }) {
    const { show: price, unit } = useCurrency();
    const router = useRouter(), { ensureInCart } = useCart();
    const n = games.length;
    const scene = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null), thumbs = useRef<HTMLDivElement>(null);
    const wait = useRef<ReturnType<typeof setTimeout>>(), aim = useRef(0);
    const drag = useRef({ on: false, moved: false, x: 0, dx: 0, v: 0, t: 0 });
    const [pos, setPos] = useState(0);
    const [auto, setAuto] = useState(false);
    const [visible, setVisible] = useState(false);
    const [clip, setClip] = useState(-1);
    /** La vidéo suivante se charge d’avance, bien après le changement d’affiche pour ne pas le ralentir. Pas sur un téléphone en connexion lente ni en économie de données : elles coûtent cher. */
    const [ahead, setAhead] = useState(-1);
    const active = ((pos % n) + n) % n;
    /** L’affiche en cours et la précédente : la vidéo de celle qui s’en va reste le temps de s’effacer. */
    const recent = useRef<number[]>([]);
    if (recent.current[0] !== active) recent.current = [active, ...recent.current.slice(0, 1)];
    /** Vrai une fois la page posée : les vidéos ne disputent pas le réseau à la première image. */
    const [ready, setReady] = useState(false);

    const place = useCallback((p: number) => {
        if (track.current) { track.current.style.transition = ''; track.current.style.transform = at(p); }
        setPos(p);
    }, []);
    const step = (way: number) => place(pos + way);
    /** Les 10 secondes sont passées. Si la personne vise un bouton, on attend qu’elle ait fini, sans jamais rester bloqué. */
    const turn = () => {
        const card = scene.current?.querySelector('.affiche[data-active=true]');
        if (drag.current.on || performance.now() - aim.current < 2000 || card?.querySelector(':focus-visible')) wait.current = setTimeout(turn, 300);
        else step(1);
    };
    useEffect(() => () => clearTimeout(wait.current), [pos]);
    /** Le chemin le plus court vers une affiche. */
    const show = (i: number) => { const d = (((i - active) % n) + n) % n; place(pos + (d > n / 2 ? d - n : d)); };

    useEffect(() => {
        setAuto(!matchMedia('(prefers-reduced-motion: reduce)').matches);
        /* Les trois quarts de l’affiche. Téléphone couché, elle ne tient pas sous le menu : un tiers de l’écran suffit. */
        const io = new IntersectionObserver(([e]) => setVisible(e.intersectionRatio >= 0.75 || (e.boundingClientRect.height > innerHeight * 0.75 && e.intersectionRect.height >= innerHeight / 3)), { threshold: [0.2, 0.3, 0.4, 0.5, 0.6, 0.75] });
        io.observe(scene.current!);
        return () => io.disconnect();
    }, []);
    /** La vidéo de l’affiche part seule dès que la piste s’est posée, et s’arrête quand l’affiche s’en va ou quitte l’écran. */
    useEffect(() => {
        setClip(-1);
        if (!visible || !canPlay()) return;
        const start = setTimeout(() => { setReady(true); setClip(active); }, 620);
        const link = (navigator as any).connection;
        const load = !link?.saveData && (matchMedia('(hover: hover)').matches || link?.effectiveType === '4g') ? setTimeout(() => setAhead((active + 1) % n), 5500) : undefined;
        return () => { clearTimeout(start); clearTimeout(load); };
    }, [active, visible, n]);
    useEffect(() => {
        const row = thumbs.current, el = row?.children[active] as HTMLElement | undefined;
        if (!row || !el) return;
        const id = requestAnimationFrame(() => { if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.clientWidth) / 2, behavior: 'smooth' }); });
        return () => cancelAnimationFrame(id);
    }, [active]);

    const down = (e: PointerEvent) => { if (!e.button && !drag.current.on) drag.current = { on: true, moved: false, x: e.clientX, dx: 0, v: 0, t: e.timeStamp }; };
    const move = (e: PointerEvent) => {
        const d = drag.current;
        if (e.pointerType === 'mouse' && (e.target as Element).closest('.affiche-boutons')) aim.current = performance.now();
        if (!d.on) return;
        /* Le bouton de la souris a été lâché hors de la fenêtre : la piste revient en place au lieu de rester collée. */
        if (e.pointerType === 'mouse' && !e.buttons) { d.on = d.moved = false; place(pos); return; }
        const dx = e.clientX - d.x;
        if (!d.moved) {
            if (Math.abs(dx) < 8) return;
            d.moved = true;
            scene.current!.setPointerCapture(e.pointerId);
            track.current!.style.transition = 'none';
        }
        d.v = 0.6 * d.v + 0.4 * ((dx - d.dx) / Math.max(1, e.timeStamp - d.t));
        d.dx = dx;
        d.t = e.timeStamp;
        track.current!.style.transform = at(pos, dx);
    };
    const up = (e: PointerEvent) => {
        const d = drag.current;
        if (!d.on) return;
        d.on = false;
        if (!d.moved) {
            const r = scene.current!.querySelector('.affiche[data-active=true]')!.getBoundingClientRect();
            if (e.type === 'pointerup' && (e.clientX < r.left || e.clientX > r.right) && !(e.target as Element).closest('button')) step(e.clientX < r.left ? -1 : 1);
            return;
        }
        const width = scene.current!.querySelector<HTMLElement>('.affiche')!.offsetWidth, speed = e.timeStamp - d.t < 80 ? d.v : 0;
        const way = Math.abs(speed) > 0.35 ? -Math.sign(speed) : Math.abs(d.dx) > width * 0.22 ? -Math.sign(d.dx) : 0;
        track.current!.getBoundingClientRect();
        place(pos + way);
        setTimeout(() => { d.moved = false; }, 0);
    };
    const onKey = (e: KeyboardEvent) => {
        const way = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (way) { e.preventDefault(); step(way); }
    };
    return (
        <section className="carrousel" role="region" aria-roledescription="carrousel" aria-label="À la une" onKeyDown={onKey}>
            <div ref={scene} className="scene" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDragStart={e => e.preventDefault()}
                onClickCapture={e => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); } }}>
                <div ref={track} className="piste" style={{ transform: at(pos) }}>
                    {games.map((g, i) => {
                        const v = i + n * Math.round((pos - i) / n), on = v === pos, off = discount(g);
                        return (
                            <div key={g.id} className="affiche" data-active={on} role="group" aria-roledescription="affiche" aria-label={`${i + 1} sur ${n}`} aria-hidden={!on} style={{ transform: `translateX(calc(var(--pas) * ${v}))` }} {...(on ? {} : { inert: '' } as object)}>
                                <Image src={g.art!} alt="" fill priority={i === 0} loading={i === 0 ? undefined : i === 1 || i === n - 1 ? 'eager' : 'lazy'} sizes="(max-width: 800px) 100vw, 75vw" unoptimized={!optimised(g.art!)} style={{ objectPosition: g.focus }} draggable={false} />
                                {g.clip && ready && (recent.current.includes(i) || ahead === i) && <Clip src={g.clip} wide={g.clipWide} play={on && clip === i} />}
                                <div className="affiche-corps">
                                    <h2 className="cache">{g.title}</h2>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    {g.section === 'fortnite' && <img className="affiche-fortnite" src="/fortnite/logo.svg" alt="" width={174} height={49} draggable={false} />}
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    {g.logo ? <img className="affiche-logo" src={g.logo} alt="" draggable={false} loading={i < 2 ? 'eager' : 'lazy'} /> : <span className="affiche-titre" aria-hidden="true">{g.title}</span>}
                                    {g.vbucks && <VBucks product={g} />}
                                    <p className="affiche-faits"><span><BrandLogo name={g.platform} />{g.platform}{g.section === 'fortnite' && `, ${g.region}`}</span><Stars value={stars(g)} sold={g.sold} source={g.rating ? 'avis des joueurs Steam' : undefined} /></p>
                                    <p className="affiche-texte">{g.description}</p>
                                    <p className="affiche-prix"><b className="montant">{price(g.price)}<small>{unit}</small></b>{off > 0 && <><s className="prix"><span className="cache">Au lieu de </span>{price(g.oldPrice!)}</s><span className="remise">-{off}&nbsp;%</span></>}</p>
                                    <div className="affiche-boutons">
                                        <button type="button" className="btn" onClick={() => { ensureInCart(g); router.push('/checkout'); }}>Acheter</button>
                                        <Link href={`/product/${g.slug}`} className="btn btn-calme">Voir la fiche</Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <button type="button" className="fleche" aria-label="Affiche précédente" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /></button>
                <button type="button" className="fleche" aria-label="Affiche suivante" onClick={() => step(1)}><ChevronRight aria-hidden="true" /></button>
            </div>
            <div className="commandes cadre">
                <div className="vignettes" ref={thumbs}>
                    {games.map((g, i) => (
                        <button key={g.id} type="button" aria-label={`Montrer ${g.title}`} aria-current={i === active} onClick={() => show(i)}>
                            <span><Image src={g.banner ?? g.art!} alt="" fill sizes="140px" unoptimized={!optimised(g.banner ?? g.art!)} /></span>
                            <i data-plein={i === active && !auto}>{i === active && auto && <u key={pos} data-marche={visible} onAnimationEnd={turn} />}</i>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
