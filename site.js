const navigation = [
  ['home', 'Home', 'index.html'],
  ['lid-worden', 'Lid worden', 'lid-worden.html'],
  ['lessen', 'Lessen/Tennisschool', 'lessen.html'],
  ['competitie', 'Competitie', 'competitie.html'],
  ['kalender', 'Kalender', 'kalender.html'],
  ['sponsors', 'Sponsors', 'sponsors.html'],
  ['socials', 'Socials', 'socials.html'],
  ['documenten', 'Documenten', 'documenten.html'],
];

const icons = {
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  tennis: '<circle cx="12" cy="12" r="9"/><path d="M7 4.5a11 11 0 0 1 0 15m10-15a11 11 0 0 0 0 15"/>',
  padel: '<rect x="7" y="2.5" width="13" height="15" rx="6"/><path d="m9 16-5 5m7-3-4 4m4-15h.01m5 0h.01m-2.5 4h.01m2.5 3h.01m-5 0h.01"/>',
  cup: '<path d="M7 4h10v6a5 5 0 0 1-10 0V4Zm0 2H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4m-4 3v5m-4 0h8"/>',
  group: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m1-15a3 3 0 0 1 0 6m5 9v-2a5 5 0 0 0-4-5"/>',
  book: '<path d="M12 6v14m0-14c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/>',
  shield: '<path d="M12 22c5-3 8-6 8-10V5l-8-3-8 3v7c0 4 3 7 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  camera: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  facebook: '<path d="M14 21v-8h3l.5-4H14V7c0-1 .4-2 2-2h2V2.5L15 2c-3 0-5 1.8-5 5v2H7v4h3v8"/>',
  chat: '<path d="M21 11.5a9 9 0 0 1-13 8l-5 1 1-5a9 9 0 1 1 17-4Z"/><path d="M8 12h.01m4 0h.01m4 0h.01"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};

function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

const page = document.body.dataset.page;
const isLessonsPage = ['lessen', 'tennis', 'padel'].includes(page);
const hasSportTabs = isLessonsPage || page === 'lid-worden';
const email = 'info@soctennis.be';
const padelEmail = 'padel@soctennis.be';
const springTennisHref = 'https://www.tennisenpadelvlaanderen.be/evenement-item?eventId=118213&amp;clubId=2357';
const clubAddress = 'Bredabaan 1157, 2930 Brasschaat';
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clubAddress)}`;

const brand = `<a class="brand" href="index.html" aria-label="Koninklijke SOC Tennis & Padel, home">
  <img src="assets/logo-soc-blauw.png" alt="" width="150" height="150">
</a>`;

document.querySelector('#site-header').innerHTML = `
  <div class="topbar wrap">
    ${brand}
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="hoofdnavigatie">${icon('menu')} <span>Menu</span></button>
    <nav id="hoofdnavigatie" class="main-nav" aria-label="Hoofdnavigatie">
      <div class="nav-pages">
        ${navigation.map(([id, label, href]) => `<a href="${href}"${(id === page || (id === 'lessen' && isLessonsPage)) ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
      </div>
      <div class="nav-actions">
        <a class="nav-action" href="https://www.tennisenpadelvlaanderen.be/nl/clubdashboard/reserveer-een-terrein?clubId=2357" target="_blank" rel="noopener" aria-label="Veld reserveren (opent in een nieuw tabblad)">Veld reserveren ${icon('diagonal', 15)}</a>
        <a class="nav-contact" href="contact.html"${page === 'contact' ? ' aria-current="page"' : ''}>Contact & Wie is wie ${icon('diagonal', 15)}</a>
      </div>
    </nav>
  </div>`;

document.querySelector('#site-footer').innerHTML = `
  <div class="wrap footer-bottom">
    <a href="${mapUrl}" target="_blank" rel="noopener">${icon('pin', 14)} <span>${clubAddress}</span></a>
    <a href="mailto:${email}">${icon('mail', 14)} <span>${email}</span></a>
    <span class="footer-copyright">© Koninklijke SOC Tennis & Padel</span>
  </div>`;

const menu = document.querySelector('.menu-button');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.innerHTML = `${icon(open ? 'close' : 'menu')} <span>${open ? 'Sluiten' : 'Menu'}</span>`;
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia('(min-width: 1141px)').addEventListener('change', ({ matches }) => {
  if (matches) setMenu(false);
});

const badge = (label, tone = 'brand') => `<span class="badge ${tone}">${label}</span>`;
const tileIcon = (name, tone = 'brand') => `<span class="tile-icon ${tone}">${icon(name, 23)}</span>`;
const button = (label, href, variant = 'primary', arrow = 'arrow') =>
  `<a class="button ${variant}" href="${href}">${label} ${icon(arrow, 17)}</a>`;
const textLink = (label, href) => `<a class="text-link" href="${href}">${label} ${icon('arrow', 17)}</a>`;
const heading = (label, title, description) => `<div class="page-heading"><p class="eyebrow">${label}</p><h1>${title}</h1><p class="intro">${description}</p></div>`;
const pageLayout = (label, title, description, body, className = '') =>
  `<div class="wrap inner-page ${className}">${heading(label, title, description)}${body}</div>`;
const note = (text) => `<p class="content-note">${text}</p>`;
const callout = (title, description, action, light = false) => `
  <section class="callout${light ? ' callout-light' : ''}">
    <div><h2>${title}</h2>${description ? `<p>${description}</p>` : ''}</div>${action}
  </section>`;

function storyImage(position) {
  return `<span class="story-image image-${position}" aria-hidden="true"></span>`;
}

function home() {
  const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());
  const upcoming = events
    .filter(([, , , date]) => date >= today)
    .sort(([, , , firstDate], [, , , secondDate]) => firstDate.localeCompare(secondDate))
    .slice(0, 3);

  const features = [
    ['tennis', 'brand', 'Tennislessen', 'Van kids-tennis tot competitie. Ontdek de lessenreeksen, trainers en richtprijzen.', 'lessen.html#tennis'],
    ['padel', 'brand', 'Padellessen', 'Leer de basis, train in groep of scherp je techniek aan met een padelcoach.', 'lessen.html#padel'],
    ['cup', 'clay', 'Competitie & Tornooien', 'Speel mee in een interclubploeg of schrijf je in voor een tornooi.', 'competitie.html'],
  ];
  return `
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow hero-location">${icon('pin', 16)} Brasschaat</p>
          <h1>Welkom bij Koninklijke<br class="desktop-break"> SOC Tennis & Padel.</h1>
          <p>Al decennialang een plek voor sport, plezier en competitie. Ontdek onze gravelterreinen, padelvelden en het gezellige clubhuis.</p>
          <div class="actions">${button('Bekijk lessen & aanbod', '#aanbod', 'outline')}${button('Wie is wie & Contact', 'contact.html', 'outline', 'diagonal')}</div>
        </div>
        <aside class="club-stats" aria-label="Onze club in cijfers">
          <h2>${icon('group', 19)} Onze club in cijfers</h2>
          <dl>
            <div class="ace-card">
              <dt>Verlichte gravelterreinen</dt>
              <dd>
                <button class="ace-trigger" type="button" aria-label="5 verlichte gravelterreinen">5</button>
                <span class="ace-ball" aria-hidden="true">${icon('tennis', 19)}</span>
                <span class="ace-message" role="status"></span>
              </dd>
            </div>
            <div><dt>Verlichte outdoor padelvelden</dt><dd>2</dd></div>
            <div><dt>Leden & jeugdspelers</dt><dd>350+</dd></div>
            <div><dt>Interclubploegen</dt><dd>15+</dd></div>
          </dl>
        </aside>
      </div>
    </section>
    <section id="aanbod" class="wrap feature-grid" aria-label="Lessen en competitie">
      ${features.map(([symbol, tone, title, description, href]) => `
        <a class="card feature-card" href="${href}">
          <div class="feature-top">${tileIcon(symbol, tone)}<span class="card-arrow">${icon('diagonal', 19)}</span></div>
          <h2>${title}</h2><p>${description}</p>
        </a>`).join('')}
    </section>
    <section class="wrap home-news">
      <div class="section-heading"><h2>Eerstvolgende activiteiten</h2>${textLink('Bekijk de clubkalender', 'kalender.html')}</div>
      ${upcoming.length ? `
        <div class="grid three">
          ${upcoming.map(([category, , , date, title, details]) => `
            <article class="card story-card">
              <div class="story-copy">
                ${badge(filters.find(([id]) => id === category)[1])}
                <h3>${title}</h3>
                <p>${details} ${date.slice(0, 4)}</p>
              </div>
            </article>`).join('')}
        </div>` : note('Er staan geen komende activiteiten in de clubkalender.')}
    </section>
    <div class="wrap home-cta">${callout('Zin om eens een balletje te slaan?', 'Neem contact op met de club of kom langs in het clubhuis om de sfeer te proeven.', button('Contacteer ons', 'contact.html', 'on-brand'))}</div>`;
}

function tennis() {
  const seasons = [
    ['Voorjaar', 'brand', 'Lentelessen 2027 (9 weken)', 'Van april tot juni op onze gravelterreinen.', springTennisHref],
    ['Zomer', 'clay', 'Zomerstages & kampen', 'Jeugdstages in juli en augustus, met tennis en sportieve spelletjes.', 'https://www.tennisenpadelvlaanderen.be/nl/clubdashboard/club-evenementen?clubId=2357'],
    ['Winter', 'neutral', 'Winterlessen 2026-2027 (volzet)', 'Van september tot maart, met vaste trainingsmomenten voor jeugd en volwassenen.'],
  ];
  const rates = [
    ['Jeugd van 4–5 jaar (geboren in 2022–2023)', '€ 90'],
    ['Jeugd vanaf 6 jaar (geboren in 2021 of eerder)', '€ 110'],
    ['Volwassenen', 'Afhankelijk van groepsgrootte'],
  ];
  const coaches = [
    ['TG', 'brand', 'Tom Geens', 'Hoofdtrainer - Instructeur tennis'],
    ['WV', 'neutral', 'Wannes Verbist', 'Tennistrainer - Initiator Tennis'],
    ['DP', 'neutral', 'Demi Paelinckx', 'Tennistrainer - Initiator Tennis'],
    ['GV', 'neutral', 'Gijs Verbist', 'Tennistrainer - Aspirant-Initiator Tennis'],
    ['MV', 'neutral', 'Maxim Verhaert', 'Tennistrainer - Initiator Tennis'],
    ['DS', 'neutral', 'Dirk Samsom', 'Tennistrainer'],
    ['HVH', 'neutral', 'Hans Van Hasselt', 'Tennistrainer'],
    ['TV', 'neutral', 'Thibaut Vercauteren', 'Tennistrainer'],
    ['MS', 'neutral', 'Maxime Samsom', 'Tennistrainer - Initiator Tennis'],
    ['LS', 'neutral', 'Lotte Segers', 'Tennistrainer - Initiator Tennis'],
    ['NS', 'neutral', 'Nora Segers', 'Tennistrainer - Initiator Tennis'],
    ['CDB', 'neutral', 'Christophe De Beleyr', 'Tennistrainer - Initiator Tennis'],
    ['AM', 'neutral', 'Annemie Maes', 'Tennistrainer - Initiator Tennis'],
    ['AG', 'neutral', 'Arthur Geens', 'Tennistrainer - Initiator Tennis'],
    ['MS', 'neutral', 'Maarten Suys', 'Tennistrainer - Start2Coach Tennis'],
    ['OJ', 'neutral', 'Olivier Janssens', 'Tennistrainer - Start2Coach Tennis'],
    ['YC', 'neutral', 'Yaro Christiaensen', 'Tennistrainer - Start2Coach Tennis'],
    ['NV', 'neutral', 'Nio Verdickt', 'Tennistrainer - Start2Coach Tennis'],
    ['JG', 'neutral', 'Jules Geens', 'Tennistrainer'],
    ['MC', 'neutral', 'Maxim Cornelissens', 'Tennistrainer'],
  ];
  return `
    <div class="page-heading">
      <h2 class="section-title">Tennislessen op SOC</h2>
      <p class="intro">Van je eerste opslag tot wedstrijdtraining. Ontdek het lesaanbod voor kinderen, jongeren en volwassenen.</p>
    </div>
    <div class="grid three">
      ${seasons.map(([label, tone, title, description, href]) => `
        <article class="card info-card">
          ${badge(label, tone)}<h2>${title}</h2><p>${description}</p>
          ${href ? `<p>Voor meer informatie verwijzen we u graag door naar <a class="text-link" href="${href}" target="_blank" rel="noopener" aria-label="Tennis en Padel Vlaanderen: ${title} (opent in een nieuw tabblad)">Tennis en Padel Vlaanderen</a>.</p>` : ''}
        </article>`).join('')}
    </div>
    <section class="card table-card section-gap">
      <h2 id="tennis-tarieven">Overzicht & richtprijzen</h2>
      <div class="table-scroll" tabindex="0" role="region" aria-labelledby="tennis-tarieven">
        <table>
          <thead><tr><th scope="col">Doelgroep</th><th scope="col">Prijs</th></tr></thead>
          <tbody>${rates.map(([group, price]) => `<tr><th scope="row">${group}</th><td>${price}</td></tr>`).join('')}</tbody>
        </table>
      </div>
      <p class="table-note">Bij de lesplanning houden we zoveel mogelijk rekening met de opgegeven gegevens en voorkeuren. We stemmen die af op de praktische organisatie en de beschikbare lesmomenten, zodat alles binnen de totale lesplanning past.</p>
    </section>
    <section class="section-gap">
      <h2 class="section-title">Onze tennistrainers onder leiding van Tom Geens</h2>
      <div class="grid three">${coaches.map(([initials, tone, name, role]) => `<article class="card person-card"><span class="avatar ${tone}" aria-hidden="true">${initials}</span><div><h3>${name}</h3><p>${role}</p></div></article>`).join('')}</div>
    </section>
    ${callout('Interesse in tennisles?', 'Vraag naar de actuele reeksen en inschrijfmogelijkheden.', button('Vraag naar tennislessen', 'contact.html#tennis'), true)}`;
}

function padel() {
  return `
    <div class="page-heading">
      <h2 class="section-title">Padellessen op SOC</h2>
      <p class="intro">Wil je padelles volgen? Mail ons je interesse. We bekijken of je bij een groep kunt aansluiten of hoe we een les voor jou kunnen organiseren.</p>
    </div>
    <div class="grid three">
      <article class="card info-card lesson-card">
        <h2>Groepsles of privéles</h2>
        <p>We kijken eerst of er plek is in een bestaande groep. Zijn er genoeg geïnteresseerden, dan kunnen we een nieuwe groep vormen. Privéles is ook mogelijk.</p>
      </article>
      <article class="card info-card lesson-card">
        <h2>Prijs per les</h2>
        <p class="price">€ 60 per les</p>
        <p>De deelnemers delen dat bedrag. Met vier spelers betaal je bijvoorbeeld € 15 per persoon.</p>
      </article>
      <article class="card info-card lesson-card">
        <h2>Afspreken via WhatsApp</h2>
        <p>Zodra de groep gevormd is, maken we een WhatsApp-groep aan met de spelers en de padeltrainer. Daar kunnen jullie de lesmomenten afspreken.</p>
      </article>
    </div>
    ${callout('Aanmelden voor padelles', 'Vermeld je telefoonnummer in je e-mail, zodat we je makkelijk aan de WhatsApp-groep kunnen toevoegen.', button(padelEmail, `mailto:${padelEmail}?subject=Interesse%20in%20padelles`, 'primary', 'mail'), true)}`;
}

function selectedSport() {
  const hash = window.location.hash.slice(1);
  if (hash === 'tennis' || hash === 'padel') return hash;
  return page === 'padel' ? 'padel' : 'tennis';
}

function sportTabs(tennisContent, padelContent) {
  const sports = [['tennis', 'Tennis', tennisContent], ['padel', 'Padel', padelContent]];
  const selected = selectedSport();
  return `
    <div class="control-group" role="tablist" aria-label="Sport">
      ${sports.map(([id, label]) => `<button id="tab-${id}" type="button" value="${id}" role="tab" aria-controls="paneel-${id}" aria-selected="${id === selected}" tabindex="${id === selected ? 0 : -1}">${label}</button>`).join('')}
    </div>
    ${sports.map(([id, , render]) => `
      <section id="paneel-${id}" role="tabpanel" aria-labelledby="tab-${id}" tabindex="0"${id === selected ? '' : ' hidden'}>
        ${render()}
      </section>`).join('')}`;
}

function lessons() {
  return pageLayout('Tennis & padel', 'Lessen & Tennisschool', 'Bekijk het lesaanbod en de inschrijfmogelijkheden voor tennis en padel.', sportTabs(tennis, padel));
}

const interclub = [
  ['Tennis', 'clay', 'Dames', 'Onze 2 damesploegen verdedigen de clubkleuren op de tennisbaan.'],
  ['Tennis', 'brand', 'Heren', 'Met 11 herenploegen is SOC goed vertegenwoordigd in de tennisinterclub.'],
  ['Tennis', 'neutral', 'Gemengd', 'In 2 gemengde ploegen spelen dames en heren samen voor SOC.'],
  ['Tennis', 'brand', 'Jeugdploegen', 'Onze jeugdspelers komen voor SOC uit in de tennisinterclub.'],
  ['Padel', 'brand', 'Padel heren', 'Onze 4 herenploegen nemen het op de padelbaan op tegen spelers van andere clubs.'],
];

function competition() {
  const tournaments = events
    .filter(([, , , , , , type]) => type === 'tornooien')
    .map(([category, , , , title, dateRange]) => [
      filters.find(([id]) => id === category)[1], 'brand', title, dateRange,
    ]);
  const interclubLink = `<a class="button primary" href="https://www.tennisenpadelvlaanderen.be/nl/clubdashboard/interclub?clubId=2357" target="_blank" rel="noopener" aria-label="Tennis en Padel Vlaanderen (opent in een nieuw tabblad)">Tennis en Padel Vlaanderen ${icon('diagonal', 17)}</a>`;
  const panels = [
    ['interclub', 'Interclub', interclub, callout('Bekijk de interclubkalender', '', interclubLink, true)],
    ['tornooien', 'Tornooien', tournaments, callout('Tornooien in de clubkalender', '', button('Bekijk de clubkalender', 'kalender.html#tornooien'), true)],
  ];
  return pageLayout('Competitie', 'Interclub & Tornooien', 'Speel in een interclubploeg of doe mee aan een tornooi bij Koninklijke SOC.', `
    <div class="control-group" role="tablist" aria-label="Competitieonderdeel">
      ${panels.map(([id, label], index) => `<button id="tab-${id}" type="button" role="tab" aria-controls="paneel-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${label}</button>`).join('')}
    </div>
    ${panels.map(([id, , cards, calendarCallout], index) => `
      <section id="paneel-${id}" role="tabpanel" aria-labelledby="tab-${id}" tabindex="0"${index ? ' hidden' : ''}>
        <div class="grid ${cards.length === 4 ? 'four' : 'three'}">
          ${cards.map(([label, tone, title, description]) => `<article class="card info-card">${badge(label, tone)}<h2>${title}</h2><p>${description}</p></article>`).join('')}
        </div>
        ${calendarCallout}
      </section>`).join('')}`);
}

const filters = [['alles', 'Alles'], ['tennis', 'Tennis'], ['padel', 'Padel'], ['tornooien', 'Tornooien'], ['sociaal', 'Feest/Sociaal']];
const events = [
  ['sociaal', 'JAN', '10', '2027-01-10', 'Algemene vergadering + nieuwjaarsreceptie', '10 januari', '', false],
  ['padel', 'MRT', '12', '2027-03-12', 'Start padelinterclub', '12 maart', '', false],
  ['padel', 'MRT', '22', '2027-03-22', '9e Padeltornooi', '22 maart-27 maart', 'tornooien'],
  ['tennis', 'APR', '05', '2027-04-05', 'Paaskamp 2027', '5 april-9 april', '', 'https://www.tennisenpadelvlaanderen.be/evenement-item?eventId=118210&amp;clubId=2357'],
  ['tennis', 'APR', '05', '2027-04-05', 'Volwassenstage april 2027', '5 april-9 april', '', 'https://www.tennisenpadelvlaanderen.be/evenement-item?eventId=118248&amp;clubId=2357'],
  ['tennis', 'APR', '09', '2027-04-09', 'Tennis Fundays Kids SOC 2027', '9 april', 'tornooien'],
  ['tennis', 'APR', '12', '2027-04-12', 'Lentelessen tennis 2027', '12 april-30 juni', '', springTennisHref],
  ['tennis', 'APR', '16', '2027-04-16', 'Start tennisinterclub', '16 april', '', false],
  ['tennis', 'JUL', '05', '2027-07-05', 'Zomerkamp juli 2027', '5 juli-9 juli', '', 'https://www.tennisenpadelvlaanderen.be/evenement-item?eventId=118211&amp;clubId=2357'],
  ['tennis', 'JUL', '16', '2027-07-16', 'Enkeltornooi 2027 KON SOC Tennis', '16 juli-25 juli', 'tornooien'],
  ['padel', 'JUL', '19', '2027-07-19', '10e padeltornooi', '19 juli-24 juli', 'tornooien'],
  ['tennis', 'JUL', '30', '2027-07-30', 'Dubbeltornooi 2027 KON SOC Tennis', '30 juli-8 augustus', 'tornooien'],
  ['tennis', 'AUG', '11', '2027-08-11', 'Jeugdtornooi Small 2027 KON SOC Tennis', '11 augustus-14 augustus', 'tornooien'],
  ['tennis', 'AUG', '23', '2027-08-23', 'Zomerkamp augustus 2027', '23 augustus-27 augustus', '', 'https://www.tennisenpadelvlaanderen.be/evenement-item?eventId=118212&amp;clubId=2357'],
  ['tennis', 'AUG', '25', '2027-08-25', 'Dubbel Tornooi Small 2027 KON SOC Tennis', '25 augustus-29 augustus', 'tornooien'],
  ['tennis', 'AUG', '27', '2027-08-27', 'One Point Slam', '27 augustus'],
];

function calendar() {
  return pageLayout('Agenda', 'Clubkalender', 'Bekijk de lessen, interclub en andere clubactiviteiten van 2027.', `
    <div class="control-group" role="group" aria-label="Filter op categorie">
      ${filters.map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="${id === 'alles'}">${label}</button>`).join('')}
    </div>
    <p id="event-status" class="visually-hidden" role="status"></p>
    <p id="event-empty" class="content-note" hidden>Er staan geen activiteiten in deze categorie.</p>
    <ul id="event-list" class="event-list">
      ${events.map(([id, month, day, date, title, details, type = '', registrationUrl]) => `
        <li class="card event-card" data-category="${id}" data-event-type="${type}">
          <time class="date-block" datetime="${date}"><span>${month}</span><strong>${day}</strong></time>
          <div><span class="badge">${filters.find(([filter]) => filter === id)[1]}</span><h2>${title}</h2><p>${details}</p></div>
          ${registrationUrl === false ? '' : registrationUrl
            ? `<a class="button subtle" href="${registrationUrl}" target="_blank" rel="noopener" aria-label="Inschrijven voor ${title} (opent in een nieuw tabblad)">Inschrijven</a>`
            : `<button class="button subtle" type="button" disabled aria-label="Inschrijven voor ${title} (link volgt)">Inschrijven</button>`}
        </li>`).join('')}
    </ul>
    <button id="event-toggle" class="button subtle" type="button" aria-controls="event-list" aria-expanded="false" hidden>Toon alle activiteiten</button>`, 'narrow');
}

function sponsors() {
  const courts = [
    ['Terrein 1 Partner', 'Gravel Center Court'],
    ['Terrein 2 Partner', 'Bouw & renovatie'],
    ['Padel Court 1', 'Sport & gezondheid'],
    ['Padel Court 2', 'Lokale ondernemer'],
  ];
  const supporters = ['Sportwinkel Pro', 'Bakkerij De Molen', 'Kinesitherapie Actief', 'Bistro ’t Park', 'Optiek De Vries'];
  return pageLayout('Onze sponsors', 'Samen sterk dankzij onze partners', 'Dankzij onze sponsors kan de club investeren in jeugdwerking, infrastructuur en clubactiviteiten.', `
    <section class="sponsor-group">
      <h2>Hoofdsponsors</h2>
      <div class="grid two">
        <article class="card sponsor-card featured">${tileIcon('cup', 'clay')}<h3>Jouw hoofdsponsor</h3><p>Partner club & jeugd</p></article>
        <article class="card sponsor-card featured">${tileIcon('group', 'brand')}<h3>Partner Mobiliteit</h3><p>Hoofdsponsor interclub</p></article>
      </div>
    </section>
    <section class="sponsor-group">
      <h2>Baansponsors</h2>
      <div class="grid four">${courts.map(([name, detail]) => `<article class="card sponsor-card"><h3>${name}</h3><p>${detail}</p></article>`).join('')}</div>
    </section>
    <section class="sponsor-group">
      <h2>Partners & sympathisanten</h2>
      <ul class="partner-list">${supporters.map((name) => `<li>${name}</li>`).join('')}</ul>
      ${note('Deze pagina toont voorbeeldsponsors uit de mockup.')}
    </section>
    ${callout('Partner worden?', 'Neem contact op om de sponsormogelijkheden te bespreken.', button('Contacteer de club', 'contact.html#sponsoring'), true)}`, 'sponsors-page');
}

function socials() {
  const channels = [
    ['facebook', 'brand', 'Facebook', '@soctennispadelclub', 'https://www.facebook.com/soctennispadelclub'],
    ['camera', 'clay', 'Instagram', '@soc.tennispadel', 'https://www.instagram.com/soc.tennispadel/'],
    ['chat', 'brand', 'WhatsApp-community', 'Updates voor leden', 'https://chat.whatsapp.com/LJ12AUkd8ZC9lfchtA4Hci'],
  ];
  const posts = [
    ['tennis', 'Tennis op gravel', 'Tennis'],
    ['padel', 'Samen op de padelbaan', 'Padel'],
    ['club', 'Gezelligheid op het clubterras', 'Clubleven'],
    ['youth', 'Jeugdkampen', 'Tennis'],
  ];
  return pageLayout('Blijf op de hoogte', 'Volg Koninklijke SOC online', 'Clubnieuws, sfeerbeelden en updates van de club.', `
    <div class="grid three">
      ${channels.map(([symbol, tone, name, handle, href]) => `
        <a class="card person-card social-link" href="${href}" target="_blank" rel="noopener" aria-label="${name} (opent in een nieuw tabblad)">
          ${tileIcon(symbol, tone)}<div><h2>${name}</h2><p>${handle}</p></div>${icon('diagonal', 17)}
        </a>`).join('')}
    </div>
    <section class="section-gap">
      <h2 class="section-title">Sfeerbeelden</h2>
      <div class="grid two social-gallery">${posts.map(([position, title, label]) => `<article class="card story-card">${storyImage(position)}<div class="story-copy">${badge(label)}<h3>${title}</h3></div></article>`).join('')}</div>
    </section>`);
}

function documents() {
  const items = [
    ['SOC Folder 2026'],
    ['SOC Winterfolder 2026-27', 'soc-winterfolder-2026-27.pdf'],
    ['SOC Tennis Reglement 2026', 'soc-tennis-reglement-2026.pdf'],
    ['Aanvraag accommodatie', 'aanvraag-accommodatie.pdf'],
    ['Toetredingsformulier Bezoekend lid', 'toetredingsformulier-bezoekend-lid.pdf'],
    ['Privacy Verklaring', 'privacy-verklaring.pdf'],
  ];
  return pageLayout('Downloads & info', 'Clubdocumenten', 'Reglementen, formulieren en praktische clubinformatie op één plek.', `
    <div class="card document-card document-list">
      <ul>${items.map(([name, file]) => `
        <li>
          <strong>${name}</strong>
          ${file ? `<a class="button subtle" href="assets/${file}" download aria-label="Download ${name} (pdf)">${icon('download', 16)} <span>Download</span></a>` : ''}
        </li>`).join('')}</ul>
    </div>
    <section class="card info-card section-gap" aria-labelledby="document-info-heading">
      <h2 id="document-info-heading">Handleidingen</h2>
      <p>Deze video toont stap voor stap hoe je lid wordt van Koninklijke SOC Tennis &amp; Padel via Tennis en Padel Vlaanderen. Nog vragen? ${textLink('Contacteer de secretaris', 'contact.html#secretariaat')}</p>
      <iframe class="guide-video"
        src="https://www.youtube-nocookie.com/embed/tVp85k3K3tE"
        title="Videohandleiding"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="encrypted-media; picture-in-picture; web-share"
        allowfullscreen></iframe>
      <p><a class="text-link" href="https://www.youtube.com/watch?v=tVp85k3K3tE" target="_blank" rel="noopener" aria-label="Bekijk op YouTube (opent in een nieuw tabblad)">Bekijk op YouTube ${icon('diagonal', 15)}</a></p>
    </section>`, 'narrow');
}

const youthComboMembership = ['Combi jeugd 12 t.e.m. 17 jaar (tennis & padel)', '01/01/2010 – 31/12/2015', '1', 150];
const adultComboMembership = ['Combi volwassenen (tennis & padel)', '01/01/1930 – 31/12/2009', '1', 280];
const familyComboMembership = ['Combi-familieabonnement (tennis & padel)', '01/01/1930 – 31/12/2009', '3–99', 950];

function tennisMemberships() {
  return membershipRates('Tennis', 1, [
    ['Tennis jeugd t.e.m. 8 jaar', '01/01/2019 – 31/12/2024', '1', 35],
    ['Tennis jeugd 9 t.e.m. 11 jaar', '01/01/2016 – 31/12/2018', '1', 55],
    youthComboMembership,
    ['Tennis jeugd 12 t.e.m. 17 jaar', '01/01/2010 – 31/12/2015', '1', 85],
    adultComboMembership,
    ['Tennis volwassenen (vanaf 18 jaar)', '01/01/1930 – 31/12/2009', '1', 160],
    familyComboMembership,
    ['Familieabonnement tennis', '01/01/1930 – 31/12/2024', '3–99', 445],
  ]);
}

function padelMemberships() {
  return membershipRates('Padel', 2, [
    ['Padel jeugd t.e.m. 8 jaar', '01/01/2019 – 31/12/2024', '1', 50],
    ['Padel jeugd 9 t.e.m. 11 jaar', '01/01/2016 – 31/12/2018', '1', 75],
    youthComboMembership,
    ['Padel jeugd 12 t.e.m. 17 jaar', '01/01/2010 – 31/12/2015', '1', 105],
    adultComboMembership,
    ['Padel volwassenen (vanaf 18 jaar)', '01/01/1930 – 31/12/2009', '1', 210],
    familyComboMembership,
    ['Familieabonnement padel', '01/01/1930 – 31/12/2024', '3–99', 550],
  ]);
}

function membershipRates(sport, sportId, rates) {
  const headingId = `${sport.toLowerCase()}-membership-rates`;
  return `
    <section class="card table-card membership-rates">
      <h2 id="${headingId}">${sport}lidmaatschappen seizoen 2027</h2>
      <div class="table-scroll" tabindex="0" role="region" aria-labelledby="${headingId}">
        <table>
          <thead><tr><th scope="col">Lidmaatschap</th><th scope="col">Geboortedatum</th><th scope="col">Aantal leden</th><th scope="col">Prijs</th></tr></thead>
          <tbody>${rates.map(([name, birthDates, members, price]) => `
            <tr><th scope="row">${name}</th><td>${birthDates}</td><td>${members}</td><td>€ ${price}</td></tr>`).join('')}</tbody>
        </table>
      </div>
    </section>
    <div class="actions">
      <a class="button primary" href="https://www.tennisenpadelvlaanderen.be/clubdashboard/abonnementen?clubId=2357&amp;sportId=${sportId}" target="_blank" rel="noopener" aria-label="Inschrijven voor ${sport} (opent in een nieuw tabblad)">Inschrijven ${icon('diagonal', 17)}</a>
      ${button('Bekijk de videohandleiding', 'documenten.html#document-info-heading')}
    </div>`;
}

function membership() {
  return pageLayout('Lidmaatschap', 'Lid worden', 'Bekijk de abonnementen voor tennis en padel bij Koninklijke SOC.', `
    ${sportTabs(tennisMemberships, padelMemberships)}
    <p class="content-note">Vragen over lidmaatschap? ${textLink('Contacteer het secretariaat', 'contact.html#secretariaat')}</p>`, 'narrow');
}

function contact() {
  const people = [
    ['Kathleen Vertommen', 'Voorzitter', ['Algemene aangelegenheden en coördinatie', 'Gemeente', 'Contracten', 'Sponsoring', 'Jeugdwerking']],
    ['Florence ‘Flo’ Cornelis', 'Secretaris', ['Communicatie', 'PR & sociale media', 'Tennis Vlaanderen & sportongevallen', 'Events', 'Sponsoring']],
    ['Christine ‘Toet’ Koevoets', 'Penningmeester', ['Infrastructuur']],
    ['Filip ‘Flap’ Cornelissens', 'Bestuurder'],
    ['Bart Goetschalckx', 'Ondervoorzitter', ['Sportraad', 'Verantwoordelijke interclub & tornooien tennis', 'Jeugdwerking', 'Events', 'Sponsoring']],
    ['Gijs Verbist', 'Bestuurder', ['Verantwoordelijke interclub & tornooien padel', 'Jeugd', 'Events']],
    ['Alex Roks', 'Bestuurder', ['IT & technische ondersteuning', 'Infrastructuur']],
    ['Tom Geens', 'Verantwoordelijke tennisschool', ['Jeugdwerking']],
  ];
  const roles = [
    ['bestuur', 'group', 'brand', 'Bestuur', 'Voor vragen aan het clubbestuur.', email],
    ['secretariaat', 'mail', 'brand', 'Secretariaat', 'Voor algemene clubvragen, lidmaatschap en administratie.', 'secretaris@soctennis.be'],
    ['tennis', 'tennis', 'brand', 'Tennisopleiding', 'Voor lessen, stages en inschrijvingen.', 'tennisschool@soctennis.be'],
    ['padel', 'padel', 'brand', 'Padelcoördinatie', 'Voor initiaties, lessenreeksen en privétraining.', padelEmail],
    ['competitie', 'cup', 'clay', 'Interclub & tornooien', 'Voor vragen over ploegen, tornooien of deelname.', email],
    ['sponsoring', 'group', 'neutral', 'Sponsoring', 'Voor samenwerkingen met de club.', email],
  ];
  return pageLayout('Contact', 'Contact & Wie is wie', 'Vind bij wie je terechtkan voor lessen, lidmaatschap, competitie of sponsoring.', `
    <div class="contact-grid">
      <section>
        <h2 class="section-title">Contact per onderwerp</h2>
        <div class="contact-list">${roles.map(([id, symbol, tone, title, detail, address]) => `
          <article id="${id}" class="card contact-card">
            ${tileIcon(symbol, tone)}
            <div><h3>${title}</h3><p>${detail}</p><a class="text-link" href="mailto:${address}?subject=${encodeURIComponent(title)}">${address} ${icon('diagonal', 15)}</a></div>
          </article>`).join('')}</div>
      </section>
      <aside class="visit-card">
        ${tileIcon('pin', 'brand')}
        <h2>Kom langs bij SOC</h2>
        <p><a href="${mapUrl}" target="_blank" rel="noopener">${clubAddress}</a></p>
        <a class="button subtle" href="${mapUrl}" target="_blank" rel="noopener">Bekijk op de kaart ${icon('diagonal', 17)}</a>
      </aside>
    </div>
    <section class="section-gap" aria-labelledby="team-heading">
      <h2 id="team-heading" class="section-title">Wie is wie</h2>
      <div class="grid three">
        ${people.map(([name, role, duties = []]) => `
          <article class="card info-card">
            <h3>${name}</h3>
            ${role ? `<p><strong>${role}</strong></p>` : ''}
            ${duties.length ? `<ul class="profile-duties">${duties.map((duty) => `<li>${duty}</li>`).join('')}</ul>` : ''}
          </article>`).join('')}
      </div>
    </section>`);
}

const views = { home, lessen: lessons, tennis: lessons, padel: lessons, competitie: competition, kalender: calendar, sponsors, socials, documenten: documents, 'lid-worden': membership, contact };
document.querySelector('#inhoud').innerHTML = views[page]();

if (page === 'home') {
  const aceCard = document.querySelector('.ace-card');
  const aceTrigger = aceCard.querySelector('.ace-trigger');
  const aceMessage = aceCard.querySelector('.ace-message');
  let aceClicks = 0;

  aceTrigger.addEventListener('click', () => {
    if (aceCard.classList.contains('is-playing')) return;
    aceClicks += 1;
    if (aceClicks < 3) return;

    aceClicks = 0;
    aceCard.classList.add('is-playing');
    aceMessage.textContent = 'Ace!';
    window.setTimeout(() => {
      aceCard.classList.remove('is-playing');
      aceMessage.textContent = '';
    }, 1700);
  });
}

if (page === 'competitie' || hasSportTabs) {
  const tabs = [...document.querySelectorAll('[role="tab"]')];

  function activateTab(active, updateHash = false) {
    for (const tab of tabs) {
      const selected = tab === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    }
    if (updateHash && hasSportTabs) history.replaceState(null, '', `#${active.value}`);
  }

  if (hasSportTabs) {
    window.addEventListener('hashchange', () => activateTab(tabs.find((tab) => tab.value === selectedSport())));
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => activateTab(tab, true));
    tab.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(tab);
      const targets = {
        ArrowLeft: tabs[(index - 1 + tabs.length) % tabs.length],
        ArrowRight: tabs[(index + 1) % tabs.length],
        Home: tabs[0],
        End: tabs.at(-1),
      };
      const target = targets[event.key];
      if (!target) return;
      event.preventDefault();
      activateTab(target, true);
      target.focus();
    });
  }
}

if (page === 'kalender') {
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const eventCards = [...document.querySelectorAll('[data-category]')];
  const eventToggle = document.querySelector('#event-toggle');
  const eventStatus = document.querySelector('#event-status');
  const eventEmpty = document.querySelector('#event-empty');
  const eventLimit = 5;
  let activeFilter = 'alles';
  let showAll = false;

  function updateEvents() {
    let count = 0;
    for (const card of eventCards) {
      const matchesFilter = activeFilter === 'alles' || card.dataset.category === activeFilter || card.dataset.eventType === activeFilter;
      if (matchesFilter) count++;
      card.hidden = !matchesFilter || (!showAll && count > eventLimit);
    }

    const visibleCount = showAll ? count : Math.min(count, eventLimit);
    eventStatus.textContent = visibleCount < count
      ? `${visibleCount} van ${count} activiteiten`
      : `${count} ${count === 1 ? 'activiteit' : 'activiteiten'}`;
    eventEmpty.hidden = count !== 0;
    eventToggle.hidden = count <= eventLimit;
    eventToggle.setAttribute('aria-expanded', String(showAll && !eventToggle.hidden));
    eventToggle.textContent = showAll ? 'Toon minder activiteiten' : 'Toon alle activiteiten';
  }

  function applyFilter(filter) {
    if (filter !== activeFilter) showAll = false;
    activeFilter = filter;
    for (const control of filterButtons) {
      control.setAttribute('aria-pressed', String(control.dataset.filter === activeFilter));
    }
    updateEvents();
  }

  eventToggle.addEventListener('click', () => {
    showAll = !showAll;
    updateEvents();
  });

  function filterFromHash() {
    const category = window.location.hash.slice(1);
    applyFilter(filters.some(([id]) => id === category) ? category : 'alles');
  }

  for (const control of filterButtons) {
    control.addEventListener('click', () => {
      const category = control.dataset.filter;
      history.replaceState(null, '', category === 'alles' ? window.location.href.split('#')[0] : `#${category}`);
      applyFilter(category);
    });
  }
  window.addEventListener('hashchange', filterFromHash);
  filterFromHash();
} else if (window.location.hash) {
  document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
}
