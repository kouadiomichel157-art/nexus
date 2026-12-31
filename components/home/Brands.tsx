import Link from 'next/link';
import type { Platform, Product } from '@/lib/catalogue';
import BrandLogo from '@/components/ui/BrandLogo';

const ORDER: Platform[] = ['Steam', 'PlayStation', 'Xbox', 'Nintendo', 'EA app', 'Minecraft', 'Windows'];

export default function Brands({ products }: { products: Product[] }) {
    return (
        <nav className="cadre" aria-label="Choisir par plateforme">
            <ul className="marques">
                {ORDER.map(name => {
                    const count = products.filter(p => p.platform === name).length;
                    return count ? <li key={name}><Link href={`/catalogue?plateforme=${encodeURIComponent(name)}`}><BrandLogo name={name} /><span><b>{name}</b><small>{count} produit{count > 1 ? 's' : ''}</small></span></Link></li> : null;
                })}
            </ul>
        </nav>
    );
}
