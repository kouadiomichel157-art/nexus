import Link from 'next/link';

export default function NotFound() {
    return (
        <section><div className="cadre">
            <h1>Cette page n&apos;existe pas <span>Le catalogue, si.</span></h1>
            <div className="flex flex-wrap gap-2"><Link href="/catalogue" className="btn">Voir le catalogue</Link><Link href="/support" className="btn btn-calme">Demander de l&apos;aide</Link></div>
        </div></section>
    );
}
