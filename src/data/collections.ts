import type { Lang } from './site';
import type { CollectionSlug } from '@/i18n/routes';

// Contenu des cinq collections. Les noms restent en français dans toutes les langues : ce sont des noms de marque.
// Ces textes décrivent des familles de produits, pas des références précises : à compléter avec le catalogue réel.

type Text = {
  /** Contenu, en une ligne (face avant de l'étiquette). */
  contents: string;
  /** Usage, en une ligne. */
  usage: string;
  metaDescription: string;
  intro: string[];
  insideTitle: string;
  inside: { name: string; text: string }[];
  serveTitle: string;
  serve: string[];
  pairTitle: string;
  pair: string[];
  /** Précision d'origine ou de présentation propre à la collection. */
  note?: { title: string; text: string };
};

export type Collection = {
  slug: CollectionSlug;
  name: string;
  photo: string;
  photoPosition?: string;
  secondPhoto: string;
  alcohol?: boolean;
  text: Record<Lang, Text>;
};

export const collections: Collection[] = [
  {
    slug: 'aperitif',
    name: 'L’Apéritif',
    photo: 'terrine',
    secondPhoto: 'tablee',
    text: {
      fr: {
        contents: 'Terrines, rillettes et spécialités à partager.',
        usage: 'Sur du pain grillé, quand les invités arrivent.',
        metaDescription: 'L’Apéritif, la collection de terrines, rillettes et spécialités à partager de Maison Aulna : ce qu’elle réunit, comment servir, avec quoi accorder.',
        intro: [
          'L’apéritif est le moment où l’on ouvre un bocal, où l’on pose tout sur la table et où chacun se sert. La collection réunit des produits faits pour cela : ils se tartinent, se tranchent et se partagent sans préparation.',
          'C’est aussi la porte d’entrée de la sélection : des recettes lisibles, des formats que l’on termine à plusieurs, et le nom du producteur sur chaque étiquette.',
        ],
        insideTitle: 'Ce que réunit la collection',
        inside: [
          { name: 'Terrines', text: 'Une farce cuite, servie en tranches. Elles se coupent nettes et tiennent sur le pain.' },
          { name: 'Rillettes', text: 'Une viande cuite longuement puis effilochée. Elles se tartinent, texture souple et fondante.' },
          { name: 'Spécialités à partager', text: 'Les autres préparations des producteurs de la sélection, pensées pour une table où l’on pioche.' },
        ],
        serveTitle: 'À table',
        serve: [
          'Sortez terrines et rillettes du réfrigérateur un quart d’heure avant de servir : trop froides, elles perdent leurs arômes.',
          'Un pain de campagne grillé, des cornichons, un tour de moulin à poivre : il ne faut rien de plus.',
          'Commencez par la préparation la plus délicate et finissez par la plus relevée.',
        ],
        pairTitle: 'Accords',
        pair: [
          'Un fromage de brebis de la collection Les Fromages prolonge l’apéritif sans changer de registre.',
          'Côté vin, un rouge souple de La Cave, servi un peu frais.',
        ],
      },
      pl: {
        contents: 'Terriny, rillettes i specjały do dzielenia się.',
        usage: 'Na grzance, kiedy przychodzą goście.',
        metaDescription: 'L’Apéritif — kolekcja terrin, rillettes i specjałów do dzielenia się od Maison Aulna: co zawiera, jak podawać i z czym łączyć.',
        intro: [
          'Aperitif to chwila, gdy otwiera się słoik, stawia wszystko na stole i każdy częstuje się sam. Kolekcja łączy produkty stworzone właśnie na tę okazję: smaruje się je, kroi i dzieli bez żadnych przygotowań.',
          'To także najprostszy sposób, by poznać naszą selekcję: czytelne receptury, formaty na kilka osób i nazwisko producenta na każdej etykiecie.',
        ],
        insideTitle: 'Co zawiera kolekcja',
        inside: [
          { name: 'Terriny', text: 'Farsz pieczony w naczyniu i podawany w plastrach. Kroi się równo i dobrze trzyma na pieczywie.' },
          { name: 'Rillettes', text: 'Mięso długo gotowane, a potem rozdrobnione na włókna. Do smarowania, o miękkiej, rozpływającej się konsystencji.' },
          { name: 'Specjały do dzielenia się', text: 'Inne wyroby producentów z naszej selekcji, pomyślane na stół, z którego każdy bierze, co chce.' },
        ],
        serveTitle: 'Na stole',
        serve: [
          'Terriny i rillettes wyjmij z lodówki kwadrans przed podaniem: zbyt zimne tracą aromat.',
          'Grzanka z wiejskiego chleba, korniszony, szczypta świeżo mielonego pieprzu: nic więcej nie trzeba.',
          'Zacznij od najdelikatniejszego wyrobu, a skończ na najbardziej wyrazistym.',
        ],
        pairTitle: 'Połączenia',
        pair: [
          'Ser owczy z kolekcji Les Fromages przedłuża aperitif w tym samym tonie.',
          'Jeśli wino, to łagodne czerwone z kolekcji La Cave, lekko schłodzone.',
        ],
      },
    },
  },
  {
    slug: 'la-table',
    name: 'La Table',
    photo: 'magret',
    secondPhoto: 'table-dressee',
    text: {
      fr: {
        contents: 'Confits, plats cuisinés et conserves gastronomiques.',
        usage: 'La cuisine du Sud-Ouest, prête à passer à table.',
        metaDescription: 'La Table, la collection de confits, plats cuisinés et conserves gastronomiques de Maison Aulna : ce qu’elle réunit, comment réchauffer et servir.',
        intro: [
          'La cuisine du Sud-Ouest est une cuisine de patience : des cuissons longues, des recettes qui gagnent à attendre en bocal. La Table réunit des plats qu’il suffit de réchauffer avec soin pour les servir comme à la maison.',
          'C’est la collection du repas : celle que l’on ouvre un dimanche, ou qu’un chef installe à sa carte.',
        ],
        insideTitle: 'Ce que réunit la collection',
        inside: [
          { name: 'Confits', text: 'Le canard cuit lentement dans sa graisse, selon une technique née pour conserver la viande.' },
          { name: 'Plats cuisinés', text: 'Des recettes complètes, mijotées par des cuisiniers et des conserveurs du Sud-Ouest.' },
          { name: 'Conserves gastronomiques', text: 'Des bocaux et des boîtes qui se gardent et s’ouvrent le jour voulu.' },
          { name: 'Foie gras', text: 'Il rejoint la sélection pour les tables de fête.' },
        ],
        serveTitle: 'À table',
        serve: [
          'Un confit se réchauffe doucement, puis se termine côté peau, à four chaud ou à la poêle, pour qu’elle croustille.',
          'Gardez la graisse de canard : elle parfume des pommes de terre sautées.',
          'Une salade vive, bien assaisonnée, équilibre le plat.',
        ],
        pairTitle: 'Accords',
        pair: [
          'Un rouge structuré de La Cave répond au gras du canard.',
          'En fin de repas, un plateau de la collection Les Fromages, puis un carré de chocolat.',
        ],
      },
      pl: {
        contents: 'Confit, dania gotowe i wykwintne konserwy.',
        usage: 'Kuchnia południowo-zachodniej Francji, gotowa do podania.',
        metaDescription: 'La Table — kolekcja confit, dań gotowych i wykwintnych konserw od Maison Aulna: co zawiera, jak podgrzewać i podawać.',
        intro: [
          'Kuchnia południowo-zachodniej Francji wymaga cierpliwości: długie gotowanie, receptury, które zyskują, dojrzewając w słoiku. La Table to dania, które wystarczy starannie podgrzać, by podać je jak w domu.',
          'To kolekcja na posiłek: taka, którą otwiera się w niedzielę albo którą szef kuchni wprowadza do karty.',
        ],
        insideTitle: 'Co zawiera kolekcja',
        inside: [
          { name: 'Confit', text: 'Kaczka wolno gotowana we własnym tłuszczu — technika, która powstała po to, by przechować mięso.' },
          { name: 'Dania gotowe', text: 'Pełne receptury przygotowane przez kucharzy i wytwórców konserw z południowo-zachodniej Francji.' },
          { name: 'Wykwintne konserwy', text: 'Słoiki i puszki, które można przechowywać i otworzyć w wybranym dniu.' },
          { name: 'Foie gras', text: 'Dołącza do selekcji na świąteczny stół.' },
        ],
        serveTitle: 'Na stole',
        serve: [
          'Confit podgrzewa się powoli, a na koniec przypieka od strony skóry w gorącym piekarniku lub na patelni, żeby była chrupiąca.',
          'Zachowaj kaczy tłuszcz: nadaje smak smażonym ziemniakom.',
          'Wyrazista, dobrze doprawiona sałata równoważy danie.',
        ],
        pairTitle: 'Połączenia',
        pair: [
          'Czerwone wino o wyraźnej strukturze z kolekcji La Cave dobrze odpowiada na tłustość kaczki.',
          'Na koniec posiłku deska z kolekcji Les Fromages, a potem kostka czekolady.',
        ],
      },
    },
  },
  {
    slug: 'douceurs',
    name: 'Les Douceurs',
    photo: 'chocolat-noir',
    secondPhoto: 'chocolat-tablettes',
    text: {
      fr: {
        contents: 'Chocolats, biscuits et confiseries.',
        usage: 'Pour le café, ou pour offrir.',
        metaDescription: 'Les Douceurs, la collection de chocolats, biscuits et confiseries de Maison Aulna : ce qu’elle réunit, comment déguster, et ce que dit l’étiquette sur l’origine.',
        intro: [
          'Pour finir le repas, accompagner le café ou faire un cadeau. Les Douceurs réunissent des chocolats, des biscuits et des confiseries élaborés par des chocolatiers et des biscuitiers du Sud-Ouest.',
          'Ce sont des produits que l’on garde à portée de main, et ceux que l’on choisit le plus volontiers pour offrir.',
        ],
        insideTitle: 'Ce que réunit la collection',
        inside: [
          { name: 'Chocolats', text: 'Tablettes et bouchées, signées du nom de leur chocolatier.' },
          { name: 'Biscuits', text: 'Pour le café ou le goûter, selon les maisons de la sélection.' },
          { name: 'Confiseries', text: 'Les spécialités sucrées qui complètent un coffret.' },
        ],
        serveTitle: 'Déguster',
        serve: [
          'Un chocolat noir se goûte à température ambiante, jamais à la sortie du réfrigérateur.',
          'Cassez un carré : une casse nette est bon signe. Laissez-le fondre, les arômes arrivent en plusieurs temps.',
          'Conservez-le au sec, à l’abri de la chaleur et des odeurs.',
        ],
        pairTitle: 'Accords',
        pair: [
          'Un café, tout simplement.',
          'Avec un chocolat noir, un vin doux naturel fonctionne mieux qu’un vin rouge sec.',
        ],
        note: {
          title: 'Élaboré ici, cultivé ailleurs',
          text: 'Un chocolat élaboré dans le Sud-Ouest n’a pas un cacao du Sud-Ouest : la fève vient de régions tropicales. Lorsque son origine est mise en avant sur l’étiquette, c’est qu’elle est documentée.',
        },
      },
      pl: {
        contents: 'Czekolady, ciastka i słodycze.',
        usage: 'Do kawy albo na prezent.',
        metaDescription: 'Les Douceurs — kolekcja czekolad, ciastek i słodyczy od Maison Aulna: co zawiera, jak degustować i co etykieta mówi o pochodzeniu.',
        intro: [
          'Na zakończenie posiłku, do kawy albo na prezent. Les Douceurs to czekolady, ciastka i słodycze wytwarzane przez czekoladników i cukierników z południowo-zachodniej Francji.',
          'To produkty, które trzyma się pod ręką i które najchętniej wybiera się na upominek.',
        ],
        insideTitle: 'Co zawiera kolekcja',
        inside: [
          { name: 'Czekolady', text: 'Tabliczki i praliny sygnowane nazwiskiem czekoladnika.' },
          { name: 'Ciastka', text: 'Do kawy lub na podwieczorek, zależnie od wytwórcy.' },
          { name: 'Słodycze', text: 'Słodkie specjały, które dopełniają zestaw upominkowy.' },
        ],
        serveTitle: 'Degustacja',
        serve: [
          'Gorzką czekoladę próbuje się w temperaturze pokojowej, nigdy prosto z lodówki.',
          'Odłam kostkę: wyraźny, czysty trzask to dobry znak. Pozwól jej się rozpuścić, aromaty pojawiają się stopniowo.',
          'Przechowuj ją w suchym miejscu, z dala od ciepła i zapachów.',
        ],
        pairTitle: 'Połączenia',
        pair: [
          'Po prostu kawa.',
          'Do gorzkiej czekolady lepiej pasuje naturalnie słodkie wino wzmacniane niż wytrawne czerwone.',
        ],
        note: {
          title: 'Wytworzone tutaj, uprawiane gdzie indziej',
          text: 'Czekolada wytworzona w południowo-zachodniej Francji nie powstaje z tamtejszego kakao: ziarno pochodzi z regionów tropikalnych. Jeśli etykieta podkreśla jego pochodzenie, to znaczy, że jest ono udokumentowane.',
        },
      },
    },
  },
  {
    slug: 'fromages',
    name: 'Les Fromages',
    photo: 'tomme',
    photoPosition: 'right',
    secondPhoto: 'fromages-etal',
    text: {
      fr: {
        contents: 'Une sélection construite avec un crémier.',
        usage: 'Le nom, l’origine et le producteur de chaque fromage.',
        metaDescription: 'Les Fromages, la sélection de Maison Aulna construite avec un crémier : comment elle est choisie, comment servir un plateau, et ce que dit l’étiquette.',
        intro: [
          'Choisir un fromage est un métier. La sélection est construite avec un crémier, fromage par fromage : il apporte son expertise, nous organisons la distribution.',
          'Chaque référence porte son nom, son origine et celui de son producteur.',
        ],
        insideTitle: 'Comment la sélection est construite',
        inside: [
          { name: 'Des laits différents', text: 'Brebis, vache, chèvre : un plateau se compose en variant les laits et les textures.' },
          { name: 'Une origine par fromage', text: 'Le lieu de production figure sur l’étiquette, avec le signe d’origine lorsque le fromage en porte un.' },
          { name: 'Un producteur nommé', text: 'Le nom de celui qui fait le fromage accompagne chaque référence.' },
        ],
        serveTitle: 'À table',
        serve: [
          'Sortez les fromages environ une heure avant de servir.',
          'Sur un plateau, allez du plus doux au plus corsé.',
          'Un couteau par fromage évite de mêler les goûts.',
        ],
        pairTitle: 'Accords',
        pair: [
          'La confiture de cerises noires accompagne par tradition le fromage de brebis basque.',
          'Un blanc sec convient souvent mieux qu’on ne le pense ; un rouge souple de La Cave reste une valeur sûre avec les pâtes pressées.',
        ],
        note: {
          title: 'Sélectionné n’est pas affiné',
          text: 'Le lieu où travaille le crémier ne fait pas l’origine du fromage. Et nous ne parlons d’affinage que lorsqu’il est réellement assuré par celui que nous nommons.',
        },
      },
      pl: {
        contents: 'Selekcja tworzona wspólnie ze specjalistą od serów.',
        usage: 'Nazwa, pochodzenie i producent każdego sera.',
        metaDescription: 'Les Fromages — selekcja serów Maison Aulna tworzona ze specjalistą: jak powstaje, jak podawać deskę serów i co mówi etykieta.',
        intro: [
          'Wybieranie sera to zawód. Selekcję tworzymy razem ze specjalistą od serów (po francusku: crémier), ser po serze: on wnosi wiedzę, my organizujemy dystrybucję.',
          'Każdy ser ma podaną nazwę, pochodzenie i nazwisko producenta.',
        ],
        insideTitle: 'Jak powstaje selekcja',
        inside: [
          { name: 'Różne rodzaje mleka', text: 'Owcze, krowie, kozie: deskę komponuje się, różnicując mleko i konsystencję.' },
          { name: 'Pochodzenie każdego sera', text: 'Miejsce produkcji jest na etykiecie, razem z oznaczeniem pochodzenia, jeśli ser je posiada.' },
          { name: 'Producent wymieniony z nazwiska', text: 'Przy każdym serze podajemy, kto go wytwarza.' },
        ],
        serveTitle: 'Na stole',
        serve: [
          'Wyjmij sery z lodówki mniej więcej godzinę przed podaniem.',
          'Na desce przechodź od najłagodniejszego do najbardziej wyrazistego.',
          'Osobny nóż do każdego sera pozwala nie mieszać smaków.',
        ],
        pairTitle: 'Połączenia',
        pair: [
          'Konfitura z czarnych wiśni to tradycyjny dodatek do baskijskiego sera owczego.',
          'Białe wytrawne wino pasuje częściej, niż się wydaje; łagodne czerwone z kolekcji La Cave to pewny wybór do serów twardych.',
        ],
        note: {
          title: 'Wybrany to nie znaczy dojrzewany',
          text: 'Miejsce pracy specjalisty od serów nie decyduje o pochodzeniu sera. O dojrzewaniu mówimy tylko wtedy, gdy rzeczywiście prowadzi je osoba, którą wymieniamy.',
        },
      },
    },
  },
  {
    slug: 'cave',
    name: 'La Cave',
    photo: 'vin-verse',
    photoPosition: 'top',
    secondPhoto: 'chai-barriques',
    alcohol: true,
    text: {
      fr: {
        contents: 'Les vins des domaines partenaires.',
        usage: 'Château Mangot et Château La Brande, à accorder avec le reste de la sélection.',
        metaDescription: 'La Cave réunit les vins de Château Mangot (Saint-Émilion) et de Château La Brande (Castillon Côtes de Bordeaux), domaines de la famille Todeschini.',
        intro: [
          'La Cave réunit les vins de deux domaines de la rive droite de Bordeaux : Château Mangot, à Saint-Émilion, et Château La Brande, en Castillon Côtes de Bordeaux. Deux domaines d’une même famille, les Todeschini.',
          'Ils complètent la sélection : de quoi composer un repas entier, de l’apéritif au fromage.',
        ],
        insideTitle: 'Deux domaines, une famille',
        inside: [
          { name: 'Château Mangot', text: 'À Saint-Émilion, sur la rive droite de la Dordogne.' },
          { name: 'Château La Brande', text: 'En Castillon Côtes de Bordeaux, l’appellation voisine, à l’est de Saint-Émilion.' },
          { name: 'Famille Todeschini', text: 'Les deux domaines appartiennent à la même famille de vignerons.' },
        ],
        serveTitle: 'Servir',
        serve: [
          'Un rouge de la rive droite se sert autour de 16 à 18 °C : trop chaud, l’alcool prend le dessus.',
          'Une heure de carafe aide souvent un vin jeune à s’ouvrir.',
          'Couchez les bouteilles, au frais et à l’abri de la lumière.',
        ],
        pairTitle: 'Accords',
        pair: [
          'Avec un confit de la collection La Table, un rouge qui a de la structure.',
          'Avec les fromages à pâte pressée, un rouge souple.',
        ],
        note: {
          title: 'Leurs étiquettes restent les leurs',
          text: 'Nous ne remplaçons pas l’étiquette d’un domaine par notre marque. Notre rôle est de réunir ces vins dans une sélection cohérente et de proposer des accords avec les autres collections.',
        },
      },
      pl: {
        contents: 'Wina z partnerskich winnic.',
        usage: 'Château Mangot i Château La Brande, do łączenia z resztą selekcji.',
        metaDescription: 'La Cave łączy wina Château Mangot (Saint-Émilion) i Château La Brande (Castillon Côtes de Bordeaux) — dwóch winnic rodziny Todeschini.',
        intro: [
          'La Cave to wina z dwóch winnic prawego brzegu Bordeaux: Château Mangot w Saint-Émilion i Château La Brande w apelacji Castillon Côtes de Bordeaux. Obie należą do jednej rodziny — Todeschini.',
          'Dopełniają selekcję: pozwalają skomponować cały posiłek, od aperitifu po sery.',
        ],
        insideTitle: 'Dwie winnice, jedna rodzina',
        inside: [
          { name: 'Château Mangot', text: 'W Saint-Émilion, na prawym brzegu Dordogne.' },
          { name: 'Château La Brande', text: 'W Castillon Côtes de Bordeaux, sąsiedniej apelacji na wschód od Saint-Émilion.' },
          { name: 'Rodzina Todeschini', text: 'Obie winnice należą do tej samej rodziny winiarzy.' },
        ],
        serveTitle: 'Serwowanie',
        serve: [
          'Czerwone wino z prawego brzegu podaje się w temperaturze około 16–18 °C: zbyt ciepłe zdominuje alkohol.',
          'Godzina w karafce często pomaga młodemu winu się otworzyć.',
          'Butelki przechowuj na leżąco, w chłodzie i z dala od światła.',
        ],
        pairTitle: 'Połączenia',
        pair: [
          'Do confit z kolekcji La Table — czerwone wino o wyraźnej strukturze.',
          'Do serów twardych — łagodne czerwone.',
        ],
        note: {
          title: 'Ich etykiety pozostają ich własnością',
          text: 'Nie zastępujemy etykiety winnicy naszą marką. Nasza rola to połączyć te wina w spójną selekcję i zaproponować połączenia z pozostałymi kolekcjami.',
        },
      },
    },
  },
];

export const collection = (slug: string): Collection => {
  const found = collections.find((c) => c.slug === slug);
  if (!found) throw new Error(`Collection inconnue : ${slug}`);
  return found;
};
