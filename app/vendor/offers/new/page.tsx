import OfferForm from '@/components/admin/OfferForm';

export default function NewVendorOfferPage() {
    return <><h1>Nouvelle offre <span>Un produit, un prix.</span></h1><OfferForm back="/vendor" /></>;
}
