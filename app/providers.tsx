import { CurrencyProvider } from '@/context/CurrencyContext';
import { ReactNode } from 'react';
import { CartProvider } from '@/context/CartContext';
import { FavoritesProvider } from '@/context/FavoritesContext';

export default function Providers({ children }: { children: ReactNode }) {
    return (
        <CurrencyProvider>
            <CartProvider>
                <FavoritesProvider>{children}</FavoritesProvider>
            </CartProvider>
        </CurrencyProvider>
    );
}
