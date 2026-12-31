"use client";
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export default function CopyButton({ value }: { value: string }) {
    const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
    const copy = async () => {
        try { await navigator.clipboard.writeText(value); setState('done'); } catch { setState('failed'); }
        setTimeout(() => setState('idle'), 2200);
    };
    return (
        <button type="button" className="btn btn-calme" onClick={copy}>
            {state === 'done' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            <span aria-live="polite">{{ idle: 'Copier la clé', done: 'Clé copiée', failed: 'Copie refusée' }[state]}</span>
        </button>
    );
}
