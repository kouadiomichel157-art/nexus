"use client";
import { useCurrency } from '@/context/CurrencyContext';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { money } from '@/lib/catalogue';
import { METHODS, feeOf, promoDiscount, promoExists, readMethod, saveMethod, saveOrder, type MethodId } from '@/lib/payment';
import Rolling from '@/components/ui/Rolling';
import PayMark from '@/components/ui/PayMark';
import SoldBy from './SoldBy';
import SlideButton from '@/components/ui/SlideButton';

const percent = (n: number) => `${String(n).replace('.', ',')}\u00A0%`;

export default function CheckoutView() {
    const { code: devise, show, full, unit, rate } = useCurrency();
    const router = useRouter();
    const { cart, totalPrice, clearCart, ready } = useCart();
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [method, setMethod] = useState<MethodId>('momo');
    const [invoice, setInvoice] = useState(false);
    const [code, setCode] = useState('');
    const [promo, setPromo] = useState('');
    const [promoError, setPromoError] = useState('');
    const [paying, setPaying] = useState(false);
    const emailField = useRef<HTMLInputElement>(null);
    useEffect(() => setMethod(readMethod()), []);

    const discount = promoDiscount(promo, totalPrice), base = totalPrice - discount, fee = feeOf(base, method), total = base + fee;
    const chosen = METHODS.find(m => m.id === method)!;

    const applyPromo = () => {
        const value = code.trim().toUpperCase();
        if (promoExists(value)) { setPromo(value); setPromoError(''); } else setPromoError('Ce code n’existe pas. Vérifiez les lettres et les chiffres.');
    };
    /** Sans adresse valable, la clé ne pourrait pas arriver : on ne laisse pas passer. */
    const check = () => {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
        setEmailError(ok ? '' : email.trim() ? 'Cette adresse est incomplète. Exemple : awa@mail.ci' : 'Indiquez votre e-mail : la clé y est envoyée.');
        if (!ok) emailField.current?.focus();
        return ok;
    };
    /** PAIEMENT SIMULÉ. Brancher ici CinetPay, Stripe ou autre, puis créer la commande côté serveur. */
    const pay = async () => {
        setPaying(true);
        await new Promise(resolve => setTimeout(resolve, 1600));
        saveOrder({
            id: `GM-${Math.floor(10000 + Math.random() * 90000)}`, email: email.trim(), total, method: chosen.by,
            items: cart.map(({ id, title, detail, platform, quantity, seller }) => ({ id, title, detail, platform, quantity, seller })),
        });
        router.push('/checkout/success');
        setTimeout(clearCart, 600);
    };

    if (ready && !cart.length && !paying) return (
        <section><div className="cadre">
            <h1>Rien à payer <span>Votre panier est vide.</span></h1>
            <Link href="/jeux" className="btn">Voir les jeux</Link>
        </div></section>
    );
    return (
        <section><div className="cadre">
            <h1>Paiement <span>La clé part à votre adresse e-mail.</span></h1>
            {ready && (
                <div className="achat">
                    <div className="formulaire">
                        <section aria-labelledby="t-mail">
                            <h2 id="t-mail">Où envoyer la clé&nbsp;?</h2>
                            <label className="champ">Adresse e-mail
                                <input ref={emailField} type="email" inputMode="email" autoComplete="email" placeholder="awa@mail.ci" value={email} aria-invalid={!!emailError} aria-describedby="aide-mail" onChange={e => { setEmail(e.target.value); setEmailError(''); }} />
                                <small id="aide-mail" className={emailError ? 'erreur' : undefined} role={emailError ? 'alert' : undefined}>{emailError || 'Aucun compte à créer.'}</small>
                            </label>
                        </section>
                        <section aria-labelledby="t-moyen">
                            <h2 id="t-moyen">Comment payez-vous&nbsp;?</h2>
                            <div className="moyens" role="radiogroup" aria-labelledby="t-moyen">
                                {METHODS.map(m => (
                                    <label key={m.id}>
                                        <input type="radio" name="moyen" value={m.id} checked={method === m.id} onChange={() => { setMethod(m.id); saveMethod(m.id); }} />
                                        <b>{m.name}</b><span className="moyens-logos">{m.marks.map(x => <PayMark key={x} name={x} />)}</span><span>{m.providers}</span><span>Frais de {percent(m.fee)}, soit {full(feeOf(base, m.id))}</span>
                                    </label>
                                ))}
                            </div>
                        </section>
                        <section aria-labelledby="t-recu">
                            <h2 id="t-recu">Reçu et code promo</h2>
                            <label className="bascule"><input type="checkbox" checked={invoice} onChange={e => setInvoice(e.target.checked)} /><i aria-hidden="true" />Je veux un reçu à mon nom</label>
                            {invoice && (
                                <div className="grid gap-4 page-entre">
                                    <div className="champ-double"><label className="champ">Prénom<input autoComplete="given-name" name="prenom" /></label><label className="champ">Nom<input autoComplete="family-name" name="nom" /></label></div>
                                    <div className="champ-double"><label className="champ">Adresse<input autoComplete="street-address" name="adresse" /></label><label className="champ">Ville<input autoComplete="address-level2" name="ville" placeholder="Abidjan" /></label></div>
                                </div>
                            )}
                            {promo
                                ? <p className="avis"><span className="flex-1">Code {promo} appliqué : {full(discount)} de moins.</span><button type="button" className="lien" onClick={() => { setPromo(''); setCode(''); }}>Enlever</button></p>
                                : <form className="code-promo" onSubmit={e => { e.preventDefault(); applyPromo(); }}>
                                    <label className="champ">Code promo<input value={code} autoComplete="off" autoCapitalize="characters" aria-invalid={!!promoError} aria-describedby="aide-promo" onChange={e => { setCode(e.target.value); setPromoError(''); }} /></label>
                                    <button type="submit" className="btn btn-calme" disabled={!code.trim()}>Appliquer</button>
                                    <p id="aide-promo" className="erreur" role="alert">{promoError}</p>
                                </form>}
                        </section>
                    </div>
                    <aside className="resume" aria-label="Récapitulatif">
                        <h2>À payer</h2>
                        <dl className="faits">
                            {cart.map(i => <div key={i.id}><dt>{i.quantity > 1 && `${i.quantity} × `}{i.title}<SoldBy seller={i.seller} /></dt><dd className="prix">{show(i.price * i.quantity)}</dd></div>)}
                            {discount > 0 && <div><dt>Code {promo}</dt><dd className="prix">−{show(discount)}</dd></div>}
                            <div><dt>Frais {chosen.name}, {percent(chosen.fee)}</dt><dd className="prix">{show(fee)}</dd></div>
                        </dl>
                        <div className="total"><span>Total</span><span className="montant"><Rolling value={total} /><small>{unit}</small></span></div>
                        {devise !== 'XOF' && <p className="petit">Soit {money(total)} FCFA, au taux de 1 {unit} pour {rate} FCFA.</p>}
                        <SlideButton label="Glisser pour payer" doneLabel="Paiement en cours" check={check} onDone={pay} />
                        <p className="petit">Paiement simulé : rien n’est débité. En payant, vous acceptez les <Link href="/terms" className="underline underline-offset-4">conditions</Link>. Une clé vue n’est plus <Link href="/remboursements" className="underline underline-offset-4">remboursable</Link>.</p>
                    </aside>
                </div>
            )}
        </div></section>
    );
}
