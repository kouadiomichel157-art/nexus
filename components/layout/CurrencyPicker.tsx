"use client";
import Menu from '@/components/ui/Menu';
import { useCurrency } from '@/context/CurrencyContext';
import { DEVISES, type Devise } from '@/lib/devises';

const CHOICES = (Object.keys(DEVISES) as Devise[]).map(id => ({ id, name: DEVISES[id].name, note: { XOF: 'Franc CFA', USD: 'Dollar', EUR: 'Euro' }[id] }));

export default function CurrencyPicker() {
    const { code, setCode } = useCurrency();
    return <Menu className="devise" label="Devise des prix" value={code} options={CHOICES} onChange={setCode} align="fin" />;
}
