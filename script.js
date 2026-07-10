const CITIES = ["Berlin", "Hamburg", "München", "Köln", "Frankfurt", "Stuttgart", "Düsseldorf", "Leipzig"];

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
};

let activeCity = null;

function renderEvents() {
  const grid = document.getElementById("eventsGrid");
  const title = document.getElementById("eventsTitle");
  const resetBtn = document.getElementById("resetFilter");
  const list = activeCity ? EVENTS.filter(e => e.city === activeCity) : EVENTS.slice(0, 8);

  title.textContent = activeCity ? `Events in ${activeCity}` : "Trending Events";
  resetBtn.hidden = !activeCity;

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
  `).join("") || `<p>Keine Events für diese Stadt gefunden – schau bald wieder vorbei.</p>`;
}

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

function renderCityChips() {
  const wrap = document.getElementById("cityChips");
  wrap.innerHTML = CITIES.map(c => `<button type="button" class="chip" data-city="${c}">${c}</button>`).join("");
  wrap.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => selectCity(btn.dataset.city));
  });
}

function renderCitiesGrid() {
  const grid = document.getElementById("citiesGrid");
  grid.innerHTML = CITIES.map(c => `
    <div class="city-card" data-city="${c}">
      <h3>${c}</h3>
      <p>${CITY_DESCRIPTIONS[c]}</p>
    </div>
  `).join("");
  grid.querySelectorAll(".city-card").forEach(card => {
    card.addEventListener("click", () => {
      selectCity(card.dataset.city);
      document.getElementById("events").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function selectCity(city) {
  activeCity = city;
  document.getElementById("citySearch").value = city;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.city === city));
  document.getElementById("suggestions").classList.remove("open");
  renderEvents();
}

function setupSearch() {
  const input = document.getElementById("citySearch");
  const suggestions = document.getElementById("suggestions");
  const form = document.getElementById("searchForm");

  input.addEventListener("input", () => {
    const val = input.value.trim().toLowerCase();
    if (!val) { suggestions.classList.remove("open"); return; }
    const matches = CITIES.filter(c => c.toLowerCase().includes(val));
    if (matches.length === 0) { suggestions.classList.remove("open"); return; }
    suggestions.innerHTML = matches.map(c => `<button type="button">${c}</button>`).join("");
    suggestions.classList.add("open");
    suggestions.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => selectCity(btn.textContent));
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-field")) suggestions.classList.remove("open");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    const match = CITIES.find(c => c.toLowerCase() === val.toLowerCase());
    selectCity(match || null);
    document.getElementById("events").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("resetFilter").addEventListener("click", () => {
    activeCity = null;
    input.value = "";
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    renderEvents();
  });
}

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

document.getElementById("year").textContent = new Date().getFullYear();
renderCityChips();
renderCitiesGrid();
renderEvents();
setupSearch();
setupNav();
setupNewsletter();
