import Link from 'next/link';
import AuthShell from '@/components/account/AuthShell';
import { SITE } from '@/lib/site';
import LoginForm from '@/components/admin/LoginForm';

export default function VendorLoginPage() {
    return (
        <AuthShell title="Vendre sur GhostMarket" rest="Vos offres et vos ventes." game="gta-v-enhanced">
            <LoginForm title="Espace vendeur" to="/vendor">
                <p className="bas"><Link href="/forgot-password" className="lien">Mot de passe oublié</Link><a href={`mailto:${SITE.email}?subject=Devenir%20vendeur`} className="lien">Devenir vendeur</a></p>
            </LoginForm>
        </AuthShell>
    );
}
