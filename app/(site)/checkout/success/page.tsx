import type { Metadata } from 'next';
import OrderDelivered from '@/components/shop/OrderDelivered';

export const metadata: Metadata = { title: 'Commande payée', robots: { index: false } };

export default function SuccessPage() {
    return <><OrderDelivered /></>;
}
