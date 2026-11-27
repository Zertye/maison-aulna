import type { ImageMetadata } from 'astro';
import type { Lang } from './site';

// Registre des photographies : fichier source, texte alternatif et crédit.
// Ce sont des photos d'illustration libres de droits ; elles ne montrent ni les produits
// ni les producteurs de la sélection et ont vocation à être remplacées par de vraies prises de vue.

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

type Credit = {
  author?: string;
  source: 'StockSnap' | 'Rawpixel' | 'Wikimedia Commons' | 'Flickr';
  license: string;
  licenseUrl: string;
  url: string;
  title?: string;
};

type Entry = { alt: Record<Lang, string>; credit: Credit; file?: string };

const CC0 = { license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };
const stocksnap = (author: string, id: string): Credit => ({ author, source: 'StockSnap', ...CC0, url: `https://stocksnap.io/photo/${id}` });
const rawpixel = (path: string): Credit => ({ source: 'Rawpixel', ...CC0, url: `https://www.rawpixel.com/image/${path}` });
const commons = (title: string, author: string, license: string, licenseUrl: string, page: string): Credit => ({
  title, author, source: 'Wikimedia Commons', license, licenseUrl, url: `https://commons.wikimedia.org/wiki/File:${page}`,
});
const BYSA4 = ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'] as const;

const registry = {
  tablee: {
    alt: { fr: 'Des convives trinquent au vin rouge autour d’une table.', pl: 'Goście wznoszą toast czerwonym winem przy wspólnym stole.' },
    credit: stocksnap('Helena Lopes', 'friends-family-EI9BBWFMXB'),
  },
  'raisin-main': {
    alt: { fr: 'Une main ouverte tient une petite grappe de raisin noir.', pl: 'Otwarta dłoń trzyma małe grono ciemnych winogron.' },
    credit: stocksnap('Caio Resende', 'grapes-fruits-JB7KPPH5FB'),
  },
  'table-dressee': {
    alt: { fr: 'Une assiette dressée sur une grande table, entre verres de vin, pain et bougies.', pl: 'Talerz z daniem na długim stole, wśród kieliszków wina, chleba i świec.' },
    credit: stocksnap('Jay Wennington', 'restaurant-food-47E77904CB'),
  },
  terrine: {
    alt: { fr: 'Tranche de terrine servie avec du pain grillé et de la roquette.', pl: 'Plaster terriny podany z grzanką i rukolą.' },
    credit: rawpixel('6019650/photo-image-public-domain-celebrations-birthday'),
  },
  magret: {
    alt: { fr: 'Magret de canard tranché, nappé de jus, avec sa garniture.', pl: 'Pokrojona pierś z kaczki polana sosem, z dodatkami.' },
    credit: stocksnap('Tim Sullivan', 'gourmet-food-BGROKWFVRK'),
  },
  'chocolat-noir': {
    alt: { fr: 'Carrés de chocolat noir empilés, entourés de copeaux.', pl: 'Kostki gorzkiej czekolady ułożone jedna na drugiej, wokół wiórki czekolady.' },
    credit: stocksnap('Michał Grosicki', 'dark-chocolate-Z7A3GBMGOX'),
  },
  tomme: {
    alt: { fr: 'Tomme entamée et ses quartiers, posés sur une ardoise avec des pistaches.', pl: 'Napoczęty krążek sera i jego kawałki na łupkowej desce, obok pistacje.' },
    credit: stocksnap('Foodie Girl', 'cheese-board-IDWG2ABOTY'),
  },
  'vin-verse': {
    alt: { fr: 'Du vin rouge versé dans un verre, près d’un plat à partager.', pl: 'Czerwone wino nalewane do kieliszka, obok danie do dzielenia się.' },
    credit: rawpixel('5920529/photo-image-background-christmas-public-domain'),
  },
  'vignes-saint-emilion': {
    alt: { fr: 'Coteaux plantés de vignes à Saint-Émilion, un chemin clair serpentant entre les parcelles.', pl: 'Wzgórza obsadzone winoroślą w Saint-Émilion, między działkami wije się jasna droga.' },
    credit: commons('Saint-Emilion, vignoble 3', 'Pascal Moulin', ...BYSA4, 'Saint-Emilion,_vignoble_3.jpg'),
  },
  'raisin-vigne': {
    alt: { fr: 'Grappes de raisin noir sur la vigne.', pl: 'Grona ciemnych winogron na krzewie.' },
    credit: stocksnap('Ian Schneider', 'grapes-fruit-L40MK4MIEJ'),
  },
  'fromages-etal': {
    alt: { fr: 'Quartiers de fromages affinés empilés sur un étal.', pl: 'Kawałki dojrzewających serów ułożone na stoisku.' },
    credit: stocksnap('Jakub Rostkowski', 'cheese-food-ABFRSZL8XB'),
  },
  'chocolat-tablettes': {
    alt: { fr: 'Pile de tablettes de chocolat aux fruits secs.', pl: 'Stos tabliczek czekolady z bakaliami.' },
    credit: rawpixel('5925458/photo-image-background-public-domain-wood'),
  },
  cuisinier: {
    alt: { fr: 'Un cuisinier dresse des assiettes à la pince.', pl: 'Kucharz układa dania na talerzach pęsetą.' },
    credit: stocksnap('Fabrizio Magoni', 'chef-cook-J2W0D3CO2L'),
  },
  passe: {
    alt: { fr: 'Au passe d’un restaurant, des mains dressent des assiettes avant l’envoi.', pl: 'Na wydawce w restauracji dłonie układają dania na talerzach.' },
    credit: stocksnap('Matt Bango', 'food-chef-70RXKSHZDO'),
  },
  'planche-fromage': {
    alt: { fr: 'Un couteau à fromage posé sur une tomme, près de tranches de saucisson sur une planche en bois.', pl: 'Nóż do sera na kawałku sera, obok plastry kiełbasy na drewnianej desce.' },
    credit: rawpixel('6039302/photo-image-public-domain-food-free'),
  },
  'chocolat-cacao': {
    alt: { fr: 'Tablettes de chocolat noir posées sur de la poudre de cacao.', pl: 'Tabliczki gorzkiej czekolady na kakao w proszku.' },
    credit: rawpixel('5925330/photo-image-public-domain-food-chocolate'),
  },
  'vin-carafe': {
    alt: { fr: 'Une main verse du vin rouge d’une carafe dans un verre.', pl: 'Dłoń nalewa czerwone wino z karafki do kieliszka.' },
    credit: rawpixel('5924991/photo-image-public-domain-hand-birthday'),
  },
  'chai-barriques': {
    alt: { fr: 'Barriques de chêne alignées dans un chai.', pl: 'Dębowe beczki ustawione w rzędach w piwnicy winiarskiej.' },
    credit: rawpixel('6016370/wine-barrels-free-public-domain-cc0-photo'),
  },
  'cave-voutee': {
    alt: { fr: 'Rangée de barriques sous la voûte en pierre d’une cave.', pl: 'Rząd beczek pod kamiennym sklepieniem piwnicy.' },
    credit: rawpixel('6041047/photo-image-public-domain-wooden-room'),
  },
  'saint-emilion-village': {
    alt: { fr: 'Le village de Saint-Émilion et son clocher, au-dessus des vignes.', pl: 'Miasteczko Saint-Émilion z wieżą kościoła, ponad winnicami.' },
    credit: commons('Saint Émilion Wine Country', 'Adam Baker', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/', 'Saint_%C3%89milion_Wine_Country.jpg'),
  },
  'saint-emilion-clocher': {
    alt: { fr: 'Saint-Émilion vu depuis un rang de vigne, le clocher à l’horizon.', pl: 'Saint-Émilion widziane z rzędu winorośli, z wieżą kościoła na horyzoncie.' },
    credit: commons('Saint-Émilion, le village entouré de vignobles', 'Marie Thérèse Hébert et Jean Robert Thibault', 'CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/', 'Saint-%C3%89milion,_le_village_entour%C3%A9_de_vignobles_(8224549501).jpg'),
  },
  'vignes-rangs': {
    alt: { fr: 'Rangs de vigne dorés par la lumière du soir à Saint-Émilion.', pl: 'Rzędy winorośli w złotym wieczornym świetle w Saint-Émilion.' },
    credit: commons('Vignoble Saint-Emilion', 'Lauchantoiseau', ...BYSA4, 'Vignoble_Saint-Emilion.jpg'),
  },
  'vignes-coteaux': {
    alt: { fr: 'Parcelles de vigne en terrasses sur les coteaux de Saint-Émilion.', pl: 'Tarasowe działki winorośli na wzgórzach Saint-Émilion.' },
    credit: commons('Saint-Emilion, vignoble 1', 'Pascal Moulin', ...BYSA4, 'Saint-Emilion,_vignoble_1.jpg'),
  },
  'chocolat-framboise': {
    alt: { fr: 'Morceaux de chocolat noir et framboises sur une table sombre.', pl: 'Kawałki gorzkiej czekolady i maliny na ciemnym stole.' },
    credit: stocksnap('Lisa Fotios', 'dark-chocolate-ICYU9IFGSZ'),
  },
  'raisin-grappe': {
    alt: { fr: 'Une grappe de raisin noir mûr, en gros plan.', pl: 'Dojrzałe grono ciemnych winogron w zbliżeniu.' },
    credit: stocksnap('Alex Blăjan', 'grapes-fruit-KL0C0P4B2B'),
  },
  'vignoble-crepuscule': {
    alt: { fr: 'Rangs de vigne filant vers l’horizon à la tombée du jour.', pl: 'Rzędy winorośli biegnące ku horyzontowi o zmierzchu.' },
    credit: stocksnap('Matt Bango', 'wine-vineyard-0OMFG21GUB'),
  },
  marche: {
    file: 'marche-charcuterie',
    alt: { fr: 'Charcuteries fumées sur un étal de marché, avec leur étiquette écrite à la main.', pl: 'Wędzone wędliny na targowym stoisku, z ręcznie wypisaną etykietą.' },
    credit: rawpixel('6065471/free-public-domain-cc0-photo'),
  },
  etiquettes: {
    file: 'pains-etiquettes',
    alt: { fr: 'Pains de campagne présentés avec leurs étiquettes sur un étal.', pl: 'Bochenki wiejskiego chleba z etykietami na stoisku.' },
    credit: stocksnap('Daria Shevtsova', 'freshly-baked-NKU48AAAWF'),
  },
  epicerie: {
    file: 'bocaux-etagere',
    alt: { fr: 'Bocaux de conserves rangés sur des étagères.', pl: 'Słoiki z przetworami ustawione na półkach.' },
    credit: rawpixel('6296053/display-home-canned-food'),
  },
} satisfies Record<string, Entry>;

// Couvertures d'articles pour lesquelles aucune photo dédiée n'est encore retenue :
// elles réutilisent une image existante. Remplacer la cible suffit pour changer la photo.
const aliases: Record<string, PhotoName> = {
  'foie-gras': 'table-dressee',
  confit: 'magret',
};

export type PhotoName = keyof typeof registry;

export type Photo = { name: PhotoName; src: ImageMetadata; alt: Record<Lang, string>; credit: Credit };

export function photo(name: string): Photo {
  const key = (name in registry ? name : aliases[name]) as PhotoName | undefined;
  if (!key) throw new Error(`Photo inconnue : « ${name} ». Ajoutez-la dans src/data/photos.ts.`);
  const entry: Entry = registry[key];
  const file = files[`../assets/photos/${entry.file ?? key}.jpg`];
  if (!file) throw new Error(`Fichier manquant : src/assets/photos/${entry.file ?? key}.jpg`);
  return { name: key, src: file.default, alt: entry.alt, credit: entry.credit };
}

export const allPhotos = (): Photo[] => (Object.keys(registry) as PhotoName[]).map((name) => photo(name));
