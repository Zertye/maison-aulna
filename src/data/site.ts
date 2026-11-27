// Réglages généraux du site. Les valeurs marquées « à confirmer » sont provisoires.

export const site = {
  name: 'Maison Aulna',
  // À confirmer : adresse qui reçoit les demandes (le domaine n'est pas encore validé).
  email: 'contact@maisonaulna.com',
  // Optionnel : URL d'un service de formulaire (requête POST, réponse JSON).
  // Vide, le formulaire ouvre la messagerie du visiteur avec la demande pré-remplie.
  formEndpoint: '',
  year: 2026,
};

export type Lang = 'fr' | 'pl';
export const langs: Lang[] = ['fr', 'pl'];
export const locales: Record<Lang, string> = { fr: 'fr-FR', pl: 'pl-PL' };
export const ogLocales: Record<Lang, string> = { fr: 'fr_FR', pl: 'pl_PL' };
