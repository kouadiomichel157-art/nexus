import { notFound } from 'next/navigation';

/** Toute adresse inconnue passe ici : la page 404 garde ainsi l’en-tête, le pied et les styles du site. */
export default function Inconnue() { notFound(); }
