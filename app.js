// ── Destination Packages ──
const destinations = [
  // ASIA
  {
    id: 1, title: "Vietnam Cultural Odyssey",
    subtitle: "Hanoi · Ha Long Bay · Hoi An",
    region: "asia", regionLabel: "Asia", country: "Vietnam",
    category: "Culture", duration: "10 Days", price: 2299,
    description: "Cruise Ha Long Bay's emerald waters, stroll the ancient lantern-lit streets of Hoi An, and taste the flavours of the North.",
    img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=700&q=80"
  },
  {
    id: 2, title: "Thailand Experience",
    subtitle: "Bangkok · Hua Hin · Phuket",
    region: "asia", regionLabel: "Asia", country: "Thailand",
    category: "Culture", duration: "8 Days", price: 1999,
    description: "Temple adventures in Bangkok, pristine beach resorts in Phuket, and the warmth of Thai hospitality at every turn.",
    img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=700&q=80"
  },
  {
    id: 3, title: "Japan Zen & Culture",
    subtitle: "Tokyo · Kyoto · Osaka",
    region: "asia", regionLabel: "Asia", country: "Japan",
    category: "Culture", duration: "12 Days", price: 3499,
    description: "Experience traditional ryokan stays, ancient temples, and witness the magic of cherry blossom season across Japan's most iconic cities.",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=700&q=80"
  },
  {
    id: 4, title: "Bali Wellness Retreat",
    subtitle: "Ubud · Seminyak · Nusa Dua",
    region: "asia", regionLabel: "Asia", country: "Indonesia",
    category: "Wellness", duration: "7 Days", price: 1799,
    description: "Sunrise yoga in Ubud's terraced rice paddies, traditional Balinese spa rituals, and sunset views over the Indian Ocean.",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700&q=80"
  },
  {
    id: 5, title: "South Korea Discovery",
    subtitle: "Seoul · Jeju Island",
    region: "asia", regionLabel: "Asia", country: "South Korea",
    category: "Culture", duration: "9 Days", price: 2799,
    description: "Explore Jeju Island's volcanic landscapes and discover Seoul's extraordinary blend of ancient tradition and modern innovation.",
    img: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=700&q=80"
  },
  // EUROPE
  {
    id: 6, title: "Scotland Highlands Tour",
    subtitle: "Edinburgh · Highlands · St Andrews",
    region: "europe", regionLabel: "Europe", country: "Scotland",
    category: "Adventure", duration: "8 Days", price: 3299,
    description: "Dramatic highland landscapes, whisky distillery tours, castle stays, and the timeless charm of Scotland's coast and cities.",
    img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=700&q=80"
  },
  {
    id: 7, title: "Portugal Algarve Escape",
    subtitle: "Lagos · Vale do Lobo · Vilamoura",
    region: "europe", regionLabel: "Europe", country: "Portugal",
    category: "Leisure", duration: "7 Days", price: 2199,
    description: "Sun-soaked cliffs above the Atlantic, luxury villa accommodation, and the finest seafood restaurants along the Algarve coast.",
    img: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=700&q=80"
  },
  {
    id: 8, title: "Ireland Grand Tour",
    subtitle: "Dublin · Killarney · Old Head",
    region: "europe", regionLabel: "Europe", country: "Ireland",
    category: "Adventure", duration: "9 Days", price: 2899,
    description: "Dramatic clifftops, emerald green countryside, ancient castles, and the warmest hospitality in the world.",
    img: "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=700&q=80"
  },
  {
    id: 9, title: "Swiss Alpine Escape",
    subtitle: "Zurich · Crans-Montana · Geneva",
    region: "europe", regionLabel: "Europe", country: "Switzerland",
    category: "Luxury", duration: "6 Days", price: 3799,
    description: "Snow-capped Alps, Michelin-starred dining, private cable car rides, and some of Europe's most exclusive mountain resorts.",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80"
  },
  {
    id: 10, title: "Paris & French Riviera",
    subtitle: "Paris · Nice · Cannes",
    region: "europe", regionLabel: "Europe", country: "France",
    category: "Luxury", duration: "5 Days", price: 1699,
    description: "The romance of Paris, the glamour of Cannes, and the azure waters of the Côte d'Azur — an unforgettable French escape.",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700&q=80"
  },
  // MIDDLE EAST
  {
    id: 11, title: "Dubai Desert Experience",
    subtitle: "Dubai · Jumeirah · Palm",
    region: "middle-east", regionLabel: "Middle East", country: "UAE",
    category: "Luxury", duration: "6 Days", price: 2499,
    description: "5-star resorts on the Palm, desert safari adventures, world-class dining, and Dubai's extraordinary skyline at every turn.",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700&q=80"
  },
  {
    id: 12, title: "Abu Dhabi Discovery",
    subtitle: "Abu Dhabi · Yas Island · Saadiyat",
    region: "middle-east", regionLabel: "Middle East", country: "UAE",
    category: "Culture", duration: "5 Days", price: 1999,
    description: "The Sheikh Zayed Grand Mosque, Louvre Abu Dhabi, Yas Island thrills, and pristine beaches on Saadiyat Island.",
    img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=700&q=80"
  },
  {
    id: 13, title: "Oman Luxury Retreat",
    subtitle: "Muscat · Wahiba Sands · Salalah",
    region: "middle-east", regionLabel: "Middle East", country: "Oman",
    category: "Luxury", duration: "7 Days", price: 2299,
    description: "Ancient Muscat souks, dramatic desert dunes, pristine Arabian Sea beaches, and Oman's finest luxury beach resorts.",
    img: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=700&q=80"
  },
  {
    id: 14, title: "Saudi Arabia Explorer",
    subtitle: "Riyadh · AlUla · Jeddah",
    region: "middle-east", regionLabel: "Middle East", country: "Saudi Arabia",
    category: "Adventure", duration: "6 Days", price: 2799,
    description: "Discover the ancient Nabataean ruins of AlUla, the vibrant culture of Riyadh, and the historic port city of Jeddah.",
    img: "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=700&q=80"
  }
];

// ── Golf Events Data ──
const golfEvents = [
  { id: 1, title: "The Masters Tournament", venue: "Augusta National GC", city: "Augusta, GA", country: "USA", region: "USA", flag: "🇺🇸", date: "Apr 6 – 13, 2026", sortDate: "2026-04-06", month: 4, label: "Major", price: 799, img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80" },
  { id: 2, title: "The Open Championship", venue: "Royal St George's", city: "Sandwich, England", country: "UK", region: "UK", flag: "🇬🇧", date: "Jul 14 – 20, 2026", sortDate: "2026-07-14", month: 7, label: "Major", price: 1099, img: "https://images.unsplash.com/photo-1592919505780-303950717480?w=600&q=80" },
  { id: 3, title: "Ryder Cup", venue: "Bethpage Black", city: "Farmingdale, NY", country: "USA", region: "USA", flag: "🇺🇸", date: "Sep 25 – 27, 2026", sortDate: "2026-09-25", month: 9, label: "Major", price: 1499, img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80" },
  { id: 4, title: "Genesis Invitational", venue: "Riviera Country Club", city: "Los Angeles, CA", country: "USA", region: "USA", flag: "🇺🇸", date: "Feb 12 – 15, 2026", sortDate: "2026-02-12", month: 2, label: "PGA Tour", price: 499, img: "https://images.unsplash.com/photo-1601794600468-b0f4e30f3ddd?w=600&q=80" },
  { id: 5, title: "Arnold Palmer Invitational", venue: "Bay Hill Club & Lodge", city: "Orlando, FL", country: "USA", region: "USA", flag: "🇺🇸", date: "Mar 5 – 8, 2026", sortDate: "2026-03-05", month: 3, label: "PGA Tour", price: 549, img: "https://images.unsplash.com/photo-1510096187546-ce24073eb0a1?w=600&q=80" },
  { id: 6, title: "Scottish Amateur Championship", venue: "Royal Troon GC", city: "Troon, Scotland", country: "UK", region: "UK", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", date: "Jun 1 – 6, 2026", sortDate: "2026-06-01", month: 6, label: "Amateur", price: 299, img: "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?w=600&q=80" },
  { id: 7, title: "Pebble Beach Golf Getaway", venue: "Pebble Beach GL", city: "Pebble Beach, CA", country: "USA", region: "USA", flag: "🇺🇸", date: "May 10 – 14, 2026", sortDate: "2026-05-10", month: 5, label: "Golf Getaway", price: 2499, img: "https://images.unsplash.com/photo-1625602812206-5ec545ca1231?w=600&q=80" },
  { id: 8, title: "Algarve Golf Experience", venue: "Vale do Lobo Resort", city: "Algarve", country: "Portugal", region: "Europe", flag: "🇵🇹", date: "Oct 3 – 8, 2026", sortDate: "2026-10-03", month: 10, label: "Golf Getaway", price: 1899, img: "https://images.unsplash.com/photo-1556069258-c4a897f1db6c?w=600&q=80" },
  { id: 9, title: "US Open Championship", venue: "Pinehurst No. 2", city: "Pinehurst, NC", country: "USA", region: "USA", flag: "🇺🇸", date: "Jun 15 – 21, 2026", sortDate: "2026-06-15", month: 6, label: "Major", price: 899, img: "https://images.unsplash.com/photo-1574002453622-0720b8a5fcd3?w=600&q=80" },
  { id: 10, title: "BMW PGA Championship", venue: "Wentworth Club", city: "Virginia Water, England", country: "UK", region: "UK", flag: "🇬🇧", date: "Sep 17 – 20, 2026", sortDate: "2026-09-17", month: 9, label: "DP World Tour", price: 449, img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80" },
  { id: 11, title: "Hero Indian Open", venue: "DLF Golf & Country Club", city: "New Delhi", country: "India", region: "Asia", flag: "🇮🇳", date: "Mar 19 – 22, 2026", sortDate: "2026-03-19", month: 3, label: "DP World Tour", price: 379, img: "https://images.unsplash.com/photo-1592919505780-303950717480?w=600&q=80" },
  { id: 12, title: "Japan Golf Tour Championship", venue: "Accordia Golf Narashino CC", city: "Chiba, Tokyo", country: "Japan", region: "Asia", flag: "🇯🇵", date: "Nov 5 – 8, 2026", sortDate: "2026-11-05", month: 11, label: "DP World Tour", price: 599, img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80" },
  { id: 13, title: "DP World Tour Championship", venue: "Jumeirah Golf Estates", city: "Dubai", country: "UAE", region: "Middle East", flag: "🇦🇪", date: "Nov 19 – 22, 2026", sortDate: "2026-11-19", month: 11, label: "DP World Tour", price: 1299, img: "https://images.unsplash.com/photo-1601794600468-b0f4e30f3ddd?w=600&q=80" },
  { id: 14, title: "Australian Open Golf", venue: "Kingston Heath GC", city: "Melbourne", country: "Australia", region: "Oceania", flag: "🇦🇺", date: "Nov 26 – 29, 2026", sortDate: "2026-11-26", month: 11, label: "PGA Tour", price: 699, img: "https://images.unsplash.com/photo-1625602812206-5ec545ca1231?w=600&q=80" },
  { id: 15, title: "Irish Open", venue: "Royal County Down GC", city: "Newcastle, N. Ireland", country: "UK", region: "UK", flag: "🇬🇧", date: "May 28 – 31, 2026", sortDate: "2026-05-28", month: 5, label: "DP World Tour", price: 529, img: "https://images.unsplash.com/photo-1510096187546-ce24073eb0a1?w=600&q=80" },
  { id: 16, title: "Omega European Masters", venue: "Crans-sur-Sierre GC", city: "Crans-Montana", country: "Switzerland", region: "Europe", flag: "🇨🇭", date: "Aug 27 – 30, 2026", sortDate: "2026-08-27", month: 8, label: "DP World Tour", price: 849, img: "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?w=600&q=80" },
  { id: 17, title: "South Korea Golf Getaway", venue: "Nine Bridges Club", city: "Jeju Island", country: "South Korea", region: "Asia", flag: "🇰🇷", date: "Sep 5 – 10, 2026", sortDate: "2026-09-05", month: 9, label: "Golf Getaway", price: 2199, img: "https://images.unsplash.com/photo-1556069258-c4a897f1db6c?w=600&q=80" },
  { id: 18, title: "French Open (Open de France)", venue: "Le Golf National", city: "Paris", country: "France", region: "Europe", flag: "🇫🇷", date: "Jul 2 – 5, 2026", sortDate: "2026-07-02", month: 7, label: "DP World Tour", price: 699, img: "https://images.unsplash.com/photo-1574002453622-0720b8a5fcd3?w=600&q=80" },
  { id: 19, title: "PGA Championship", venue: "Quail Hollow Club", city: "Charlotte, NC", country: "USA", region: "USA", flag: "🇺🇸", date: "May 14 – 17, 2026", sortDate: "2026-05-14", month: 5, label: "Major", price: 949, img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80" },
  { id: 20, title: "New Zealand Golf Classic", venue: "The Hills Golf Club", city: "Queenstown", country: "New Zealand", region: "Oceania", flag: "🇳🇿", date: "Dec 3 – 6, 2026", sortDate: "2026-12-03", month: 12, label: "Golf Getaway", price: 2799, img: "https://images.unsplash.com/photo-1592919505780-303950717480?w=600&q=80" }
];

// ── Timeline Month Data ──
const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
let activeMonth = 3; // March 2026 = current

// ── Destination Filter ──
let activeRegion = "all";

function filterDest(region) {
  activeRegion = region;
  document.querySelectorAll('.dtab').forEach(t => {
    t.classList.toggle('active', t.dataset.r === region);
  });
  renderDestinations();
}

function scrollToDest() {
  const el = document.getElementById('destinations');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderDestinations() {
  const grid = document.getElementById('destGrid');
  if (!grid) return;
  const filtered = activeRegion === 'all'
    ? destinations
    : destinations.filter(d => d.region === activeRegion);

  grid.innerHTML = filtered.map(d => `
    <div class="dcard fade-up">
      <div class="dcard-img">
        <img src="${d.img}" alt="${d.title}" loading="lazy" />
        <div class="dcard-badges">
          <span class="badge-region">${d.regionLabel}</span>
          <span class="badge-cat">${d.category}</span>
        </div>
      </div>
      <div class="dcard-body">
        <div class="dcard-dest">${d.country} · ${d.subtitle}</div>
        <h3>${d.title}</h3>
        <p>${d.description}</p>
        <div class="dcard-footer">
          <div class="dcard-meta">
            <span class="dcard-dur">${d.duration}</span>
            <span class="dcard-price">
              <span class="dcard-price-from">from </span>$${d.price.toLocaleString()}
            </span>
          </div>
          <button class="dcard-book" data-tally-open="dWPe9V" data-tally-layout="modal" data-tally-width="480">Book Now</button>
        </div>
      </div>
    </div>
  `).join('');

  // Reload tally embeds for new buttons
  if (window.Tally) window.Tally.loadEmbeds();

  // Trigger fade-up animations
  requestAnimationFrame(() => {
    grid.querySelectorAll('.fade-up').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 80);
    });
  });
}

// ── Timeline ──
function renderTimeline() {
  renderTimelineMonths();
  renderTimelineCards();
}

function renderTimelineMonths() {
  const el = document.getElementById('timelineMonths');
  if (!el) return;
  el.innerHTML = months.map((m, i) => `
    <div class="tmonth ${i + 1 === activeMonth ? 'active' : ''}" onclick="selectMonth(${i + 1})">
      <div class="tmonth-dot"></div>
      <div class="tmonth-label">${m}</div>
    </div>
  `).join('');
}

function selectMonth(month) {
  activeMonth = month;
  renderTimelineMonths();
  renderTimelineCards();
}

function renderTimelineCards() {
  const el = document.getElementById('timelineCards');
  if (!el) return;
  let eventsForMonth = golfEvents.filter(e => e.month === activeMonth);
  // Show up to 2; if fewer, show upcoming instead
  if (eventsForMonth.length === 0) {
    eventsForMonth = golfEvents
      .filter(e => e.month > activeMonth)
      .sort((a, b) => a.sortDate.localeCompare(b.sortDate))
      .slice(0, 2);
  }
  const show = eventsForMonth.slice(0, 2);
  if (show.length === 0) {
    el.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:rgba(255,255,255,0.4)">No events found for this month</div>`;
    return;
  }
  el.innerHTML = show.map(e => `
    <div class="wev-card" data-tally-open="dWPe9V" data-tally-layout="modal" data-tally-width="480">
      <span class="wev-badge">${e.label}</span>
      <div class="wev-content">
        <div class="wev-date">${e.date}</div>
        <div class="wev-title">${e.title}</div>
        <div class="wev-loc">${e.flag} ${e.city} · from $${e.price.toLocaleString()}</div>
      </div>
    </div>
  `).join('');
  if (window.Tally) window.Tally.loadEmbeds();
}

// ── Golf Events Table (golf.html) ──
const categoryColors = {
  "Major":        { bg: "#fef3c7", text: "#92400e" },
  "PGA Tour":     { bg: "#d1fae5", text: "#065f46" },
  "DP World Tour":{ bg: "#e0f2fe", text: "#0369a1" },
  "Amateur":      { bg: "#ede9fe", text: "#5b21b6" },
  "Golf Getaway": { bg: "#fce7f3", text: "#9d174d" }
};

function renderTable() {
  const search  = document.getElementById("tableSearch")?.value.toLowerCase() || "";
  const region  = document.getElementById("regionFilter")?.value || "";
  const type    = document.getElementById("typeFilter")?.value || "";
  const sort    = document.getElementById("sortFilter")?.value || "date";
  const tbody   = document.getElementById("eventsTableBody");
  const empty   = document.getElementById("tableEmpty");
  const summary = document.getElementById("tableSummary");
  if (!tbody) return;

  let filtered = golfEvents.filter(e => {
    const matchSearch = !search ||
      e.title.toLowerCase().includes(search) ||
      e.city.toLowerCase().includes(search) ||
      e.country.toLowerCase().includes(search) ||
      e.venue.toLowerCase().includes(search);
    const matchRegion = !region || e.region === region;
    const matchType   = !type   || e.label === type;
    return matchSearch && matchRegion && matchType;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sort === "date")       return a.sortDate.localeCompare(b.sortDate);
    if (sort === "price-asc")  return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "name")       return a.title.localeCompare(b.title);
    return 0;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = "";
    empty.style.display = "block";
    summary.textContent = "";
  } else {
    empty.style.display = "none";
    summary.textContent = `Showing ${filtered.length} event${filtered.length !== 1 ? "s" : ""}`;
    tbody.innerHTML = filtered.map(e => {
      const colors = categoryColors[e.label] || { bg: "#f3f4f6", text: "#374151" };
      return `
        <tr>
          <td><span class="td-title">${e.title}</span></td>
          <td>${e.flag} ${e.city}<br/><span class="td-sub">${e.venue}</span></td>
          <td>${e.country}</td>
          <td><span class="region-pill">${e.region}</span></td>
          <td class="td-date">${e.date}</td>
          <td><span class="type-pill" style="background:${colors.bg};color:${colors.text}">${e.label}</span></td>
          <td class="td-price">$${e.price.toLocaleString()}<span class="td-sub"> /person</span></td>
          <td><button class="btn-sm" data-tally-open="dWPe9V" data-tally-layout="modal" data-tally-width="480">Book</button></td>
        </tr>`;
    }).join("");
    if (window.Tally) window.Tally.loadEmbeds();
  }
}

// ── Nav ──
function toggleNav() {
  document.getElementById('navLinks')?.classList.toggle('open');
}

// Sticky nav scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ── Scroll fade-in observer ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

function observeFadeUps() {
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  // Home page
  if (document.getElementById('destGrid')) {
    renderDestinations();
  }
  if (document.getElementById('timelineMonths')) {
    renderTimeline();
  }
  // Golf page
  if (document.getElementById('eventsTableBody')) {
    renderTable();
  }
  observeFadeUps();
});
