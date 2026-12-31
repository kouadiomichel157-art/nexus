import { ReactNode } from 'react';

export default function TextPage({ title, rest, parts }: { title: string; rest: string; parts: [string, ReactNode][] }) {
    return (
        <>
            <section><div className="cadre">
                <h1>{title.replace(/\.$/, '')} <span>{rest}</span></h1>
                <div className="ecrit">{parts.map(([h, body]) => <div key={h}><h2>{h}</h2><p>{body}</p></div>)}</div>
            </div></section>
        </>
    );
}
