import PayMark from './PayMark';

const PAY = ['Wave', 'Orange Money', 'MTN MoMo', 'Visa', 'Mastercard', 'Bitcoin', 'Ethereum', 'USDT', 'Binance Pay'];
/** Ces logos s’écrivent déjà en toutes lettres : le nom reste pour les lecteurs d’écran. */
const SILENT = ['Visa', 'Mastercard'];

/** Moyens de paiement acceptés. */
export default function PayLogos({ only }: { only?: number }) {
    return <ul className="payer" aria-label="Moyens de paiement">{PAY.slice(0, only).map(name => <li key={name}><PayMark name={name} /><span className={SILENT.includes(name) ? 'cache' : undefined}>{name}</span></li>)}</ul>;
}
