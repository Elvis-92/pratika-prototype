Failed to create stream fd: Operation not permitted
Failed to create stream fd: Operation not permitted
Failed to create stream fd: Operation not permitted
const app = document.querySelector("#app");

const iconPaths = {
  search: '<circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.2 4.2"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.2h17"/>',
  clock: '<circle cx="12" cy="12" r="8.7"/><path d="M12 7v5.3l3.5 2"/>',
  pin: '<path d="M19 10.2c0 5.3-7 10.2-7 10.2S5 15.5 5 10.2a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.1"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.4 4.2L19 7.5"/>',
  heart: '<path d="M20.3 8.6c0 5.1-8.3 10.1-8.3 10.1S3.7 13.7 3.7 8.6A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.3 2.6Z"/>',
  ticket: '<path d="M4 6.5h16v3a2.5 2.5 0 0 0 0 5v3H4v-3a2.5 2.5 0 0 0 0-5v-3Z"/><path d="M12 8v2m0 4v2"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1.2"/><rect x="14" y="4" width="6" height="6" rx="1.2"/><rect x="4" y="14" width="6" height="6" rx="1.2"/><rect x="14" y="14" width="6" height="6" rx="1.2"/>',
  users: '<path d="M16 20v-1.4a3.6 3.6 0 0 0-3.6-3.6H7.6A3.6 3.6 0 0 0 4 18.6V20"/><circle cx="10" cy="7.5" r="3.5"/><path d="M20 20v-1.4a3.6 3.6 0 0 0-2.7-3.5M16.5 4.2a3.5 3.5 0 0 1 0 6.7"/>',
  wallet: '<rect x="3.5" y="5.5" width="17" height="14" rx="2.4"/><path d="M3.5 9h17M16 14h.1"/>',
  copy: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  spark: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/>',
};

function icon(name, size = 20) {
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.info}</svg>`;
}

const events = [
  {
    id: "paint-brunch",
    title: "Peinture & brunch",
    category: "Atelier créatif",
    date: "Sam. 16 janv. 2027 · 09:00",
    place: "Atelier Kora · Cadjehoun, Cotonou",
    shortPlace: "Cadjehoun, Cotonou",
    price: 12500,
    spots: 8,
    length: "3 h",
    host: "Awa — Atelier Kora",
    image: "https://images.unsplash.com/photo-1785439720398-f687f65df767?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Une participante peint sur une toile pendant un atelier créatif.",
    description: "Une matinée pour tester l’aquarelle, rencontrer d’autres curieux et partager un brunch local.",
    included: "Tout le matériel et le brunch sont inclus.",
    art: "paint",
  },
  {
    id: "poterie",
    title: "Les mains dans l’argile",
    category: "Atelier créatif",
    date: "Dim. 24 janv. 2027 · 10:00",
    place: "Maison des artisans · Fidjrossè",
    shortPlace: "Fidjrossè, Cotonou",
    price: 9000,
    spots: 5,
    length: "2 h 30",
    host: "Mina — Terre & forme",
    image: "https://images.unsplash.com/photo-1756201409582-e0abcd78a12b?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Une personne façonne une pièce en argile dans un atelier de poterie.",
    description: "Découvre les gestes du modelage et repars avec une pièce façonnée de tes mains.",
    included: "Argile, outils et cuisson de la pièce inclus.",
    art: "clay",
  },
  {
    id: "excel",
    title: "Excel pratique : tableaux de bord",
    category: "Formation courte",
    date: "Sam. 30 janv. 2027 · 08:30",
    place: "Espace Sèmè · Ganhi, Cotonou",
    shortPlace: "Ganhi, Cotonou",
    price: 25000,
    spots: 10,
    length: "1 journée",
    host: "Cabinet Forma+",
    image: "https://images.unsplash.com/photo-1572195191358-ff4ca3a80868?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Des participantes travaillent sur leurs ordinateurs pendant une formation.",
    description: "Construis un tableau de bord clair avec des exercices guidés sur des données réelles d’entreprise.",
    included: "Support de cours, exercices et attestation de participation.",
    art: "training",
  },
  {
    id: "velo",
    title: "Premiers tours à vélo en ville",
    category: "Sport & plein air",
    date: "Dim. 7 févr. 2027 · 07:00",
    place: "Esplanade de l’Amazone · Cotonou",
    shortPlace: "Centre-ville, Cotonou",
    price: 8000,
    spots: 6,
    length: "2 h",
    host: "Joël — Roue libre",
    image: "https://images.unsplash.com/photo-1772171962022-648f2193b2a0?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Un groupe de cyclistes roule ensemble dans une rue de ville.",
    description: "Une balade accompagnée pour apprendre les bons réflexes et prendre confiance dans la circulation.",
    included: "Vélo et casque disponibles sur réservation.",
    art: "bike",
  },
];

const demoBookings = [
  { name: "Mina A.", seats: 1 },
  { name: "Joël K.", seats: 2 },
  { name: "Sena D.", seats: 3 },
  { name: "Yasmine H.", seats: 2 },
];

const state = {
  role: "participant",
  participantView: "discover",
  organizerView: "overview",
  activeEventId: "paint-brunch",
  filter: "Tout",
  query: "",
  favoriteIds: new Set(),
  booking: { name: "", phone: "" },
  draft: {
    title: "Peinture & brunch",
    category: "Atelier créatif",
    description: "Une matinée pour tester l’aquarelle, rencontrer d’autres curieux et partager un brunch local.",
    venue: "Atelier Kora · Cadjehoun, Cotonou",
    organizer: "Awa Houndjo",
    phone: "+229 01 90 00 00 00",
    date: "2027-01-16",
    start: "09:00",
    end: "12:00",
    capacity: 12,
    price: 12500,
    recurring: true,
  },
  publishedEvent: null,
  payoutRecorded: false,
  lastPayout: null,
  toastTimer: null,
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function money(value) {
  return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Math.round(Number(value) || 0))} F`;
}

function currentEvent() {
  if (state.activeEventId === "created" && state.publishedEvent) return state.publishedEvent;
  return events.find((event) => event.id === state.activeEventId) || events[0];
}

function eventFinancials(event = currentEvent()) {
  const seats = event.id === "created" ? 8 : demoBookings.reduce((sum, booking) => sum + booking.seats, 0);
  const gross = (Number(event.price) || 0) * seats;
  const fee = Math.round(gross * 0.05);
  const net = gross - fee;
  return { seats, gross, fee, net, remaining: state.payoutRecorded ? 0 : net };
}

function eventArt(event, extraClass = "", overlay = "") {
  const art = typeof event === "string" ? event : event.art;
  const photo = typeof event === "string" ? "" : event.image;
  const alt = typeof event === "string" ? "" : event.imageAlt;
  const variantClass = art === "training" ? "art-variant-training" : art === "bike" ? "art-variant-bike" : "";
  const imageClass = photo ? "has-photo" : "";
  return `<div class="event-art ${variantClass} ${imageClass} ${extraClass}">${photo ? `<img src="${escapeHtml(photo)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" />` : ""}<span class="art-canvas"></span><span class="art-sun"></span><span class="art-clay"></span>${overlay}</div>`;
}

function categoryArtwork(category) {
  if (category === "Formation courte") return events.find((event) => event.id === "excel");
  if (category === "Sport & plein air") return events.find((event) => event.id === "velo");
  if (category === "Atelier créatif") return events.find((event) => event.id === "paint-brunch");
  return null;
}

function logo(location = "COTONOU  ·  BÉNIN") {
  return `<a class="brand-lockup" href="#" data-action="discover" aria-label="Pratika, revenir à la billetterie"><span class="brand-name">pratika</span><span class="brand-location">${location}</span></a>`;
}

function roleSwitcher() {
  return `<div class="role-switcher" role="tablist" aria-label="Choisir un espace">
    <button type="button" role="tab" data-role="participant" aria-current="${state.role === "participant" ? "page" : "false"}">Participer</button>
    <button type="button" role="tab" data-role="organizer" aria-current="${state.role === "organizer" ? "page" : "false"}">Organiser</button>
  </div>`;
}

function participantHeader() {
  return `<header class="participant-topbar">${logo()}${roleSwitcher()}</header>`;
}

function participantBottomNav(active = "Explorer") {
  const items = [
    ["Explorer", "grid", "discover"],
    ["Favoris", "heart", "favorites"],
    ["Billets", "ticket", "ticket-list"],
    ["Profil", "users", "profile"],
  ];
  return `<nav class="participant-bottom-nav" aria-label="Navigation participante">${items.map(([label, glyph, action]) => `<button type="button" data-action="${action}" aria-current="${active === label ? "page" : "false"}">${icon(glyph, 18)}<span>${label}</span></button>`).join("")}</nav>`;
}

function eventCard(event, featured = false) {
  const saved = state.favoriteIds.has(event.id);
  return `<article class="event-card ${featured ? "event-card-featured" : ""}">
    ${eventArt(event)}
    <div class="event-card-content">
      <span class="category-label">${escapeHtml(event.category.toUpperCase())}</span>
      <h3>${escapeHtml(event.title)}</h3>
      <div class="event-meta">
        <span>${icon("calendar", 15)}${escapeHtml(event.date)}</span>
        <span>${icon("pin", 15)}${escapeHtml(event.shortPlace)}</span>
      </div>
      <div class="event-card-bottom"><span class="remaining">${event.spots} places</span><strong class="price">${money(event.price)}</strong></div>
      <button type="button" class="button button-full" data-event="${escapeHtml(event.id)}" data-action="event-detail">${featured ? "Découvrir l’atelier" : "Voir les détails"}${icon("arrow", 17)}</button>
      <button type="button" class="text-link favorite-toggle" data-event="${escapeHtml(event.id)}" data-action="favorite" aria-pressed="${saved}">${icon("heart", 16)}${saved ? "Retirer des favoris" : "Garder en favori"}</button>
    </div>
  </article>`;
}

function matchingEvents() {
  const query = state.query.trim().toLocaleLowerCase("fr");
  return events.filter((event) => {
    const categoryMatches = state.filter === "Tout"
      || (state.filter === "Créatif" && event.category === "Atelier créatif")
      || (state.filter === "Formation" && event.category === "Formation courte")
      || (state.filter === "Sport" && event.category === "Sport & plein air");
    const text = `${event.title} ${event.category} ${event.shortPlace}`.toLocaleLowerCase("fr");
    return categoryMatches && (!query || text.includes(query));
  });
}

function discoverView() {
  const filtered = matchingEvents();
  const featured = filtered[0];
  return `<main class="participant-main page-view">
    <p class="welcome-line">BONJOUR, EYA</p>
    <h1 class="participant-heading">Et si tu essayais quelque chose de nouveau&nbsp;?</h1>
    <p class="participant-intro">Des ateliers pratiques et des formations courtes pour apprendre en faisant, près de chez toi.</p>
    <label class="search-box">${icon("search", 20)}<input id="event-search" type="search" placeholder="Peinture, cuisine, vélo…" value="${escapeHtml(state.query)}" autocomplete="off" aria-label="Rechercher une activité" /></label>
    <div class="filters" aria-label="Filtrer les activités">${["Tout", "Créatif", "Formation", "Sport"].map((filter) => `<button type="button" class="filter-chip" data-filter="${filter}" aria-pressed="${state.filter === filter}">${filter === "Sport" ? "Plein air" : filter}</button>`).join("")}</div>
    <div class="section-heading"><h2>${state.query || state.filter !== "Tout" ? "Activités à découvrir" : "À vivre bientôt"}</h2><p>${filtered.length} activité${filtered.length > 1 ? "s" : ""}</p></div>
    ${featured ? `<div class="event-grid">${eventCard(featured, true)}${filtered.slice(1).map((event) => eventCard(event)).join("")}</div>` : `<div class="empty-results"><h3>Aucune activité trouvée</h3><p>Essaie un autre mot ou choisis une autre catégorie.</p><button class="button button-secondary button-small" data-action="clear-search">Effacer la recherche</button></div>`}
    ${participantBottomNav("Explorer")}
  </main>`;
}

function screenHead(title, backAction = "discover") {
  return `<div class="screen-head"><button class="back-button" type="button" data-action="${backAction}" aria-label="Retour">${icon("back", 21)}</button><p class="screen-title">${escapeHtml(title)}</p></div>`;
}

function detailView() {
  const event = events.find((item) => item.id === state.activeEventId) || events[0];
  return `<main class="participant-main page-view"><div class="screen-wrap">
    ${screenHead("Détail de l’activité")}
    <div class="detail-layout">
      <div class="detail-content">
        <span class="category-label">${escapeHtml(event.category.toUpperCase())}</span>
        <h1>${escapeHtml(event.title)}</h1>
        <p class="detail-description">${escapeHtml(event.description)}</p>
        <div class="detail-info">
          <div class="detail-info-row">${icon("calendar")}<span>${escapeHtml(event.date)} · ${escapeHtml(event.length)}</span></div>
          <div class="detail-info-row">${icon("pin")}<span>${escapeHtml(event.place)}</span></div>
        </div>
        <p class="host-info">Animé par ${escapeHtml(event.host)}.<br />${escapeHtml(event.included)}</p>
        <div class="sticky-booking"><div class="sticky-price"><strong>${money(event.price)}</strong><span>par personne</span></div><button type="button" class="button" data-action="checkout">Réserver ma place${icon("arrow", 17)}</button></div>
      </div>
      ${eventArt(event, "detail-art", `<span class="availability-pill"><span aria-hidden="true">●</span>${event.spots} places restantes</span>`)}
    </div>
  </div>${participantBottomNav("Explorer")}</main>`;
}

function checkoutView() {
  const event = events.find((item) => item.id === state.activeEventId) || events[0];
  return `<main class="participant-main page-view"><div class="screen-wrap checkout-wrap">
    ${screenHead("Réservation", "event-detail")}
    <p class="checkout-kicker">ÉTAPE 1 SUR 2 · TES COORDONNÉES</p>
    <h1 class="checkout-heading">Ta place t’attend.</h1>
    <div class="order-summary">${eventArt(event)}<div class="order-summary-content"><h2>${escapeHtml(event.title)}</h2><p>${escapeHtml(event.date)}</p><strong>${money(event.price)}</strong></div></div>
    <form class="booking-form" data-form="booking" novalidate>
      <div class="field"><label for="booking-name">Nom complet</label><input id="booking-name" name="name" autocomplete="name" placeholder="Ex. Eya Houngbédji" required value="${escapeHtml(state.booking.name)}" /></div>
      <div class="field"><label for="booking-phone">Téléphone</label><div class="phone-field"><span class="phone-prefix">+229</span><input id="booking-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="01 90 00 00 00" required value="${escapeHtml(state.booking.phone)}" /></div></div>
      <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="field-label">Mode de paiement</legend><label class="payment-method"><input type="radio" name="payment" checked /><span><strong>Mobile Money</strong><span>MTN MoMo ou Moov Money</span></span></label></fieldset>
      <p class="simulation-note">Démo uniquement : aucun paiement n’est lancé et aucune donnée n’est envoyée.</p>
      <div class="checkout-divider"></div>
      <div class="order-line"><span>1 place</span><strong>${money(event.price)}</strong></div>
      <div class="order-total"><span>Total à payer</span><strong>${money(event.price)}</strong></div>
      <button class="button button-full" type="submit">Confirmer ma réservation${icon("arrow", 17)}</button>
      <p class="terms-note">Cette maquette n’enregistre pas tes coordonnées et ne réalise aucune transaction.</p>
    </form>
  </div>${participantBottomNav("Billets")}</main>`;
}

function fakeQr() {
  const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48];
  const dark = new Set([0, 1, 2, 7, 8, 9, 14, 15, 16, 3, 10, 17, 21, 22, 23, 28, 29, 30, 35, 36, 37, 42, 43, 44, 20, 24, 26, 32, 33, 39, 41, 47]);
  const accent = new Set([5, 12, 25, 31, 40]);
  return `<span class="fake-qr" aria-hidden="true">${cells.map((cell) => `<i class="${dark.has(cell) ? "on" : accent.has(cell) ? "accent" : ""}"></i>`).join("")}</span>`;
}

function ticketView() {
  const event = events.find((item) => item.id === state.activeEventId) || events[0];
  const name = state.booking.name || "Eya Houngbédji";
  return `<main class="participant-main page-view"><section class="confirmation">
    <span class="success-mark">${icon("check", 34)}</span>
    <h1>C’est réservé&nbsp;!</h1>
    <p class="confirmation-intro">Ta place pour ${escapeHtml(event.title)} est confirmée. À toi la découverte&nbsp;!</p>
    <article class="ticket-card">
      <p class="ticket-label">TON BILLET · SIMULATION</p>
      <h2>${escapeHtml(event.title)}</h2>
      <p class="ticket-details">${escapeHtml(event.date)}<br />${escapeHtml(event.place)}</p>
      <div class="ticket-divider"></div>
      <div class="ticket-bottom"><div><p class="ticket-caption">PARTICIPANTE</p><p class="ticket-value">${escapeHtml(name)}</p><p class="ticket-caption">RÉFÉRENCE</p><p class="ticket-code">PRAT-2584</p></div>${fakeQr()}</div>
    </article>
    <p class="simulation-note">Un vrai billet serait envoyé après confirmation du paiement par le prestataire.</p>
    <button type="button" class="button button-full" data-action="discover">Explorer d’autres activités${icon("arrow", 17)}</button>
  </section></main>`;
}

function participantShell() {
  let view = "";
  if (state.participantView === "detail") view = detailView();
  else if (state.participantView === "checkout") view = checkoutView();
  else if (state.participantView === "ticket") view = ticketView();
  else if (state.participantView === "favorites") {
    const favorites = events.filter((event) => state.favoriteIds.has(event.id));
    view = `<main class="participant-main page-view"><div class="screen-wrap">${screenHead("Tes favoris")}<div class="event-grid">${favorites.length ? favorites.map((event) => eventCard(event)).join("") : `<div class="empty-results"><h3>Tu n’as pas encore de favori</h3><p>Garde de côté les activités qui t’intéressent.</p><button class="button button-secondary button-small" data-action="discover">Explorer les activités</button></div>`}</div></div>${participantBottomNav("Favoris")}</main>`;
  } else if (state.participantView === "ticket-list") {
    view = `<main class="participant-main page-view"><div class="screen-wrap">${screenHead("Tes billets")}<div class="empty-results"><h3>Aucun billet enregistré</h3><p>Les billets de cette maquette sont temporaires et disparaissent au rechargement.</p><button class="button button-secondary button-small" data-action="discover">Trouver une activité</button></div></div>${participantBottomNav("Billets")}</main>`;
  } else if (state.participantView === "profile") {
    view = `<main class="participant-main page-view"><div class="screen-wrap">${screenHead("Ton profil")}<div class="empty-results"><h3>Bienvenue sur Pratika</h3><p>Aucun compte n’est créé dans cette maquette.</p><button class="button button-secondary button-small" data-action="discover">Retourner à l’exploration</button></div></div>${participantBottomNav("Profil")}</main>`;
  } else view = discoverView();
  return `<div class="participant-app">${participantHeader()}${view}</div>`;
}

function organizerNavigation(active) {
  const items = [
    ["overview", "Vue d’ensemble", "grid"],
    ["create", "Mes activités", "calendar"],
    ["registrations", "Inscriptions", "users"],
    ["finance", "Finances", "wallet"],
  ];
  return `<nav class="side-nav" aria-label="Navigation organisateur">${items.map(([view, label, glyph]) => `<button type="button" data-organizer-view="${view}" aria-current="${active === view || ((view === "create") && ["sessions", "published"].includes(active)) || ((view === "finance") && active === "payout") ? "page" : "false"}">${icon(glyph, 18)}<span>${label}</span></button>`).join("")}</nav>`;
}

function organizerMobileNav(active) {
  const items = [["overview", "Accueil", "grid"], ["create", "Activités", "calendar"], ["registrations", "Inscriptions", "users"], ["finance", "Finances", "wallet"]];
  return `<nav class="mobile-organizer-nav" aria-label="Navigation organisateur">${items.map(([view, label, glyph]) => `<button type="button" data-organizer-view="${view}" aria-current="${active === view || ((view === "create") && ["sessions", "published"].includes(active)) || ((view === "finance") && active === "payout") ? "page" : "false"}">${icon(glyph, 17)}<span>${label}</span></button>`).join("")}</nav>`;
}

function organizerShell(content) {
  const names = { overview: "Tableau de bord", create: "Nouvelle activité", sessions: "Sessions & tarif", published: "Activité publiée", registrations: "Inscriptions & suivi", payout: "Enregistrer un versement", finance: "Finances" };
  const viewName = names[state.organizerView] || "Tableau de bord";
  const active = state.organizerView === "overview" ? "overview" : state.organizerView === "registrations" ? "registrations" : state.organizerView === "finance" || state.organizerView === "payout" ? "finance" : "create";
  return `<div class="organizer-app">
    <aside class="organizer-sidebar">${logo("ESPACE ORGANISATEUR")}<p class="workspace-label">ESPACE ORGANISATEUR</p>${organizerNavigation(active)}<div class="side-footer"><button type="button" data-role="participant">${icon("arrow", 16)}Voir la billetterie</button><div class="side-profile">Awa · Atelier Kora</div></div></aside>
    <header class="organizer-topbar"><span class="breadcrumb">Atelier Kora&nbsp; / &nbsp;${escapeHtml(viewName)}</span><span class="avatar" aria-label="Profil Awa">A</span></header>
    <main class="organizer-main page-view"><div class="organizer-content">${content}</div></main>
    ${organizerMobileNav(active)}
  </div>`;
}

function organizerOverview() {
  const rows = state.publishedEvent
    ? [state.publishedEvent, events[0]]
    : [events[0]];
  return `<div class="heading-row"><div><p class="page-kicker">VOTRE ACTIVITÉ</p><h1 class="organizer-heading">Bonjour, Awa.</h1><p class="organizer-subtitle">Voici ce qui se passe dans tes ateliers cette semaine.</p></div><button class="button" type="button" data-organizer-view="create">${icon("plus", 18)}Créer une activité</button></div>
    <section class="stats-row" aria-label="Résumé de démonstration">
      <article class="stat-card"><span class="stat-dot"></span><p class="stat-label">INSCRIPTIONS</p><p class="stat-value">24</p><p class="stat-detail">sur 3 activités · exemple</p></article>
      <article class="stat-card"><span class="stat-dot stat-dot-clay"></span><p class="stat-label">ENCAISSEMENTS</p><p class="stat-value">182 500 F</p><p class="stat-detail">valeurs de démonstration</p></article>
      <article class="stat-card"><span class="stat-dot stat-dot-sun"></span><p class="stat-label">À REVERSER</p><p class="stat-value">147 500 F</p><p class="stat-detail">à traiter par la plateforme</p></article>
    </section>
    <div class="section-bar"><h2>Activités à venir</h2><span class="data-note">${icon("info", 15)} Données d’exemple</span></div>
    <section class="surface-panel activity-table" aria-label="Activités à venir">
      <div class="table-head"><span>ACTIVITÉ</span><span>DATE</span><span>INSCRITS</span><span>STATUT</span></div>
      ${rows.map((event) => `<div class="activity-row"><div><span class="activity-title">${escapeHtml(event.title)}</span><span class="activity-type">${escapeHtml(event.category)} · ${escapeHtml(event.host.split("—")[0].trim())}</span></div><span>${escapeHtml(event.date)}</span><span>${event.id === "created" ? "8" : "8"} / ${event.capacity || 12}</span><span><button type="button" class="status-pill" data-action="manage-event" data-event="${event.id}">Gérer l’activité</button></span></div>`).join("")}
    </section>
    <aside class="trame-explainer"><h2>SUIVI FINANCIER AVEC TRAME</h2><p>Les paiements sont rapprochés et les montants dus sont suivis. Le versement est exécuté par la plateforme auprès de son prestataire, puis enregistré dans Trame.</p></aside>`;
}

function createView() {
  const draft = state.draft;
  return `<div class="heading-row"><div><p class="page-kicker">NOUVELLE ACTIVITÉ · 1/2</p><h1 class="organizer-heading">Présente ton atelier</h1><p class="organizer-subtitle">Quelques informations pour aider les participants à se projeter.</p></div></div>
    <div class="form-grid"><form class="surface-panel form-panel" data-form="create">
      <div class="form-fields">
        <div class="field"><label for="activity-title">Nom de l’activité</label><input id="activity-title" name="title" data-draft="title" required value="${escapeHtml(draft.title)}" /></div>
        <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="field-label">Catégorie</legend><div class="category-options">${["Atelier créatif", "Formation courte", "Sport & plein air"].map((category) => `<button class="category-option" type="button" data-category="${escapeHtml(category)}" aria-pressed="${draft.category === category}">${escapeHtml(category)}</button>`).join("")}</div></fieldset>
        <div class="field"><label for="activity-description">Description</label><textarea id="activity-description" name="description" data-draft="description" required>${escapeHtml(draft.description)}</textarea></div>
        <div class="field"><label for="activity-venue">Lieu</label><input id="activity-venue" name="venue" data-draft="venue" required value="${escapeHtml(draft.venue)}" /></div>
        <div class="form-fields form-fields-two">
          <div class="field"><label for="activity-organizer">Nom de l’organisateur</label><input id="activity-organizer" name="organizer" data-draft="organizer" required value="${escapeHtml(draft.organizer)}" /></div>
          <div class="field"><label for="activity-phone">Téléphone de contact</label><input id="activity-phone" name="phone" data-draft="phone" type="tel" required value="${escapeHtml(draft.phone)}" /></div>
        </div>
        <p class="field-hint">Conseil · une photo de ton activité aidera les participants à se décider.</p>
        <div class="form-actions"><button class="button" type="submit">Continuer vers les sessions${icon("arrow", 17)}</button></div>
      </div>
    </form>
    <aside class="preview-panel"><div class="preview-panel-header">APERÇU DE L’ACTIVITÉ</div>${eventArt(categoryArtwork(draft.category) || { art: "paint" })}<div class="preview-panel-copy"><span class="category-label" id="preview-category">${escapeHtml(draft.category.toUpperCase())}</span><h3 id="preview-title">${escapeHtml(draft.title)}</h3><p id="preview-venue">${escapeHtml(draft.venue)}</p><strong class="preview-price" id="preview-price">${money(draft.price)}</strong></div></aside></div>`;
}

function sessionsView() {
  const draft = state.draft;
  const price = Number(draft.price) || 0;
  const capacity = Number(draft.capacity) || 0;
  const gross = price * capacity;
  const fee = Math.round(gross * 0.05);
  const net = gross - fee;
  const dateLabel = draft.date ? new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(`${draft.date}T12:00:00`)) : "";
  return `<div class="heading-row"><div><p class="page-kicker">NOUVELLE ACTIVITÉ · 2/2</p><h1 class="organizer-heading">Configure tes places</h1><p class="organizer-subtitle">Définis une session. Tu pourras en ajouter d’autres ensuite.</p></div></div>
    <form class="session-layout" data-form="session">
      <section class="surface-panel session-form"><p class="session-label">SESSION 1</p><div class="form-fields form-fields-two">
        <div class="field"><label for="session-date">Date</label><input id="session-date" type="date" name="date" data-draft="date" required value="${escapeHtml(draft.date)}" /></div>
        <div class="field"><label for="session-time">Heure de début</label><input id="session-time" type="time" name="start" data-draft="start" required value="${escapeHtml(draft.start)}" /></div>
        <div class="field"><label for="session-end">Heure de fin</label><input id="session-end" type="time" name="end" data-draft="end" required value="${escapeHtml(draft.end)}" /></div>
        <div class="field"><label for="session-capacity">Nombre de places</label><input id="session-capacity" type="number" name="capacity" data-draft="capacity" min="1" max="1000" required value="${escapeHtml(draft.capacity)}" /></div>
        <div class="field"><label for="session-price">Prix par place (F CFA)</label><input id="session-price" type="number" name="price" data-draft="price" min="0" step="500" required value="${escapeHtml(draft.price)}" /></div>
        <label class="inline-check"><input type="checkbox" name="recurring" data-draft="recurring" ${draft.recurring ? "checked" : ""} /><span><strong>Activité récurrente</strong><br /><span class="field-hint">Tu pourras dupliquer cette session pour les prochaines dates.</span></span></label>
      </div><div class="form-actions"><button class="button button-secondary" type="button" data-action="organizer-back-create">Retour</button><button class="button" type="submit">Prévisualiser et publier${icon("arrow", 17)}</button></div></section>
      <aside class="finance-estimate"><h2>SUIVI AVEC TRAME</h2><p>Estimation pour une session complète</p><div class="estimate-line"><span>${capacity} places × ${money(price)}</span><strong>${money(gross)}</strong></div><div class="estimate-line"><span>Frais de service estimés</span><strong>− ${money(fee)}</strong></div><div class="estimate-line estimate-line-total"><span>Montant net organisateur</span><strong>${money(net)}</strong></div><p class="estimate-footnote">Exemple de calcul sans valeur contractuelle. Le prix et les frais définitifs dépendent de la plateforme et de son prestataire. Le transfert est exécuté hors de Trame, puis peut y être enregistré.</p></aside>
    </form>
    <section class="surface-panel cancellation-panel"><h2>Annulation et remboursement</h2><p>Les conditions seront visibles avant le paiement. Prévois une règle simple à expliquer aux participants.</p></section>`;
}

function publishView() {
  const event = state.publishedEvent || currentEvent();
  return `<p class="page-kicker">C’EST PRÊT</p><h1 class="organizer-heading">Ton activité est en ligne.</h1><p class="organizer-subtitle" style="margin-bottom:22px">Les participants peuvent maintenant la découvrir et réserver une place.</p>
    <div class="published-banner"><span class="success-mark">${icon("check", 22)}</span><div><h2>Publication simulée</h2><p>Cette maquette ne publie pas de véritable page événement.</p></div></div>
    <article class="surface-panel published-activity">${eventArt(event)}<div><span class="category-label">${escapeHtml(event.category.toUpperCase())}</span><h2>${escapeHtml(event.title)}</h2><p>${escapeHtml(event.date)} · ${escapeHtml(event.shortPlace)}</p><p>${money(event.price)} · ${event.capacity} places</p></div><span class="status-pill">APERÇU</span></article>
    <section class="share-panel"><div><h2>Lien de démonstration</h2><code>pratika.test/atelier/${escapeHtml(slugify(event.title))}</code></div><button class="button button-secondary" type="button" data-action="copy-demo-link">${icon("copy", 17)}Copier le lien fictif</button></section>
    <div class="form-actions"><button type="button" class="button button-secondary" data-organizer-view="overview">Retour au tableau de bord</button><button type="button" class="button" data-action="manage-event" data-event="created">Gérer les inscriptions${icon("arrow", 17)}</button></div>`;
}

function registrationsView() {
  const event = currentEvent();
  const totals = eventFinancials(event);
  const moneyRows = demoBookings.map((booking) => `<div class="registration-row"><span class="registration-name">${booking.name}</span><span>${booking.seats}</span><span class="paid-label">Payé · démo</span><span>${money((Number(event.price) || 0) * booking.seats)}</span></div>`).join("");
  return `<p class="page-kicker">ATELIER KORA / ${escapeHtml(event.title.toUpperCase())}</p><h1 class="organizer-heading">Inscriptions et suivi</h1><p class="organizer-subtitle">${escapeHtml(event.date)} · ${totals.seats} inscrits sur ${event.capacity} places</p>
    <section class="surface-panel money-summary" style="margin-top:24px"><div><p class="summary-label">Encaissé · démo</p><strong>${money(totals.gross)}</strong></div><div><p class="summary-label">À reverser à l’organisateur</p><strong class="net-amount">${money(totals.remaining)}</strong></div><span class="status-pill ${state.payoutRecorded ? "" : "status-pill-warning"}">${state.payoutRecorded ? "Versement enregistré" : "Versement à effectuer"}</span><p class="money-note">Le transfert est exécuté par la plateforme via son PSP. Trame enregistre le versement après rapprochement et ne déclenche pas le mouvement de fonds.</p></section>
    <div class="registrations-heading"><div><h2>Participants</h2><p>Les noms et montants affichés sont fictifs.</p></div><span class="data-note">${icon("info", 15)} Données de démonstration</span></div>
    <section class="surface-panel registration-table"><div class="table-head"><span>PARTICIPANT</span><span>PLACES</span><span>PAIEMENT</span><span>MONTANT</span></div>${moneyRows}</section>
    <div class="payout-action"><button type="button" class="button" data-action="payout" ${state.payoutRecorded ? "disabled" : ""}>${icon("plus", 17)}${state.payoutRecorded ? "Versement enregistré" : "Enregistrer un versement"}</button></div>
    <p class="field-hint" style="text-align:right;margin-top:8px">À utiliser après le transfert depuis le compte prestataire de la plateforme.</p>`;
}

function payoutView() {
  const event = currentEvent();
  const totals = eventFinancials(event);
  return `<p class="page-kicker">FINANCES / ${escapeHtml(event.title.toUpperCase())}</p><h1 class="organizer-heading">Enregistrer un versement</h1><p class="organizer-subtitle">Saisis les détails après avoir exécuté le paiement auprès de ton PSP.</p>
    <form class="form-grid" data-form="payout" style="margin-top:24px">
      <section class="surface-panel form-panel"><h2>Versement à l’organisateur</h2><p class="field-hint" style="margin: -8px 0 20px">Cette action enregistre et rapproche l’opération dans Trame. Elle ne déclenche pas le transfert.</p>
        <div class="payout-form-grid">
          <div class="field"><label for="payout-amount">Montant versé (F CFA)</label><input id="payout-amount" name="amount" type="number" min="1" max="${totals.remaining}" step="1" required value="${totals.remaining}" /></div>
          <div class="field"><label for="payout-date">Date du versement</label><input id="payout-date" name="date" type="date" required value="2027-01-16" /></div>
          <div class="field"><label for="payout-provider">Prestataire de paiement</label><select id="payout-provider" name="provider"><option>FedaPay</option><option>pawaPay</option><option>Autre prestataire</option></select></div>
          <div class="field"><label for="payout-reference">Référence de transaction</label><input id="payout-reference" name="reference" required value="FP-8K29-114" /></div>
        </div>
        <label class="inline-check" style="margin-top:20px"><input type="checkbox" name="verified" required /><span>J’ai vérifié le reçu de paiement dans mon espace prestataire.</span></label>
        <p class="field-hint" style="margin:10px 0 0 28px">Aucun transfert ne part de cette maquette.</p>
        <div class="form-actions"><button type="button" class="button button-secondary" data-organizer-view="registrations">Annuler</button><button type="submit" class="button">Enregistrer le versement${icon("check", 17)}</button></div>
      </section>
      <div><aside class="payout-summary"><h2>RÉCAPITULATIF</h2><div class="estimate-line"><span>Montant dû</span><strong>${money(totals.remaining)}</strong></div><div class="estimate-line"><span>Versement saisi</span><strong id="payout-preview">${money(totals.remaining)}</strong></div><div class="remaining-total"><span>Solde après rapprochement</span><strong>0 F</strong></div></aside><aside class="surface-panel reminder-panel"><h2>À retenir</h2><p>Le statut « enregistré » confirme le rapprochement dans Trame. Le paiement est réalisé dans l’interface du prestataire de la plateforme.</p></aside></div>
    </form>`;
}

function financeView() {
  const event = currentEvent();
  const totals = eventFinancials(event);
  return `<p class="page-kicker">SUIVI DES VERSEMENTS</p><h1 class="organizer-heading">Finances</h1><p class="organizer-subtitle">Des repères pour rapprocher les opérations enregistrées auprès de ton prestataire.</p>
    <section class="surface-panel money-summary" style="margin-top:24px"><div><p class="summary-label">Encaissé · exemple</p><strong>${money(totals.gross)}</strong></div><div><p class="summary-label">Montant dû</p><strong class="net-amount">${money(totals.remaining)}</strong></div><span class="status-pill ${state.payoutRecorded ? "" : "status-pill-warning"}">${state.payoutRecorded ? "Rapproché" : "À rapprocher"}</span><p class="money-note">Les montants de cette page servent uniquement à tester le parcours. Aucune opération réelle n’est exécutée.</p></section>
    <div class="registrations-heading"><div><h2>${escapeHtml(event.title)}</h2><p>Versements enregistrés dans cette session de démonstration</p></div><button type="button" class="button button-small" data-action="payout" ${state.payoutRecorded ? "disabled" : ""}>${icon("plus", 15)}Enregistrer un versement</button></div>
    <section class="surface-panel activity-table"><div class="table-head" style="grid-template-columns:1.2fr 1fr 1fr 1fr"><span>DATE</span><span>PRESTATAIRE</span><span>RÉFÉRENCE</span><span>MONTANT</span></div>${state.lastPayout ? `<div class="activity-row" style="grid-template-columns:1.2fr 1fr 1fr 1fr"><span>${escapeHtml(state.lastPayout.date)}</span><span>${escapeHtml(state.lastPayout.provider)}</span><span>${escapeHtml(state.lastPayout.reference)}</span><strong>${money(state.lastPayout.amount)}</strong></div>` : `<div class="empty-state"><strong>Aucun versement enregistré</strong>Le suivi s’actualisera après la saisie d’un paiement déjà exécuté par la plateforme.</div>`}</section>`;
}

function organizerContent() {
  if (state.organizerView === "create") return createView();
  if (state.organizerView === "sessions") return sessionsView();
  if (state.organizerView === "published") return publishView();
  if (state.organizerView === "registrations") return registrationsView();
  if (state.organizerView === "payout") return payoutView();
  if (state.organizerView === "finance") return financeView();
  return organizerOverview();
}

function render() {
  app.innerHTML = state.role === "organizer"
    ? organizerShell(organizerContent())
    : `<div class="participant-app">${participantHeader()}${participantViewMarkup()}</div>`;
  const search = document.querySelector("#event-search");
  if (search) {
    search.addEventListener("input", (event) => {
      state.query = event.target.value;
      const start = event.target.selectionStart;
      const end = event.target.selectionEnd;
      render();
      const next = document.querySelector("#event-search");
      next?.focus();
      next?.setSelectionRange(start, end);
    }, { once: true });
  }
}

function participantViewMarkup() {
  if (state.participantView === "detail") return detailView();
  if (state.participantView === "checkout") return checkoutView();
  if (state.participantView === "ticket") return ticketView();
  if (state.participantView === "favorites") {
    const favorites = events.filter((event) => state.favoriteIds.has(event.id));
    return `<main class="participant-main page-view"><div class="screen-wrap">${screenHead("Tes favoris")}<div class="event-grid">${favorites.length ? favorites.map((event) => eventCard(event)).join("") : `<div class="empty-results"><h3>Tu n’as pas encore de favori</h3><p>Garde de côté les activités qui t’intéressent.</p><button class="button button-secondary button-small" data-action="discover">Explorer les activités</button></div>`}</div></div>${participantBottomNav("Favoris")}</main>`;
  }
  if (state.participantView === "ticket-list") return `<main class="participant-main page-view"><div class="screen-wrap">${screenHead("Tes billets")}<div class="empty-results"><h3>Aucun billet enregistré</h3><p>Les billets de cette maquette sont temporaires et disparaissent au rechargement.</p><button class="button button-secondary button-small" data-action="discover">Trouver une activité</button></div></div>${participantBottomNav("Billets")}</main>`;
  if (state.participantView === "profile") return `<main class="participant-main page-view"><div class="screen-wrap">${screenHead("Ton profil")}<div class="empty-results"><h3>Bienvenue sur Pratika</h3><p>Aucun compte n’est créé dans cette maquette.</p><button class="button button-secondary button-small" data-action="discover">Retourner à l’exploration</button></div></div>${participantBottomNav("Profil")}</main>`;
  return discoverView();
}

function showToast(message) {
  let region = document.querySelector(".toast-region");
  if (!region) {
    region = document.createElement("div");
    region.className = "toast-region";
    region.setAttribute("role", "status");
    document.body.append(region);
  }
  region.textContent = message;
  region.hidden = false;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => { region.hidden = true; }, 3200);
}

function slugify(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "activite";
}

function updateDraftFromForm(form) {
  const data = new FormData(form);
  for (const key of ["title", "category", "description", "venue", "organizer", "phone", "date", "start", "end"]) {
    if (data.has(key)) state.draft[key] = data.get(key);
  }
  for (const key of ["capacity", "price"]) {
    if (data.has(key)) state.draft[key] = Number(data.get(key)) || 0;
  }
  state.draft.recurring = data.has("recurring");
}

app.addEventListener("input", (event) => {
  const target = event.target;
  if (target.matches("[data-draft]")) {
    const key = target.dataset.draft;
    state.draft[key] = target.type === "checkbox" ? target.checked : ["capacity", "price"].includes(key) ? Number(target.value) || 0 : target.value;
    if (key === "title") document.querySelector("#preview-title")?.replaceChildren(document.createTextNode(target.value || "Nom de l’activité"));
    if (key === "venue") document.querySelector("#preview-venue")?.replaceChildren(document.createTextNode(target.value || "Lieu de l’activité"));
    if (key === "price") document.querySelector("#preview-price")?.replaceChildren(document.createTextNode(money(target.value)));
  }
  if (target.matches("#payout-amount")) document.querySelector("#payout-preview")?.replaceChildren(document.createTextNode(money(target.value)));
});

app.addEventListener("error", (event) => {
  if (!event.target.matches(".event-art > img")) return;
  event.target.closest(".event-art")?.classList.remove("has-photo");
  event.target.remove();
}, true);

app.addEventListener("click", async (event) => {
  const button = event.target.closest("button, a");
  if (!button) return;
  if (button.dataset.role) {
    state.role = button.dataset.role;
    if (state.role === "organizer") state.organizerView = "overview";
    else state.participantView = "discover";
    render();
    return;
  }
  if (button.dataset.filter) {
    state.filter = button.dataset.filter;
    state.query = "";
    render();
    return;
  }
  if (button.dataset.category) {
    state.draft.category = button.dataset.category;
    render();
    return;
  }
  if (button.dataset.organizerView) {
    state.organizerView = button.dataset.organizerView;
    render();
    return;
  }
  if (button.dataset.action) {
    const { action, event: eventId } = button.dataset;
    if (action === "event-detail") {
      state.activeEventId = eventId;
      state.participantView = "detail";
    } else if (action === "favorite") {
      if (state.favoriteIds.has(eventId)) state.favoriteIds.delete(eventId);
      else state.favoriteIds.add(eventId);
      showToast(state.favoriteIds.has(eventId) ? "Ajouté à tes favoris." : "Retiré de tes favoris.");
    } else if (action === "checkout") {
      state.participantView = "checkout";
    } else if (action === "event-detail-back") {
      state.participantView = "detail";
    } else if (action === "discover") {
      state.participantView = "discover";
      state.query = "";
    } else if (action === "favorites") {
      state.participantView = "favorites";
    } else if (action === "ticket-list") {
      state.participantView = "ticket-list";
    } else if (action === "profile") {
      state.participantView = "profile";
    } else if (action === "clear-search") {
      state.query = "";
      state.filter = "Tout";
    } else if (action === "organizer-back-create") {
      state.organizerView = "create";
    } else if (action === "manage-event") {
      state.activeEventId = eventId || "paint-brunch";
      state.payoutRecorded = false;
      state.lastPayout = null;
      state.organizerView = "registrations";
    } else if (action === "payout") {
      state.organizerView = "payout";
    } else if (action === "copy-demo-link") {
      const text = `https://pratika.test/atelier/${slugify((state.publishedEvent || currentEvent()).title)}`;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Lien fictif copié. Il sert uniquement dans cette démo.");
      } catch {
        showToast("Lien de démonstration : " + text);
      }
    }
    render();
  }
});

app.addEventListener("submit", (event) => {
  const form = event.target;
  if (!form.matches("form[data-form]")) return;
  event.preventDefault();
  const kind = form.dataset.form;
  if (kind === "booking") {
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    if (!name || phoneDigits.length < 8) {
      const phoneInput = form.querySelector("[name=phone]");
      phoneInput.setAttribute("aria-invalid", "true");
      phoneInput.setCustomValidity("Saisis un numéro de téléphone valide pour poursuivre.");
      phoneInput.reportValidity();
      phoneInput.addEventListener("input", () => {
        phoneInput.removeAttribute("aria-invalid");
        phoneInput.setCustomValidity("");
      }, { once: true });
      return;
    }
    state.booking = { name, phone };
    state.participantView = "ticket";
  } else if (kind === "create") {
    updateDraftFromForm(form);
    state.organizerView = "sessions";
  } else if (kind === "session") {
    updateDraftFromForm(form);
    const capacityInput = form.querySelector("[name=capacity]");
    const startInput = form.querySelector("[name=start]");
    const endInput = form.querySelector("[name=end]");
    if (Number(state.draft.capacity) < 1) {
      capacityInput.setCustomValidity("Indique au moins une place.");
      capacityInput.reportValidity();
      return;
    }
    if (state.draft.start >= state.draft.end) {
      endInput.setCustomValidity("L’heure de fin doit être après l’heure de début.");
      endInput.reportValidity();
      endInput.addEventListener("input", () => endInput.setCustomValidity(""), { once: true });
      return;
    }
    const bookings = demoBookings.map((booking) => ({ ...booking }));
    state.publishedEvent = {
      id: "created",
      ...state.draft,
      spots: Math.max(0, state.draft.capacity - bookings.reduce((sum, booking) => sum + booking.seats, 0)),
      date: new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date(`${state.draft.date}T12:00:00`)) + ` · ${state.draft.start}`,
      shortPlace: state.draft.venue.split("·").pop().trim(),
      place: state.draft.venue,
      host: state.draft.organizer,
      length: `${state.draft.start} – ${state.draft.end}`,
      art: state.draft.category === "Formation courte" ? "training" : state.draft.category === "Sport & plein air" ? "bike" : "paint",
      image: categoryArtwork(state.draft.category)?.image,
      imageAlt: categoryArtwork(state.draft.category)?.imageAlt,
      bookings,
      description: state.draft.description,
      included: "Voir le contenu indiqué par l’organisateur.",
      feeRateIsIllustrative: true,
    };
    state.activeEventId = "created";
    state.payoutRecorded = false;
    state.lastPayout = null;
    state.organizerView = "published";
  } else if (kind === "payout") {
    const data = new FormData(form);
    const eventData = currentEvent();
    const remaining = eventFinancials(eventData).remaining;
    const amount = Number(data.get("amount"));
    if (!Number.isFinite(amount) || amount <= 0 || amount !== remaining) {
      const input = form.querySelector("[name=amount]");
      input.setCustomValidity(`Pour cette démonstration, saisis le montant total dû : ${money(remaining)}.`);
      input.reportValidity();
      input.addEventListener("input", () => input.setCustomValidity(""), { once: true });
      return;
    }
    state.payoutRecorded = true;
    state.lastPayout = {
      amount,
      date: new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${data.get("date")}T12:00:00`)),
      provider: data.get("provider"),
      reference: data.get("reference"),
    };
    state.organizerView = "registrations";
    showToast("Versement enregistré dans la démonstration. Aucun transfert n’a été réalisé.");
  }
  render();
});

render();
