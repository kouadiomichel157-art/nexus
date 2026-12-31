import BrandLogo from './BrandLogo';

const PAY: [string, string?][] = [['Wave'], ['Orange Money'], ['MTN MoMo'], ['Visa', 'Visa'], ['Mastercard', 'Mastercard'], ['Bitcoin', 'Bitcoin'], ['USDT', 'Tether'], ['Binance Pay', 'Binance']];

/** Moyens de paiement acceptés. Sans logo libre de droits, le nom est écrit. */
export default function PayLogos({ only }: { only?: number }) {
    return <ul className="payer" aria-label="Moyens de paiement">{PAY.slice(0, only).map(([name, logo]) => <li key={name}>{logo && <BrandLogo name={logo} />}<span className={logo === 'Visa' ? 'cache' : undefined}>{name}</span></li>)}</ul>;
}
