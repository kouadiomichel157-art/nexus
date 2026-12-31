/** Les messages de Supabase, en français et avec quoi faire ensuite. */
export function authError(error: unknown): string {
    const text = error instanceof Error ? error.message : String((error as { message?: string })?.message ?? '');
    if (/invalid login credentials/i.test(text)) return 'E-mail ou mot de passe incorrect.';
    if (/email not confirmed/i.test(text)) return 'Confirmez d’abord votre adresse avec le lien reçu par e-mail.';
    if (/already registered/i.test(text)) return 'Un compte existe déjà avec cette adresse. Connectez-vous.';
    if (/password should be|weak password/i.test(text)) return 'Mot de passe trop court : 8 caractères au moins.';
    if (/rate limit|too many|security purposes/i.test(text)) return 'Trop d’essais. Attendez une minute, puis recommencez.';
    if (/session missing|expired/i.test(text)) return 'Ce lien a expiré. Demandez-en un nouveau.';
    if (/fetch|network|timeout|load failed/i.test(text)) return 'Le service de comptes ne répond pas. Vous pouvez acheter sans compte.';
    return 'La demande n’a pas abouti. Réessayez dans un instant.';
}
