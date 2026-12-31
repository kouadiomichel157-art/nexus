"use client";
import { InputHTMLAttributes, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function PasswordField({ label, hint, ...input }: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
    const [shown, setShown] = useState(false);
    return (
        <div className="voir-mdp">
            <label className="champ">{label}{hint && <small>{hint}</small>}<input {...input} type={shown ? 'text' : 'password'} required /></label>
            <button type="button" aria-pressed={shown} aria-label="Afficher le mot de passe" onClick={() => setShown(!shown)}>{shown ? <EyeOff aria-hidden="true" size={20} /> : <Eye aria-hidden="true" size={20} />}</button>
        </div>
    );
}
