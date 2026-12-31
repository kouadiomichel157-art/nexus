import { Cloud, Gamepad2, Globe2, Languages, Users } from 'lucide-react';
import type { GameData } from '@/lib/jeux';

const PARTS = ['Système', 'Processeur', 'Mémoire', 'Carte graphique', 'Espace disque'];
const FRENCH = { voix: 'Voix et textes en français', textes: 'Textes en français', '': 'Pas de français' };

/** Ce qu’il faut savoir avant d’acheter : langue, modes de jeu, manette, âge et configuration. */
export default function GameFacts({ game, steam }: { game: GameData; steam: boolean }) {
    const has = (list?: string[]) => list?.some(Boolean);
    return (
        <div className="fiche-technique">
            <div>
                <h2>Avant d’acheter</h2>
                <ul className="atouts">
                    <li><Languages aria-hidden="true" /><span><b>{FRENCH[game.french]}</b><small>{game.languages.length} langues en tout</small></span></li>
                    <li><Users aria-hidden="true" /><span><b>{game.modes.join(', ')}</b><small>Modes de jeu</small></span></li>
                    {game.pad && <li><Gamepad2 aria-hidden="true" /><span><b>Manette</b><small>Compatibilité {game.pad}</small></span></li>}
                    {steam && game.cloud && <li><Cloud aria-hidden="true" /><span><b>Sauvegardes en ligne</b><small>Avec Steam Cloud</small></span></li>}
                    {game.pegi && <li><i className="pegi" aria-hidden="true">{game.pegi}</i><span><b>PEGI {game.pegi}</b><small>Dès {game.pegi} ans</small></span></li>}
                </ul>
                <details className="langues"><summary><Globe2 aria-hidden="true" />Voir les {game.languages.length} langues</summary><p>{game.languages.join(', ')}.</p></details>
            </div>
            {has(game.min) && (
                <div>
                    <h2>Votre PC suffit-il ?</h2>
                    <table className="config">
                        <thead><tr><td /><th scope="col">Minimum</th>{has(game.max) && <th scope="col">Conseillé</th>}</tr></thead>
                        <tbody>{PARTS.map((name, i) => (game.min![i] || game.max?.[i]) && <tr key={name}><th scope="row">{name}</th><td data-nom="Minimum">{game.min![i] || 'Non précisé'}</td>{has(game.max) && <td data-nom="Conseillé">{game.max![i] || 'Non précisé'}</td>}</tr>)}</tbody>
                    </table>
                    <p className="gris">Relevé sur Steam le 31 décembre 2026.</p>
                </div>
            )}
        </div>
    );
}
