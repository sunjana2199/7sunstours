// ── Event Data ──
const events = [
  {
    id: 1,
    title: "The Masters Tournament",
    venue: "Augusta National GC",
    city: "Augusta, GA",
    country: "USA",
    region: "USA",
    flag: "🇺🇸",
    date: "Apr 6 – 13, 2026",
    sortDate: "2026-04-06",
    category: "major",
    label: "Major",
    price: 799,
    img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80"
  },
  {
    id: 2,
    title: "The Open Championship",
    venue: "Royal St George's",
    city: "Sandwich, England",
    country: "UK",
    region: "UK",
    flag: "🇬🇧",
    date: "Jul 14 – 20, 2026",
    sortDate: "2026-07-14",
    category: "major",
    label: "Major",
    price: 1099,
    img: "https://images.unsplash.com/photo-1592919505780-303950717480?w=600&q=80"
  },
  {
    id: 3,
    title: "Ryder Cup",
    venue: "Bethpage Black",
    city: "Farmingdale, NY",
    country: "USA",
    region: "USA",
    flag: "🇺🇸",
    date: "Sep 25 – 27, 2026",
    sortDate: "2026-09-25",
    category: "major",
    label: "Major",
    price: 1499,
    img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80"
  },
  {
    id: 4,
    title: "Genesis Invitational",
    venue: "Riviera Country Club",
    city: "Los Angeles, CA",
    country: "USA",
    region: "USA",
    flag: "🇺🇸",
    date: "Feb 12 – 15, 2026",
    sortDate: "2026-02-12",
    category: "pga",
    label: "PGA Tour",
    price: 499,
    img: "https://images.unsplash.com/photo-1601794600468-b0f4e30f3ddd?w=600&q=80"
  },
  {
    id: 5,
    title: "Arnold Palmer Invitational",
    venue: "Bay Hill Club & Lodge",
    city: "Orlando, FL",
    country: "USA",
    region: "USA",
    flag: "🇺🇸",
    date: "Mar 5 – 8, 2026",
    sortDate: "2026-03-05",
    category: "pga",
    label: "PGA Tour",
    price: 549,
    img: "https://images.unsplash.com/photo-1510096187546-ce24073eb0a1?w=600&q=80"
  },
  {
    id: 6,
    title: "Scottish Amateur Championship",
    venue: "Royal Troon GC",
    city: "Troon, Scotland",
    country: "UK",
    region: "UK",
    flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    date: "Jun 1 – 6, 2026",
    sortDate: "2026-06-01",
    category: "amateur",
    label: "Amateur",
    price: 299,
    img: "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?w=600&q=80"
  },
  {
    id: 7,
    title: "Pebble Beach Golf Getaway",
    venue: "Pebble Beach GL",
    city: "Pebble Beach, CA",
    country: "USA",
    region: "USA",
    flag: "🇺🇸",
    date: "May 10 – 14, 2026",
    sortDate: "2026-05-10",
    category: "getaway",
    label: "Golf Getaway",
    price: 2499,
    img: "https://images.unsplash.com/photo-1625602812206-5ec545ca1231?w=600&q=80"
  },
  {
    id: 8,
    title: "Algarve Golf Experience",
    venue: "Vale do Lobo Resort",
    city: "Algarve",
    country: "Portugal",
    region: "Europe",
    flag: "🇵🇹",
    date: "Oct 3 – 8, 2026",
    sortDate: "2026-10-03",
    category: "getaway",
    label: "Golf Getaway",
    price: 1899,
    img: "https://images.unsplash.com/photo-1556069258-c4a897f1db6c?w=600&q=80"
  },
  {
    id: 9,
    title: "US Open Championship",
    venue: "Pinehurst No. 2",
    city: "Pinehurst, NC",
    country: "USA",
    region: "USA",
    flag: "🇺🇸",
    date: "Jun 15 – 21, 2026",
    sortDate: "2026-06-15",
    category: "major",
    label: "Major",
    price: 899,
    img: "https://images.unsplash.com/photo-1574002453622-0720b8a5fcd3?w=600&q=80"
  },
  {
    id: 10,
    title: "BMW PGA Championship",
    venue: "Wentworth Club",
    city: "Virginia Water, England",
    country: "UK",
    region: "UK",
    flag: "🇬🇧",
    date: "Sep 17 – 20, 2026",
    sortDate: "2026-09-17",
    category: "dpworld",
    label: "DP World Tour",
    price: 449,
    img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80"
  },
  {
    id: 11,
    title: "Hero Indian Open",
    venue: "DLF Golf & Country Club",
    city: "New Delhi",
    country: "India",
    region: "Asia",
    flag: "🇮🇳",
    date: "Mar 19 – 22, 2026",
    sortDate: "2026-03-19",
    category: "dpworld",
    label: "DP World Tour",
    price: 379,
    img: "https://images.unsplash.com/photo-1592919505780-303950717480?w=600&q=80"
  },
  {
    id: 12,
    title: "Japan Golf Tour Championship",
    venue: "Accordia Golf Narashino CC",
    city: "Chiba, Tokyo",
    country: "Japan",
    region: "Asia",
    flag: "🇯🇵",
    date: "Nov 5 – 8, 2026",
    sortDate: "2026-11-05",
    category: "dpworld",
    label: "DP World Tour",
    price: 599,
    img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80"
  },
  {
    id: 13,
    title: "DP World Tour Championship",
    venue: "Jumeirah Golf Estates",
    city: "Dubai",
    country: "UAE",
    region: "Middle East",
    flag: "🇦🇪",
    date: "Nov 19 – 22, 2026",
    sortDate: "2026-11-19",
    category: "dpworld",
    label: "DP World Tour",
    price: 1299,
    img: "https://images.unsplash.com/photo-1601794600468-b0f4e30f3ddd?w=600&q=80"
  },
  {
    id: 14,
    title: "Australian Open Golf",
    venue: "Kingston Heath GC",
    city: "Melbourne",
    country: "Australia",
    region: "Oceania",
    flag: "🇦🇺",
    date: "Nov 26 – 29, 2026",
    sortDate: "2026-11-26",
    category: "pga",
    label: "PGA Tour",
    price: 699,
    img: "https://images.unsplash.com/photo-1625602812206-5ec545ca1231?w=600&q=80"
  },
  {
    id: 15,
    title: "Irish Open",
    venue: "Royal County Down GC",
    city: "Newcastle, N. Ireland",
    country: "UK",
    region: "UK",
    flag: "🇬🇧",
    date: "May 28 – 31, 2026",
    sortDate: "2026-05-28",
    category: "dpworld",
    label: "DP World Tour",
    price: 529,
    img: "https://images.unsplash.com/photo-1510096187546-ce24073eb0a1?w=600&q=80"
  },
  {
    id: 16,
    title: "Omega European Masters",
    venue: "Crans-sur-Sierre GC",
    city: "Crans-Montana",
    country: "Switzerland",
    region: "Europe",
    flag: "🇨🇭",
    date: "Aug 27 – 30, 2026",
    sortDate: "2026-08-27",
    category: "dpworld",
    label: "DP World Tour",
    price: 849,
    img: "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?w=600&q=80"
  },
  {
    id: 17,
    title: "South Korea Golf Getaway",
    venue: "Nine Bridges Club",
    city: "Jeju Island",
    country: "South Korea",
    region: "Asia",
    flag: "🇰🇷",
    date: "Sep 5 – 10, 2026",
    sortDate: "2026-09-05",
    category: "getaway",
    label: "Golf Getaway",
    price: 2199,
    img: "https://images.unsplash.com/photo-1556069258-c4a897f1db6c?w=600&q=80"
  },
  {
    id: 18,
    title: "French Open (Open de France)",
    venue: "Le Golf National",
    city: "Paris",
    country: "France",
    region: "Europe",
    flag: "🇫🇷",
    date: "Jul 2 – 5, 2026",
    sortDate: "2026-07-02",
    category: "dpworld",
    label: "DP World Tour",
    price: 699,
    img: "https://images.unsplash.com/photo-1574002453622-0720b8a5fcd3?w=600&q=80"
  },
  {
    id: 19,
    title: "PGA Championship",
    venue: "Quail Hollow Club",
    city: "Charlotte, NC",
    country: "USA",
    region: "USA",
    flag: "🇺🇸",
    date: "May 14 – 17, 2026",
    sortDate: "2026-05-14",
    category: "major",
    label: "Major",
    price: 949,
    img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80"
  },
  {
    id: 20,
    title: "New Zealand Golf Classic",
    venue: "The Hills Golf Club",
    city: "Queenstown",
    country: "New Zealand",
    region: "Oceania",
    flag: "🇳🇿",
    date: "Dec 3 – 6, 2026",
    sortDate: "2026-12-03",
    category: "getaway",
    label: "Golf Getaway",
    price: 2799,
    img: "https://images.unsplash.com/photo-1592919505780-303950717480?w=600&q=80"
  }
];

// ── Modal ──
const overlay = document.getElementById("modalOverlay");

function openBooking() {
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  // Init Tally embed if not yet loaded
  if (window.Tally) window.Tally.loadEmbeds();
}

function openBookingForEvent(id) {
  openBooking();
}

function closeBooking() {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

function closeBookingOutside(e) {
  if (e.target === overlay) closeBooking();
}

// ── World Events Table ──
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

  let filtered = events.filter(e => {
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
          <td class="td-event">
            <span class="td-title">${e.title}</span>
          </td>
          <td class="td-venue">${e.flag} ${e.city}<br/><span class="td-sub">${e.venue}</span></td>
          <td>${e.country}</td>
          <td><span class="region-pill">${e.region}</span></td>
          <td class="td-date">${e.date}</td>
          <td><span class="type-pill" style="background:${colors.bg};color:${colors.text}">${e.label}</span></td>
          <td class="td-price">$${e.price.toLocaleString()}<span class="td-sub"> /person</span></td>
          <td><button class="btn-sm" data-tally-open="dWPe9V" data-tally-layout="modal" data-tally-width="480">Book</button></td>
        </tr>`;
    }).join("");
  }
}

renderTable();

// ── Scroll fade-in ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".step, .package-card").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition = "opacity .5s ease, transform .5s ease";
  observer.observe(el);
});
