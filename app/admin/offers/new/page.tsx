import OfferForm from '@/components/admin/OfferForm';

export default function NewOfferPage() {
    return <><h1>Nouvelle offre <span>Un produit, un prix.</span></h1><OfferForm back="/admin/products" official /></>;
}
