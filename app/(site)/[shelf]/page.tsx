import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SHELVES, type Shelf } from '@/lib/catalogue';
import { getCatalogue } from '@/lib/store';
import CatalogView from '@/components/shop/CatalogView';

export const revalidate = 300;
export const generateStaticParams = () => Object.keys(SHELVES).map(shelf => ({ shelf }));

interface Props { params: { shelf: Shelf } }

export function generateMetadata({ params }: Props): Metadata {
    if (!Object.hasOwn(SHELVES, params.shelf)) return {};
    const { title, rest } = SHELVES[params.shelf];
    return { title: title.replace('.', ''), description: `${title} ${rest} Clés et codes livrés par e-mail, payables en Mobile Money.` };
}

export default async function ShelfPage({ params }: Props) {
    if (!Object.hasOwn(SHELVES, params.shelf)) notFound();
    const shelf = SHELVES[params.shelf];
    const products = (await getCatalogue()).filter(shelf.test);
    return (
        <>
            <section>
                <div className="cadre">
                    <h1>{shelf.title} <span>{shelf.rest}</span></h1>
                    {products.length
                        ? <CatalogView products={products} />
                        : <div className="vide"><p>Rien dans ce rayon aujourd&apos;hui.</p><Link className="btn" href="/catalogue">Voir le catalogue</Link></div>}
                </div>
            </section>
        </>
    );
}
