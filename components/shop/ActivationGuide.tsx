"use client";
import { useState } from 'react';
import { ACTIVATION, type Platform } from '@/lib/catalogue';

const LIST = (Object.keys(ACTIVATION) as Platform[]).filter(p => p !== 'PC');

export default function ActivationGuide() {
    const [platform, setPlatform] = useState<Platform>('Steam');
    return (
        <div>
            <div className="pastilles" role="group" aria-label="Plateforme">
                {LIST.map(p => <button key={p} type="button" aria-pressed={p === platform} onClick={() => setPlatform(p)}>{p}</button>)}
            </div>
            <ol className="etapes-larges" aria-live="polite" key={platform}>{ACTIVATION[platform].map(step => <li key={step}>{step}</li>)}</ol>
        </div>
    );
}
