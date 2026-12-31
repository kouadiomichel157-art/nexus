"use client";
import { useCurrency } from '@/context/CurrencyContext';

/** Un prix et son unité, pour les pages rendues par le serveur. */
export default function Price({ value }: { value: number }) {
    return <>{useCurrency().full(value)}</>;
}
