const CITIES = [
  { name: "Berlin", country: "Deutschland" },
  { name: "Hamburg", country: "Deutschland" },
  { name: "München", country: "Deutschland" },
  { name: "Köln", country: "Deutschland" },
  { name: "Frankfurt", country: "Deutschland" },
  { name: "Stuttgart", country: "Deutschland" },
  { name: "Düsseldorf", country: "Deutschland" },
  { name: "Leipzig", country: "Deutschland" },
  { name: "Zürich", country: "Schweiz" },
  { name: "Basel", country: "Schweiz" },
  { name: "Genf", country: "Schweiz" },
  { name: "Wien", country: "Österreich" },
  { name: "Salzburg", country: "Österreich" },
];

const CATEGORIES = [
  { key: "Club", emoji: "🪩", desc: "Die angesagtesten Floors deiner Stadt." },
  { key: "Warehouse", emoji: "🏭", desc: "Rohe Locations, harte Beats." },
  { key: "Festival", emoji: "🎪", desc: "Mehrtägig, mehr Bühnen, mehr Energie." },
  { key: "Konzert", emoji: "🎤", desc: "Live-Acts zum Mitsingen." },
  { key: "Underground", emoji: "🕳️", desc: "Geheimtipps abseits vom Mainstream." },
  { key: "Rooftop", emoji: "🌆", desc: "Sonnenuntergang, Skyline, Sound." },
];

const EVENTS = [
  { city: "Berlin", name: "Neon Nights", venue: "Kraftwerk Halle", date: "12. Jul", category: "Club", price: "18€", emoji: "🪩" },
  { city: "Berlin", name: "Concrete Jungle", venue: "Warehouse 9", date: "19. Jul", category: "Underground", price: "15€", emoji: "🕳️" },
  { city: "Hamburg", name: "Hafenklang Open Air", venue: "Fischmarkt Bühne", date: "13. Jul", category: "Festival", price: "35€", emoji: "🎪" },
  { city: "Hamburg", name: "Sky Sessions", venue: "Elbe Rooftop", date: "20. Jul", category: "Rooftop", price: "22€", emoji: "🌆" },
  { city: "München", name: "Bavarian Bass", venue: "Werksgelände", date: "14. Jul", category: "Club", price: "20€", emoji: "🪩" },
  { city: "München", name: "Isar Live", venue: "Freilichtbühne", date: "21. Jul", category: "Konzert", price: "28€", emoji: "🎤" },
  { city: "Köln", name: "Rheinklang Festival", venue: "Rheinpark", date: "15. Jul", category: "Festival", price: "40€", emoji: "🎪" },
  { city: "Köln", name: "Underdome", venue: "Alte Fabrik", date: "22. Jul", category: "Warehouse", price: "16€", emoji: "🏭" },
  { city: "Frankfurt", name: "Skyline Beats", venue: "Maintower Roof", date: "16. Jul", category: "Rooftop", price: "25€", emoji: "🌆" },
  { city: "Frankfurt", name: "Bankenviertel Bass", venue: "Club Zentrale", date: "23. Jul", category: "Club", price: "18€", emoji: "🪩" },
  { city: "Stuttgart", name: "Kessel Beats", venue: "Alte Reithalle", date: "17. Jul", category: "Underground", price: "14€", emoji: "🕳️" },
  { city: "Stuttgart", name: "Schwabenklang", venue: "Liederhalle Hof", date: "24. Jul", category: "Konzert", price: "30€", emoji: "🎤" },
  { city: "Düsseldorf", name: "Altstadt Nights", venue: "Medienhafen Halle", date: "18. Jul", category: "Club", price: "19€", emoji: "🪩" },
  { city: "Düsseldorf", name: "Rhein Rooftop", venue: "Sky Lounge", date: "25. Jul", category: "Rooftop", price: "24€", emoji: "🌆" },
  { city: "Leipzig", name: "Waldstadt Warehouse", venue: "Alte Spinnerei", date: "19. Jul", category: "Warehouse", price: "15€", emoji: "🏭" },
  { city: "Leipzig", name: "Auensee Festival", venue: "Auensee Gelände", date: "26. Jul", category: "Festival", price: "38€", emoji: "🎪" },
  { city: "Zürich", name: "Zürisee Beats", venue: "Hafen Kran 3", date: "20. Jul", category: "Club", price: "25CHF", emoji: "🪩" },
  { city: "Zürich", name: "Underground ZH", venue: "Kellerclub X", date: "27. Jul", category: "Underground", price: "18CHF", emoji: "🕳️" },
  { city: "Basel", name: "Rheinfest", venue: "Rheinufer Bühne", date: "21. Jul", category: "Festival", price: "42CHF", emoji: "🎪" },
  { city: "Basel", name: "Messeturm Rooftop", venue: "Sky Bar Basel", date: "28. Jul", category: "Rooftop", price: "28CHF", emoji: "🌆" },
  { city: "Genf", name: "Lac Nights", venue: "Quai du Mont-Blanc", date: "22. Jul", category: "Konzert", price: "35CHF", emoji: "🎤" },
  { city: "Genf", name: "Jet d'Eau Warehouse", venue: "Zone Industrielle", date: "29. Jul", category: "Warehouse", price: "20CHF", emoji: "🏭" },
  { city: "Wien", name: "Prater Beats", venue: "Riesenrad Halle", date: "23. Jul", category: "Club", price: "22€", emoji: "🪩" },
  { city: "Wien", name: "Donaukanal Underground", venue: "Kanal Deck", date: "30. Jul", category: "Underground", price: "16€", emoji: "🕳️" },
  { city: "Salzburg", name: "Festungsfest", venue: "Festung Hohensalzburg", date: "24. Jul", category: "Festival", price: "38€", emoji: "🎪" },
  { city: "Salzburg", name: "Altstadt Rooftop", venue: "Mönchsberg View", date: "31. Jul", category: "Rooftop", price: "26€", emoji: "🌆" },
];

const CITY_DESCRIPTIONS = {
  "Berlin": "Techno-Hauptstadt mit endloser Nacht",
  "Hamburg": "Hafenflair trifft Elektro-Sound",
  "München": "Bayerische Beats abseits der Wiesn",
  "Köln": "Rheinische Partymeile am Fluss",
  "Frankfurt": "Skyline-Clubs mit Banker-Vibe",
  "Stuttgart": "Kessel voller Underground-Sound",
  "Düsseldorf": "Altstadt bei Tag, Beats bei Nacht",
  "Leipzig": "Hypezig für die Techno-Szene",
  "Zürich": "Schweizer Beats am Fluss",
  "Basel": "Grenzstadt mit Club-Kultur",
  "Genf": "Seeblick trifft Electronic Sound",
  "Wien": "Kaiserstadt mit Underground-Szene",
  "Salzburg": "Mozart bei Tag, Bass bei Nacht",
};

let activeCity = null;
let activeCategory = null;

/* ---------- Demo-Auth (localStorage, bis echtes Firebase-Backend angebunden ist) ---------- */

function loadUsers() {
  return JSON.parse(localStorage.getItem("nl_users") || "[]");
}
function saveUsers(users) {
  localStorage.setItem("nl_users", JSON.stringify(users));
}
function getSessionEmail() {
  return localStorage.getItem("nl_session");
}
function setSessionEmail(email) {
  if (email) localStorage.setItem("nl_session", email);
  else localStorage.removeItem("nl_session");
}
function getCurrentUser() {
  const email = getSessionEmail();
  if (!email) return null;
  return loadUsers().find(u => u.email === email) || null;
}
function isAdmin() {
  const u = getCurrentUser();
  return !!u && u.role === "admin";
}
function initials(name) {
  return name.split(" ").map(p => p[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
}

function registerUser({ name, email, password, role }) {
  const users = loadUsers();
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: "Diese E-Mail ist bereits registriert." };
  }
  users.push({ name, email, password, role: role === "admin" ? "admin" : "user", provider: "password" });
  saveUsers(users);
  setSessionEmail(email);
  return { ok: true };
}

function loginUser(email, password) {
  const users = loadUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.password !== password) return { ok: false, error: "E-Mail oder Passwort ist falsch." };
  setSessionEmail(user.email);
  return { ok: true };
}

function loginDemoProvider(provider) {
  const email = `demo-${provider}@nightlive.app`;
  const users = loadUsers();
  let user = users.find(u => u.email === email);
  if (!user) {
    user = { name: provider === "google" ? "Google Demo-User" : "Apple Demo-User", email, password: null, role: "user", provider };
    users.push(user);
    saveUsers(users);
  }
  setSessionEmail(email);
}

function logout() {
  setSessionEmail(null);
  renderAuthArea();
  closeModal();
}

/* ---------- Eigene Events (localStorage) ---------- */

function loadCustomEvents() {
  return JSON.parse(localStorage.getItem("nl_custom_events") || "[]");
}
function saveCustomEvents(events) {
  localStorage.setItem("nl_custom_events", JSON.stringify(events));
}
function allEvents() {
  return [...EVENTS, ...loadCustomEvents()];
}

/* ---------- Modal-Helfer ---------- */

function openModal(innerHTML, opts = {}) {
  const root = document.getElementById("modalRoot");
  root.innerHTML = `
    <div class="modal-overlay" id="modalOverlay">
      <div class="modal ${opts.wide ? "modal-wide" : ""}">
        <button class="modal-close" id="modalClose" aria-label="Schließen">&times;</button>
        ${innerHTML}
      </div>
    </div>
  `;
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "modalOverlay") closeModal();
  });
}
function closeModal() {
  document.getElementById("modalRoot").innerHTML = "";
}

/* ---------- Poster / Beschreibung ---------- */

function posterGradient(category) {
  const map = {
    "Club": "linear-gradient(135deg,#ff2fd0,#6c3bff)",
    "Underground": "linear-gradient(135deg,#2a2740,#6c3bff)",
    "Festival": "linear-gradient(135deg,#22e0d0,#6c3bff)",
    "Rooftop": "linear-gradient(135deg,#ff9d2f,#ff2fd0)",
    "Konzert": "linear-gradient(135deg,#6c3bff,#22e0d0)",
    "Warehouse": "linear-gradient(135deg,#3a3550,#ff2fd0)",
  };
  return map[category] || "linear-gradient(135deg,#6c3bff,#22e0d0)";
}

/* ---------- Events rendern + filtern ---------- */

function renderEvents() {
  const grid = document.getElementById("eventsGrid");
  const title = document.getElementById("eventsTitle");
  const filtersWrap = document.getElementById("activeFilters");

  let list = allEvents();
  if (activeCity) list = list.filter(e => e.city === activeCity);
  if (activeCategory) list = list.filter(e => e.category === activeCategory);
  if (!activeCity && !activeCategory) list = list.slice(0, 8);

  title.textContent = activeCity && activeCategory ? `${activeCategory} in ${activeCity}`
    : activeCity ? `Events in ${activeCity}`
    : activeCategory ? `${activeCategory}-Events`
    : "Trending Events";

  const tags = [];
  if (activeCity) tags.push({ label: activeCity, clear: () => { activeCity = null; syncCityUI(); renderEvents(); } });
  if (activeCategory) tags.push({ label: activeCategory, clear: () => { activeCategory = null; syncCategoryUI(); renderEvents(); } });
  filtersWrap.innerHTML = tags.map((t, i) => `<button type="button" class="filter-tag" data-i="${i}">${t.label} ✕</button>`).join("");
  filtersWrap.querySelectorAll(".filter-tag").forEach((btn, i) => btn.addEventListener("click", tags[i].clear));

  grid.innerHTML = list.map(e => `
    <article class="event-card">
      <div class="event-poster" style="background:${posterGradient(e.category)}">${e.emoji}</div>
      <div class="event-body">
        <div class="event-meta"><span>${e.category}</span><span>${e.city}</span></div>
        <h3>${e.name}</h3>
        <p class="event-venue">${e.venue} · ${e.date}</p>
        <div class="event-footer">
          <span class="event-price">${e.price}</span>
          <span>Details →</span>
        </div>
      </div>
    </article>
  `).join("") || `<p>Keine Events gefunden – probier eine andere Stadt oder Kategorie.</p>`;

  grid.querySelectorAll(".event-card").forEach((card, idx) => {
    card.addEventListener("click", () => openEventModal(list[idx]));
  });
}

function openEventModal(event) {
  const flavor = CATEGORIES.find(c => c.key === event.category)?.desc || "";
  openModal(`
    <div class="event-modal">
      <div class="event-modal-poster" style="background:${posterGradient(event.category)}">${event.emoji}</div>
      <div class="event-meta"><span>${event.category}</span><span>${event.city}</span></div>
      <h2>${event.name}</h2>
      <p class="modal-sub">${event.venue} · ${event.date}</p>
      <p>${flavor}</p>
      <div class="event-modal-footer">
        <span class="event-price">${event.price}</span>
        <button class="btn btn-primary" disabled title="Demo – Ticket-Kauf folgt mit echtem Backend">Tickets sichern (Demo)</button>
      </div>
    </div>
  `);
}

/* ---------- Städte ---------- */

function syncCityUI() {
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.city === activeCity));
  const input = document.getElementById("citySearch");
  if (input) input.value = activeCity || "";
}

function selectCity(city) {
  activeCity = city;
  syncCityUI();
  document.getElementById("suggestions").classList.remove("open");
  renderEvents();
}

function renderCityChips() {
  const wrap = document.getElementById("cityChips");
  wrap.innerHTML = CITIES.map(c => `<button type="button" class="chip" data-city="${c.name}">${c.name}</button>`).join("");
  wrap.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => selectCity(btn.dataset.city));
  });
}

function renderCitiesGrid() {
  const grid = document.getElementById("citiesGrid");
  grid.innerHTML = CITIES.map(c => `
    <div class="city-card" data-city="${c.name}">
      <span class="city-country">${c.country}</span>
      <h3>${c.name}</h3>
      <p>${CITY_DESCRIPTIONS[c.name]}</p>
    </div>
  `).join("");
  grid.querySelectorAll(".city-card").forEach(card => {
    card.addEventListener("click", () => {
      selectCity(card.dataset.city);
      document.getElementById("events").scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ---------- Kategorien ---------- */

function syncCategoryUI() {
  document.querySelectorAll(".category-card").forEach(c => c.classList.toggle("active", c.dataset.category === activeCategory));
}

function selectCategory(key) {
  activeCategory = (activeCategory === key) ? null : key;
  syncCategoryUI();
  renderEvents();
}

function renderCategoryGrid() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = CATEGORIES.map(c => `
    <div class="category-card" data-category="${c.key}">
      <span class="cat-emoji">${c.emoji}</span>
      <h3>${c.key}</h3>
      <p>${c.desc}</p>
    </div>
  `).join("");
  grid.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
      selectCategory(card.dataset.category);
      document.getElementById("events").scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ---------- Suche ---------- */

function setupSearch() {
  const input = document.getElementById("citySearch");
  const suggestions = document.getElementById("suggestions");
  const form = document.getElementById("searchForm");

  input.addEventListener("input", () => {
    const val = input.value.trim().toLowerCase();
    if (!val) { suggestions.classList.remove("open"); return; }
    const matches = CITIES.filter(c => c.name.toLowerCase().includes(val) || c.country.toLowerCase().includes(val));
    if (matches.length === 0) { suggestions.classList.remove("open"); return; }
    suggestions.innerHTML = matches.map(c => `<button type="button" data-city="${c.name}">${c.name}, ${c.country}</button>`).join("");
    suggestions.classList.add("open");
    suggestions.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => selectCity(btn.dataset.city));
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-field")) suggestions.classList.remove("open");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    const match = CITIES.find(c => c.name.toLowerCase() === val.toLowerCase());
    selectCity(match ? match.name : null);
    document.getElementById("events").scrollIntoView({ behavior: "smooth" });
  });
}

/* ---------- Header / Auth-Bereich ---------- */

function renderAuthArea() {
  const area = document.getElementById("authArea");
  const user = getCurrentUser();
  if (!user) {
    area.innerHTML = `<button type="button" class="btn btn-primary btn-sm" id="loginBtn">Anmelden</button>`;
    document.getElementById("loginBtn").addEventListener("click", openAuthModal);
    return;
  }
  area.innerHTML = `
    <div class="user-menu">
      <button type="button" class="user-chip" id="userChipBtn"><span class="user-avatar">${initials(user.name)}</span>${user.name.split(" ")[0]} ▾</button>
      <div class="user-dropdown" id="userDropdown">
        <button type="button" data-action="profile">Profil</button>
        ${user.role === "admin" ? `<button type="button" data-action="admin">Admin-Bereich</button>` : ``}
        <button type="button" data-action="logout">Abmelden</button>
      </div>
    </div>
  `;
  const chipBtn = document.getElementById("userChipBtn");
  const dropdown = document.getElementById("userDropdown");
  chipBtn.addEventListener("click", () => dropdown.classList.toggle("open"));
  dropdown.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      dropdown.classList.remove("open");
      if (btn.dataset.action === "profile") openProfileModal();
      if (btn.dataset.action === "admin") openAdminModal();
      if (btn.dataset.action === "logout") logout();
    });
  });
}

function openAuthModal() {
  openModal(`
    <div class="auth-modal">
      <h2>Willkommen bei Nightlive</h2>
      <p class="modal-sub">Melde dich an, um Events zu speichern und dein Profil zu verwalten.</p>
      <div class="social-buttons">
        <button type="button" class="btn btn-social" id="googleLogin">Mit Google anmelden</button>
        <button type="button" class="btn btn-social" id="appleLogin">Mit Apple anmelden</button>
      </div>
      <p class="demo-note">Demo-Modus: Google-/Apple-Login ist simuliert, bis das echte Firebase-Backend angebunden ist. Nutze zum Testen des Admin-Bereichs am besten "Registrieren" mit Rolle "Admin".</p>
      <div class="auth-tabs">
        <button type="button" class="auth-tab active" data-tab="login">Anmelden</button>
        <button type="button" class="auth-tab" data-tab="register">Registrieren</button>
      </div>
      <form id="authForm" class="auth-form">
        <div class="auth-field register-only" hidden>
          <label>Name</label>
          <input type="text" id="authName" placeholder="Dein Name" />
        </div>
        <div class="auth-field">
          <label>E-Mail</label>
          <input type="email" id="authEmail" required placeholder="deine@email.de" />
        </div>
        <div class="auth-field">
          <label>Passwort</label>
          <input type="password" id="authPassword" required minlength="4" placeholder="••••••••" />
        </div>
        <div class="auth-field register-only role-field" hidden>
          <label>Rolle (nur Demo)</label>
          <div class="role-options">
            <label><input type="radio" name="authRole" value="user" checked /> Nutzer</label>
            <label><input type="radio" name="authRole" value="admin" /> Admin</label>
          </div>
        </div>
        <p class="auth-error" id="authError" hidden></p>
        <button type="submit" class="btn btn-primary" id="authSubmit">Anmelden</button>
      </form>
    </div>
  `);

  document.getElementById("googleLogin").addEventListener("click", () => {
    loginDemoProvider("google");
    renderAuthArea();
    closeModal();
  });
  document.getElementById("appleLogin").addEventListener("click", () => {
    loginDemoProvider("apple");
    renderAuthArea();
    closeModal();
  });

  const tabs = document.querySelectorAll(".auth-tab");
  const registerOnly = document.querySelectorAll(".register-only");
  const submitBtn = document.getElementById("authSubmit");
  let mode = "login";
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      mode = tab.dataset.tab;
      tabs.forEach(t => t.classList.toggle("active", t === tab));
      registerOnly.forEach(f => { f.hidden = mode !== "register"; });
      submitBtn.textContent = mode === "register" ? "Konto erstellen" : "Anmelden";
      document.getElementById("authError").hidden = true;
    });
  });

  document.getElementById("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;
    const errorEl = document.getElementById("authError");
    let result;
    if (mode === "register") {
      const name = document.getElementById("authName").value.trim() || email.split("@")[0];
      const role = document.querySelector('input[name="authRole"]:checked').value;
      result = registerUser({ name, email, password, role });
    } else {
      result = loginUser(email, password);
    }
    if (!result.ok) {
      errorEl.textContent = result.error;
      errorEl.hidden = false;
      return;
    }
    renderAuthArea();
    closeModal();
  });
}

function openProfileModal() {
  const user = getCurrentUser();
  if (!user) return;
  openModal(`
    <div class="profile-modal">
      <div class="profile-avatar">${initials(user.name)}</div>
      <h2>${user.name}</h2>
      <p class="modal-sub">${user.email}</p>
      <span class="role-badge ${user.role}">${user.role === "admin" ? "Admin" : "Nutzer"}</span>
      <form id="profileForm" class="auth-form">
        <div class="auth-field">
          <label>Anzeigename</label>
          <input type="text" id="profileName" value="${user.name}" />
        </div>
        <button type="submit" class="btn btn-primary">Speichern</button>
      </form>
    </div>
  `);
  document.getElementById("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const users = loadUsers();
    const idx = users.findIndex(u => u.email === user.email);
    users[idx].name = document.getElementById("profileName").value.trim() || users[idx].name;
    saveUsers(users);
    renderAuthArea();
    closeModal();
  });
}

/* ---------- Admin-Bereich ---------- */

function openAdminModal() {
  if (!isAdmin()) return;
  openModal(`
    <div class="admin-modal">
      <h2>Admin-Bereich</h2>
      <div class="auth-tabs">
        <button type="button" class="auth-tab active" data-admintab="users">Nutzer</button>
        <button type="button" class="auth-tab" data-admintab="events">Events</button>
      </div>
      <div id="adminUsers" class="admin-panel"></div>
      <div id="adminEvents" class="admin-panel" hidden></div>
    </div>
  `, { wide: true });

  const tabs = document.querySelectorAll("[data-admintab]");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.toggle("active", t === tab));
      document.getElementById("adminUsers").hidden = tab.dataset.admintab !== "users";
      document.getElementById("adminEvents").hidden = tab.dataset.admintab !== "events";
    });
  });

  renderAdminUsers();
  renderAdminEvents();
}

function renderAdminUsers() {
  const wrap = document.getElementById("adminUsers");
  const users = loadUsers();
  const me = getCurrentUser();
  wrap.innerHTML = `
    <p class="modal-sub">Registrierte Demo-Konten in diesem Browser (${users.length}).</p>
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Name</th><th>E-Mail</th><th>Rolle</th><th></th></tr></thead>
        <tbody>
          ${users.map(u => `
            <tr>
              <td>${u.name}</td>
              <td>${u.email}</td>
              <td>
                <select data-email="${u.email}" class="role-select">
                  <option value="user" ${u.role === "user" ? "selected" : ""}>Nutzer</option>
                  <option value="admin" ${u.role === "admin" ? "selected" : ""}>Admin</option>
                </select>
              </td>
              <td><button type="button" class="btn-icon-delete" data-delete="${u.email}" ${u.email === me.email ? "disabled" : ""}>🗑</button></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
  wrap.querySelectorAll(".role-select").forEach(sel => {
    sel.addEventListener("change", () => {
      const users = loadUsers();
      const u = users.find(x => x.email === sel.dataset.email);
      u.role = sel.value;
      saveUsers(users);
      renderAuthArea();
    });
  });
  wrap.querySelectorAll("[data-delete]").forEach(btn => {
    btn.addEventListener("click", () => {
      let users = loadUsers();
      users = users.filter(u => u.email !== btn.dataset.delete);
      saveUsers(users);
      renderAdminUsers();
    });
  });
}

function renderAdminEvents() {
  const wrap = document.getElementById("adminEvents");
  const custom = loadCustomEvents();
  wrap.innerHTML = `
    <p class="modal-sub">Eigene Events hinzufügen (liegen nur in diesem Browser, bis ein echtes Backend angebunden ist).</p>
    <form id="addEventForm" class="auth-form admin-event-form">
      <div class="auth-field"><label>Name</label><input type="text" id="evName" required /></div>
      <div class="auth-field"><label>Stadt</label>
        <select id="evCity">${CITIES.map(c => `<option value="${c.name}">${c.name}</option>`).join("")}</select>
      </div>
      <div class="auth-field"><label>Venue</label><input type="text" id="evVenue" required /></div>
      <div class="auth-field"><label>Datum</label><input type="text" id="evDate" placeholder="z.B. 15. Aug" required /></div>
      <div class="auth-field"><label>Kategorie</label>
        <select id="evCategory">${CATEGORIES.map(c => `<option value="${c.key}">${c.key}</option>`).join("")}</select>
      </div>
      <div class="auth-field"><label>Preis</label><input type="text" id="evPrice" placeholder="z.B. 20€" required /></div>
      <button type="submit" class="btn btn-primary">Event hinzufügen</button>
    </form>
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Name</th><th>Stadt</th><th>Kategorie</th><th></th></tr></thead>
        <tbody>
          ${custom.map(e => `
            <tr>
              <td>${e.name}</td>
              <td>${e.city}</td>
              <td>${e.category}</td>
              <td><button type="button" class="btn-icon-delete" data-delete-event="${e.id}">🗑</button></td>
            </tr>
          `).join("") || `<tr><td colspan="4">Noch keine eigenen Events.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
  document.getElementById("addEventForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const category = document.getElementById("evCategory").value;
    const events = loadCustomEvents();
    events.push({
      id: "custom-" + Date.now(),
      name: document.getElementById("evName").value.trim(),
      city: document.getElementById("evCity").value,
      venue: document.getElementById("evVenue").value.trim(),
      date: document.getElementById("evDate").value.trim(),
      category,
      price: document.getElementById("evPrice").value.trim(),
      emoji: CATEGORIES.find(c => c.key === category)?.emoji || "🎉",
    });
    saveCustomEvents(events);
    renderAdminEvents();
    renderEvents();
  });
  wrap.querySelectorAll("[data-delete-event]").forEach(btn => {
    btn.addEventListener("click", () => {
      let events = loadCustomEvents();
      events = events.filter(ev => ev.id !== btn.dataset.deleteEvent);
      saveCustomEvents(events);
      renderAdminEvents();
      renderEvents();
    });
  });
}

/* ---------- Nav / Newsletter ---------- */

function setupNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
}

function setupNewsletter() {
  const form = document.getElementById("newsletterForm");
  const note = document.getElementById("newsletterNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "Danke! Du bekommst bald die heißesten Events zugeschickt.";
    form.reset();
  });
}

document.addEventListener("click", (e) => {
  const dropdown = document.getElementById("userDropdown");
  if (dropdown && dropdown.classList.contains("open") && !e.target.closest(".user-menu")) {
    dropdown.classList.remove("open");
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderCityChips();
renderCitiesGrid();
renderCategoryGrid();
renderEvents();
setupSearch();
setupNav();
setupNewsletter();
renderAuthArea();
