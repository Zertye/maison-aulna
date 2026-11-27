import type { Lang } from './site';

// Les fondateurs. Seuls les noms sont renseignés : complétez le reste ici, la page s'adapte.
//  - role  : fonction dans la société (ex. « Sourcing et relations producteurs »)
//  - bio   : deux ou trois phrases de parcours
//  - photo : nom d'une photo déclarée dans src/data/photos.ts (portrait, format 4:5)
//  - link  : profil professionnel (LinkedIn…)
// Un champ laissé vide n'est simplement pas affiché.

export type Founder = {
  name: string;
  initials: string;
  role?: Partial<Record<Lang, string>>;
  bio?: Partial<Record<Lang, string>>;
  photo?: string;
  link?: string;
};

export const founders: Founder[] = [
  { name: 'Gaian Jacquet Francillon', initials: 'GJF' },
  { name: 'Mayeul Jacquet Francillon', initials: 'MJF' },
  { name: 'Guillaume Zernik', initials: 'GZ' },
  { name: 'Camille Longer', initials: 'CL' },
];
