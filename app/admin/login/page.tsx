import Link from 'next/link';
import AuthShell from '@/components/account/AuthShell';
import LoginForm from '@/components/admin/LoginForm';

export default function AdminLoginPage() {
    return (
        <AuthShell title="Administration" rest="Catalogue, offres et stock." game="black-myth-wukong">
            <LoginForm title="Connexion" to="/admin"><p className="bas"><Link href="/" className="lien">Retour à la boutique</Link></p></LoginForm>
        </AuthShell>
    );
}
