import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ChevronRight, ThumbsDown, ThumbsUp } from 'lucide-react';
import { ACTIVATION, PRODUCTS, SHELVES, decimal, money, stars, type Product } from '@/lib/catalogue';
import { getCatalogue, getProduct } from '@/lib/store';
import BuyPanel from '@/components/shop/BuyPanel';
import ProductCard from '@/components/shop/ProductCard';
import Gallery from '@/components/shop/Gallery';
import Rail from '@/components/shop/Rail';
import Recent from '@/components/shop/Recent';
import BrandLogo from '@/components/ui/BrandLogo';
import Stars from '@/components/ui/Stars';

export const revalidate = 300;
export const generateStaticParams = () => PRODUCTS.map(({ slug }) => ({ slug }));

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const product = await getProduct(params.slug);
    if (!product) return { title: 'Produit introuvable' };
    return {
        title: product.price ? `${product.title}, ${money(product.price)} FCFA` : product.title,
        description: product.description,
        openGraph: product.cover ? { images: [product.banner ?? product.cover] } : undefined,
    };
}

/** Même rayon et même plateforme d'abord, puis le reste du rayon. */
function related(product: Product, all: Product[]) {
    const others = all.filter(p => p.section === product.section && p.id !== product.id);
    const list = [...others.filter(p => p.platform === product.platform), ...others.filter(p => p.platform !== product.platform)];
    return [...list, ...all.filter(p => p.section !== product.section && p.platform === product.platform)].slice(0, 10);
}

export default async function ProductPage({ params }: Props) {
    const found = await getProduct(params.slug);
    if (!found) notFound();
    const { offers, ...product } = found;
    const all = await getCatalogue(), others = related(product, all);
    const facts = [['Version', product.detail], ['Genre', product.genres?.join(', ')], ['Développeur', product.developer], ['Éditeur', product.publisher], ['Sortie', product.released]].filter(([, v]) => v);
    const isGame = product.section === 'jeux', { rating } = product, total = rating ? rating.up + rating.down : 0;
    return (
        <>
            <section className="fiche">
                <div className="cadre">
                    <nav className="fil" aria-label="Fil d'Ariane"><Link href="/">Accueil</Link><ChevronRight aria-hidden="true" /><Link href={`/${product.section}`}>{SHELVES[product.section].title}</Link><ChevronRight aria-hidden="true" /><span aria-current="page">{product.title}</span></nav>
                    <div className="fiche-haut">
                        <Gallery product={product} />
                        <div className="fiche-achat">
                            <div className="fiche-titre">
                                <Link href={`/catalogue?plateforme=${encodeURIComponent(product.platform)}`} className="puce-marque"><BrandLogo name={product.platform} />{product.platform}</Link>
                                <h1>{product.title}</h1>
                                <p className="gris">{product.detail}</p>
                                <Stars value={stars(product)} sold={product.sold} source={rating ? 'avis des joueurs Steam' : undefined} />
                            </div>
                            <BuyPanel product={product} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bloc cadre">
                <div className="details">
                    <div>
                        <h2>{isGame ? 'Le jeu' : 'Ce que vous recevez'}</h2>
                        <p className="texte">{product.description}</p>
                        <dl className="faits">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                    </div>
                    <div>
                        <h2>Activer sur {product.platform === 'PC' ? 'votre PC' : product.platform}</h2>
                        <ol className="guide">{ACTIVATION[product.platform].map(step => <li key={step}>{step}</li>)}</ol>
                        <Link href="/support" className="lien">Aide pour les autres plateformes<ArrowRight aria-hidden="true" /></Link>
                    </div>
                    {rating && (
                        <div className="note-steam">
                            <h2>L&apos;avis des joueurs</h2>
                            <div className="avis-note"><b className="montant">{decimal(stars(product))}</b><Stars value={stars(product)} big /></div>
                            <div className="partage" style={{ '--part': rating.up / total } as React.CSSProperties}><i /></div>
                            <p><span><ThumbsUp aria-hidden="true" />{money(rating.up)} pour</span><span><ThumbsDown aria-hidden="true" />{money(rating.down)} contre</span></p>
                            <p className="gris">Avis publiés sur Steam, relevés le 30 décembre 2026.</p>
                        </div>
                    )}
                </div>
            </section>

            {offers.length > 1 && (
                <section className="bloc cadre">
                    <div className="bloc-tete"><h2>Les vendeurs <span>Le prix affiché est le plus bas.</span></h2></div>
                    <ul className="vendeurs">{offers.map(o => <li key={o.id}><b>{o.vendor}</b><b className="prix">{money(o.price)} FCFA</b><span className="gris">Région : {o.region}</span></li>)}</ul>
                </section>
            )}

            {others.length > 0 && (
                <section className="bloc cadre">
                    <div className="bloc-tete">
                        <h2>{isGame ? "D'autres jeux" : 'Dans le même rayon'}</h2>
                        <Link href={`/${product.section}`} className="lien">Voir le rayon<ArrowRight aria-hidden="true" /></Link>
                    </div>
                    <Rail label="Produits proches">{others.map(p => <ProductCard key={p.id} product={p} />)}</Rail>
                </section>
            )}
            <Recent products={all} current={product.slug} />
        </>
    );
}
