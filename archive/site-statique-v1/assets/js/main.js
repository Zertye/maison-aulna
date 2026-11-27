/* Maison Aulna — en-tête, bascule FR/PL, formulaire de contact. */
(() => {
  'use strict';

  /* ---------- Réglages à adapter ---------- */
  // Adresse qui reçoit les demandes. À remplacer une fois le domaine confirmé.
  const CONTACT_EMAIL = 'contact@maisonaulna.com';
  // Optionnel : URL d'un service de formulaire (requête POST, réponse JSON).
  // Laissée vide, le formulaire ouvre la messagerie du visiteur avec la demande pré-remplie.
  const FORM_ENDPOINT = '';

  /* ---------- Traductions polonaises ----------
     Texte de travail : à faire relire par un professionnel polonais avant mise en ligne. */
  const pl = {
    'meta.title': 'Maison Aulna — wyselekcjonowane specjały z południowo-zachodniej Francji',
    'meta.description': 'Maison Aulna to wybór specjałów z południowo-zachodniej Francji, serów i win, dobieranych w bezpośrednim kontakcie z producentami i rzemieślnikami. Dla restauracji i sklepów stawiających na jakość.',
    'skip': 'Przejdź do treści',
    'menu': 'Menu',
    'nav.label': 'Nawigacja główna',
    'nav.maison': 'O nas',
    'nav.collections': 'Kolekcje',
    'nav.producteurs': 'Producenci',
    'nav.pro': 'Dla profesjonalistów',
    'nav.contact': 'Kontakt',

    'hero.gloss': 'Smak ma swoje pochodzenie.',
    'hero.lead': 'Maison Aulna to wybór specjałów z południowo-zachodniej Francji, serów i win, dobieranych w bezpośrednim kontakcie z producentami i rzemieślnikami, których znamy z imienia i nazwiska.',
    'hero.cta1': 'Zobacz kolekcje',
    'hero.cta2': 'Poproś o katalog',
    'hero.alt1': 'Goście wznoszą toast czerwonym winem przy wspólnym stole.',
    'hero.alt2': 'Otwarta dłoń trzyma małe grono ciemnych winogron.',
    'seal.label': 'Maison Aulna, wyselekcjonowane specjały z południowo-zachodniej Francji',
    'seal.ring': 'WYSELEKCJONOWANE SPECJAŁY Z POŁUDNIOWO-ZACHODNIEJ FRANCJI ✦',

    'maison.title': 'Zrodzona na południowym zachodzie Francji, wśród ludzi, którzy tworzą jej smak.',
    'maison.alt': 'Talerz z daniem na długim stole, wśród kieliszków wina, chleba i świec.',
    'maison.p1': 'Producenci, czekoladnicy, kucharze, serowarzy i winiarze: łączymy rzemiosło, które znamy, i produkty, które z przyjemnością pokazujemy innym.',
    'maison.p2': 'Nasza rola to wybierać, opowiadać i sprawiać, by te produkty były dostępne także poza swoim regionem. Każdy z nich zachowuje swoje pochodzenie i tożsamość ludzi, którzy go tworzą.',
    'maison.p3': 'Od pierwszego kieliszka po ostatnią kostkę czekolady kierujemy się jedną myślą: dobre jedzenie zaczyna się od dobrych produktów, a jego dalszy ciąg toczy się przy stole.',

    'pilier.gout.t': 'Smak',
    'pilier.gout.p': 'Każdy produkt musi zasłużyć na miejsce w selekcji: próbujemy go, zanim do niej trafi, i podpowiadamy, jak go podać.',
    'pilier.origine.t': 'Pochodzenie',
    'pilier.origine.p': 'Wiesz, kto wytwarza produkt i gdzie: podajemy producenta, miejsce wytworzenia oraz, jeśli jest udokumentowane, pochodzenie składników.',
    'pilier.partage.t': 'Wspólny stół',
    'pilier.partage.p': 'Produkty stworzone z myślą o stole: odpowiednie formaty, połączenia smaków, przepisy i zestawy upominkowe.',

    'col.title': 'Pięć kolekcji: od aperitifu po piwnicę z winem.',
    'col.intro': 'Jedna marka i te same wymagania. Każda kolekcja ma własny kolor, żeby łatwo było się w nich odnaleźć.',
    'col.aperitif.alt': 'Plaster terriny podany z grzanką i rukolą.',
    'col.aperitif.c': 'Terriny, rillettes i specjały do dzielenia się.',
    'col.aperitif.u': 'Na grzance, kiedy przychodzą goście.',
    'col.table.alt': 'Pokrojona pierś z kaczki polana sosem, z dodatkami.',
    'col.table.c': 'Confit, dania gotowe i wykwintne konserwy.',
    'col.table.u': 'Kuchnia południowo-zachodniej Francji, gotowa do podania.',
    'col.douceurs.alt': 'Kostki gorzkiej czekolady ułożone jedna na drugiej, wokół wiórki czekolady.',
    'col.douceurs.c': 'Czekolady, ciastka i słodycze.',
    'col.douceurs.u': 'Do kawy albo na prezent.',
    'col.fromages.alt': 'Napoczęty krążek sera i jego kawałki na łupkowej desce, obok pistacje.',
    'col.fromages.c': 'Selekcja tworzona wspólnie ze specjalistą od serów.',
    'col.fromages.u': 'Nazwa, pochodzenie i producent każdego sera.',
    'col.cave.alt': 'Czerwone wino nalewane do kieliszka, obok deska przekąsek.',
    'col.cave.c': 'Wina z partnerskich winnic.',
    'col.cave.u': 'Château Mangot i Château La Brande, do łączenia z resztą selekcji.',
    'col.note': 'Na świąteczny stół do selekcji dołącza foie gras.',

    'origine.alt': 'Wzgórza obsadzone winoroślą w Saint-Émilion, między działkami wije się jasna droga.',
    'origine.title': 'Najpierw miejsce, ludzie i rzemiosło.',
    'origine.p': 'Na każdym produkcie: nazwisko tego, kto go wytwarza, i miejsce, w którym powstaje.',
    'origine.caption': 'Winnice Saint-Émilion, departament Gironde. Fot. Pascal Moulin, CC BY-SA 4.0.',

    'metier.vigne.alt': 'Grona ciemnych winogron na krzewie.',
    'metier.vigne.t': 'Winiarze',
    'metier.vigne.p': 'Château Mangot, Château La Brande, rodzina Todeschini. Winnice zachowują własne etykiety i tożsamość; my łączymy je w jednej selekcji i proponujemy połączenia z innymi produktami.',
    'metier.fromage.alt': 'Kawałki dojrzewających serów ułożone na stoisku.',
    'metier.fromage.t': 'Serowarzy',
    'metier.fromage.p': 'Selekcja tworzona wspólnie ze specjalistą od serów. Przy każdym serze: nazwa, pochodzenie, producent.',
    'metier.chocolat.alt': 'Stos tabliczek czekolady z bakaliami.',
    'metier.chocolat.t': 'Czekoladnicy',
    'metier.chocolat.p': 'Czekolady wytwarzane na południowym zachodzie Francji, sygnowane nazwiskiem czekoladnika. Pochodzenie kakao podajemy, gdy jest udokumentowane.',
    'metier.cuisine.alt': 'Kucharz układa dania na talerzach pęsetą.',
    'metier.cuisine.t': 'Kucharze i wytwórcy konserw',
    'metier.cuisine.p': 'Terriny, rillettes, confit, foie gras i dania gotowe od wytwórców wymienionych na etykiecie.',

    'principe.phrase': 'Maison Aulna wybiera i dystrybuuje. Producenci wytwarzają swoje produkty, a ich nazwisko pozostaje na etykiecie.',
    'principe.appel': 'Jesteś producentem z południowo-zachodniej Francji? Pokaż swoją pracę nowym klientom, zachowując własną tożsamość.',
    'principe.lien': 'Napisz do nas',

    'pro.alt': 'Na wydawce w restauracji dłonie układają dania na talerzach.',
    'pro.title': 'Dla restauracji i sklepów stawiających na jakość.',
    'pro.intro': 'Łączymy producentów z południowo-zachodniej Francji w spójną selekcję gastronomiczną. Nasza rola: wybierać produkty, podkreślać ich pochodzenie i organizować sprzedaż, z jedną osobą kontaktową po naszej stronie.',
    'pro.resto.t': 'Restauracje',
    'pro.resto.p': 'Starannie dobrane produkty, formaty dopasowane do pracy kuchni i uporządkowane dostawy.',
    'pro.resto.a': 'Formaty i porcje dopasowane do serwisu',
    'pro.resto.b': 'Regularność i uzupełnianie zapasów',
    'pro.resto.c': 'Jasne informacje o przechowywaniu i koszcie użycia',
    'pro.epicerie.t': 'Delikatesy',
    'pro.epicerie.p': 'Selekcja z południowo-zachodniej Francji, która nadaje charakter Twojej półce: producenci, o których można opowiadać, i asortyment łatwy do odkrycia.',
    'pro.epicerie.a': 'Opakowania detaliczne i zestawy upominkowe',
    'pro.epicerie.b': 'Karta każdego producenta',
    'pro.epicerie.c': 'Propozycje podania',
    'pro.super.t': 'Supermarkety premium',
    'pro.super.p': 'Spójna francuska kolekcja, rozpoznawalna na półce, z udokumentowanymi możliwościami produkcyjnymi, które pozwalają ją rozwijać.',
    'pro.super.a': 'Czytelność na półce',
    'pro.super.b': 'Asortyment uporządkowany według kolekcji',
    'pro.super.c': 'Pełne informacje o produktach',
    'pro.marche': 'Pierwszy rynek: Polska, począwszy od Warszawy.',

    'contact.title': 'Porozmawiajmy o Twojej karcie lub półce.',
    'contact.p': 'Napisz, kim jesteś i czego szukasz. Wyślemy katalog i warunki współpracy dla profesjonalistów.',
    'contact.direct': 'Możesz też napisać bezpośrednio:',
    'form.nom': 'Imię i nazwisko',
    'form.societe': 'Firma',
    'form.activite': 'Reprezentujesz',
    'form.activite.0': 'Wybierz…',
    'form.activite.1': 'Restaurację',
    'form.activite.2': 'Delikatesy',
    'form.activite.3': 'Supermarket lub sieć specjalistyczną',
    'form.activite.4': 'Producenta',
    'form.activite.5': 'Inne',
    'form.pays': 'Kraj',
    'form.email': 'E-mail',
    'form.message': 'Twoja wiadomość',
    'form.envoyer': 'Wyślij zapytanie',
    'form.note': 'Twoje dane posłużą wyłącznie do odpowiedzi na zapytanie.',

    'footer.alcool': 'Nadmierne spożycie alkoholu szkodzi zdrowiu.',
    'footer.credits': 'Autorzy zdjęć',
    'footer.credits.note': 'Zdjęcia poglądowe: nie przedstawiają produktów ani producentów z naszej selekcji.',
    'footer.credits.crop': 'zdjęcie wykadrowane',
    'footer.credits.cc0': 'Domena publiczna (CC0)',
  };

  /* Messages produits par le script, dans les deux langues. */
  const messages = {
    fr: {
      required: 'Ce champ est à remplir.',
      email: 'Indiquez une adresse e-mail valide, par exemple nom@societe.com.',
      invalid: 'Complétez les champs signalés pour envoyer la demande.',
      mailto: 'Votre messagerie s’ouvre avec la demande pré-remplie : il reste à l’envoyer.',
      sending: 'Envoi de la demande…',
      sent: 'Demande envoyée. Merci, nous revenons vers vous.',
      failed: 'La demande n’est pas partie. Réessayez, ou écrivez-nous à ' + CONTACT_EMAIL + '.',
      subject: 'Demande de catalogue',
    },
    pl: {
      required: 'Wypełnij to pole.',
      email: 'Podaj poprawny adres e-mail, na przykład imie@firma.pl.',
      invalid: 'Uzupełnij zaznaczone pola, aby wysłać zapytanie.',
      mailto: 'Otwiera się Twój program pocztowy z gotową wiadomością: wystarczy ją wysłać.',
      sending: 'Wysyłanie zapytania…',
      sent: 'Zapytanie wysłane. Dziękujemy, wkrótce odpowiemy.',
      failed: 'Zapytanie nie zostało wysłane. Spróbuj ponownie lub napisz na ' + CONTACT_EMAIL + '.',
      subject: 'Prośba o katalog',
    },
  };

  const root = document.documentElement;
  let lang = 'fr';

  /* ---------- Langue ---------- */
  const nodes = [...document.querySelectorAll('[data-i18n]')].map((el) => ({ el, key: el.dataset.i18n, fr: el.textContent }));
  const attrs = [...document.querySelectorAll('[data-i18n-attr]')].flatMap((el) =>
    el.dataset.i18nAttr.split(';').map((pair) => {
      const [attr, key] = pair.split(':');
      return { el, attr, key, fr: el.getAttribute(attr) };
    }));
  const metaDescription = document.querySelector('meta[name="description"]');
  const frMeta = { title: document.title, description: metaDescription.content };
  const langButtons = [...document.querySelectorAll('[data-lang]')];

  function setLang(next, remember) {
    lang = next === 'pl' ? 'pl' : 'fr';
    const toPl = lang === 'pl';
    root.lang = lang;
    for (const n of nodes) n.el.textContent = toPl && pl[n.key] !== undefined ? pl[n.key] : n.fr;
    for (const a of attrs) a.el.setAttribute(a.attr, toPl && pl[a.key] !== undefined ? pl[a.key] : a.fr);
    document.title = toPl ? pl['meta.title'] : frMeta.title;
    metaDescription.content = toPl ? pl['meta.description'] : frMeta.description;
    for (const b of langButtons) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    if (remember) {
      try { localStorage.setItem('aulna-lang', lang); } catch (e) { /* stockage indisponible */ }
    }
  }

  for (const b of langButtons) b.addEventListener('click', () => setLang(b.dataset.lang, true));

  let initial = new URLSearchParams(location.search).get('lang');
  if (!initial) {
    try { initial = localStorage.getItem('aulna-lang'); } catch (e) { /* stockage indisponible */ }
  }
  if (!initial && (navigator.language || '').toLowerCase().startsWith('pl')) initial = 'pl';
  if (initial === 'pl') setLang('pl', false);

  /* ---------- En-tête ---------- */
  const header = document.getElementById('entete');
  const toggle = header.querySelector('.menu-toggle');
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function setMenu(open) {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
  header.querySelector('.site-nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });

  /* ---------- Contact ---------- */
  for (const a of document.querySelectorAll('[data-contact-email]')) {
    a.href = 'mailto:' + CONTACT_EMAIL;
    a.textContent = CONTACT_EMAIL;
  }

  const form = document.getElementById('formulaire');
  const status = document.getElementById('form-status');

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle('is-error', Boolean(isError));
  }

  function fieldError(input) {
    const m = messages[lang];
    if (input.validity.valueMissing) return m.required;
    if (input.validity.typeMismatch) return m.email;
    return '';
  }

  function showError(input) {
    const text = fieldError(input);
    const id = input.id + '-erreur';
    let note = document.getElementById(id);
    if (!text) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      if (note) note.remove();
      return true;
    }
    if (!note) {
      note = document.createElement('p');
      note.id = id;
      note.className = 'field__error';
      input.after(note);
    }
    note.textContent = text;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', id);
    return false;
  }

  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) showError(e.target); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const m = messages[lang];
    const inputs = [...form.querySelectorAll('input, select, textarea')];
    const invalid = inputs.filter((input) => !showError(input));
    if (invalid.length) {
      setStatus(m.invalid, true);
      invalid[0].focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    const label = (id) => form.querySelector('label[for="' + id + '"]').textContent;
    const lines = [
      label('f-nom') + ' : ' + data.nom,
      label('f-societe') + ' : ' + data.societe,
      label('f-activite') + ' : ' + data.activite,
      label('f-pays') + ' : ' + (data.pays || '—'),
      label('f-email') + ' : ' + data.email,
      '',
      data.message || '',
    ];

    if (!FORM_ENDPOINT) {
      location.href = 'mailto:' + CONTACT_EMAIL
        + '?subject=' + encodeURIComponent(m.subject + ' — ' + data.societe)
        + '&body=' + encodeURIComponent(lines.join('\n'));
      setStatus(m.mailto, false);
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    setStatus(m.sending, false);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, langue: lang }),
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      form.reset();
      setStatus(m.sent, false);
    } catch (err) {
      setStatus(m.failed, true);
    } finally {
      button.disabled = false;
    }
  });
})();
