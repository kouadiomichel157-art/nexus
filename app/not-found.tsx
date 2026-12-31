import '@/styles/gestures.css';
import '@/styles/shop.css';
import '@/styles/pages.css';
import Page from './(site)/not-found';

/** Secours : les adresses inconnues passent par app/(site)/[...inconnue]. */
export default function NotFound() {
    return <main><Page /></main>;
}
