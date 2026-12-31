import { Gamepad2, KeyRound, Smartphone } from 'lucide-react';

const STEPS = [
    [Gamepad2, 'Choisissez l’offre', "Le stock certifié de la boutique ou un autre vendeur. La fiche dit où la clé s’active."],
    [Smartphone, 'Payez avec votre téléphone', "Les frais de l’opérateur s’affichent avant de valider."],
    [KeyRound, 'Copiez la clé', 'Elle arrive par e-mail et reste dans votre compte.'],
] as const;

export default function Steps() {
    return (
        <section className="bloc cadre" aria-labelledby="titre-etapes">
            <div className="bloc-tete"><h2 id="titre-etapes">De la fiche à la clé</h2></div>
            <ol className="etapes">{STEPS.map(([Icon, title, text]) => <li key={title}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
        </section>
    );
}
