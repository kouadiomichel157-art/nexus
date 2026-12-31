import type { CSSProperties } from 'react';
import { LOGO_PATHS } from '@/lib/logos';

/** La vraie couleur de chaque marque. Elle ne sort qu’au survol, au toucher ou quand la marque est choisie. */
const TRUE: Record<string, string> = { Steam: '#1A9FFF', PlayStation: '#0070D1', Xbox: '#107C10', Nintendo: '#E60012', 'EA app': '#FF4747', Windows: '#0078D4' };
const own = (color?: string) => ({ '--vraie': color ?? 'currentColor' }) as CSSProperties;

/** Le logo d’une marque, à la couleur du texte. Sans tracé connu : la grille d’un bloc ou un écran, dessinés ici. */
export default function BrandLogo({ name }: { name: string }) {
    const path = LOGO_PATHS[name];
    if (path) return <svg className="marque-logo" style={own(TRUE[name])} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} /></svg>;
    if (name === 'Minecraft') return <svg className="marque-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path style={own('#7CBD4B')} d="M12 1.500 21.500 6.700 12 11.900 2.500 6.700Z" /><path style={own('#B07C55')} opacity=".72" d="M2 8.300l9.200 5.100v9.300L2 17.500Z" /><path style={own('#A06C47')} opacity=".6" d="M22 8.300l-9.200 5.100v9.300l9.200-5.200Z" /></svg>;
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 5h18v11H3zM8 20.500h8M12 16v4" /></svg>;
}
