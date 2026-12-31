"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product } from '@/lib/catalogue';
import { findById } from '@/lib/options';

export interface CartItem extends Product {
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product, count?: number) => void;
    /** Pour « Acheter maintenant » : met le produit au panier, sans rien ajouter s’il y est déjà en quantité suffisante. */
    ensureInCart: (product: Product, count?: number) => void;
    decreaseQuantity: (productId: string) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    totalPrice: number;
    totalItems: number;
    /** Le dernier produit ajouté, pour le confirmer à l’écran. `n` change à chaque ajout. */
    lastAdded: { product: Product; n: number } | null;
    /** Faux tant que le panier enregistré n’a pas été relu. */
    ready: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

/** Le plus qu’on puisse prendre : le stock du vendeur, 99 si on ne le connaît pas. */
export const most = (p: Product) => Math.min(99, p.stock ?? 99);

/** Un panier gardé d’une visite passée reprend le prix du jour. Une ligne illisible est ignorée. */
function restore(saved: unknown): CartItem[] {
    if (!Array.isArray(saved)) return [];
    return saved.flatMap((item): CartItem[] => {
        const quantity = Math.min(99, Math.max(1, Math.floor(Number(item?.quantity)) || 1));
        const known = findById(item?.id);
        if (known) return [{ ...known, quantity: Math.min(quantity, most(known)) }];
        // Le produit existe toujours, mais ce vendeur ne le propose plus.
        if (findById(String(item?.id).split('@')[0])) return [];
        return typeof item?.id === 'string' && typeof item.title === 'string' && typeof item.slug === 'string' && item.price > 0 && item.section ? [{ ...item, quantity }] : [];
    });
}

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [ready, setReady] = useState(false);
    const [lastAdded, setLastAdded] = useState<{ product: Product; n: number } | null>(null);

    useEffect(() => {
        try {
            setCart(restore(JSON.parse(localStorage.getItem('nexus_cart') ?? '[]')));
        } catch { /* panier illisible : on repart de zéro */ }
        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready) return;
        try { localStorage.setItem('nexus_cart', JSON.stringify(cart)); } catch { /* stockage refusé */ }
    }, [cart, ready]);

    const addToCart = (product: Product, count = 1) => {
        setCart(current => current.some(i => i.id === product.id)
            ? current.map(i => (i.id === product.id ? { ...i, quantity: Math.min(most(product), i.quantity + count) } : i))
            : [...current, { ...product, quantity: Math.min(most(product), count) }]);
        setLastAdded(last => ({ product, n: (last?.n ?? 0) + 1 }));
    };
    const ensureInCart = (product: Product, count = 1) => setCart(current => (current.some(i => i.id === product.id)
        ? current.map(i => (i.id === product.id ? { ...i, quantity: Math.min(most(product), Math.max(i.quantity, count)) } : i))
        : [...current, { ...product, quantity: Math.min(most(product), count) }]));
    const removeFromCart = (productId: string) => setCart(current => current.filter(i => i.id !== productId));
    const decreaseQuantity = (productId: string) => setCart(current => current.map(i => (i.id === productId && i.quantity > 1 ? { ...i, quantity: i.quantity - 1 } : i)));
    const clearCart = () => setCart([]);

    const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, ensureInCart, decreaseQuantity, removeFromCart, clearCart, totalPrice, totalItems, lastAdded, ready }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
