"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { DEVISES, budgetsOf, convert, isDevise, type Devise } from '@/lib/devises';

const KEY = 'ghostmarket_devise';
const CurrencyContext = createContext<{ code: Devise; setCode: (code: Devise) => void }>({ code: 'XOF', setCode: () => { } });

/** La devise d’affichage reste sur l’appareil. */
export function CurrencyProvider({ children }: { children: ReactNode }) {
    const [code, set] = useState<Devise>('XOF');
    useEffect(() => {
        const read = () => { try { const saved = localStorage.getItem(KEY); if (isDevise(saved)) set(saved); } catch { /* stockage refusé */ } };
        read();
        addEventListener('storage', read);
        return () => removeEventListener('storage', read);
    }, []);
    const setCode = (next: Devise) => { set(next); try { localStorage.setItem(KEY, next); } catch { /* stockage refusé */ } };
    return <CurrencyContext.Provider value={{ code, setCode }}>{children}</CurrencyContext.Provider>;
}

/** `show` écrit le nombre seul, `full` ajoute l’unité. Les deux reçoivent des francs CFA. */
export function useCurrency() {
    const { code, setCode } = useContext(CurrencyContext), { unit, rate } = DEVISES[code];
    return { code, setCode, unit, rate, show: (n: number) => convert(n, code), full: (n: number) => `${convert(n, code)}\u00A0${unit}`, budgets: budgetsOf(code) };
}
