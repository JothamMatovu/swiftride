/* ===== DATA ===== */
const BUSES = [
  { id: 1, name: "Kampala Coach", type: "Luxury", from: "Kampala", to: "Gulu",    dep: "06:00", arr: "11:30", duration: "5h 30m", price: 35000, total: 45, booked: [3,7,12,15,22] },
  { id: 2, name: "Pearl Express", type: "Executive", from: "Kampala", to: "Gulu",    dep: "08:30", arr: "14:00", duration: "5h 30m", price: 30000, total: 45, booked: [1,5,8,10,18,25,30] },
  { id: 3, name: "Link Bus",      type: "Standard", from: "Kampala", to: "Gulu",    dep: "11:00", arr: "17:00", duration: "6h",     price: 25000, total: 45, booked: [2,4,6,9,14,20,28,35,40] },
  { id: 4, name: "Safari Line",   type: "Luxury",   from: "Kampala", to: "Mbarara", dep: "07:00", arr: "11:00", duration: "4h",     price: 28000, total: 45, booked: [5,11,19,23] },
  { id: 5, name: "White Line",    type: "Executive", from: "Kampala", to: "Mbarara", dep: "09:00", arr: "13:00", duration: "4h",     price: 25000, total: 45, booked: [3,7,15,22,30,38] },
  { id: 6, name: "Rwenzori Bus",  type: "Luxury",   from: "Kampala", to: "Fort Portal", dep: "07:30", arr: "14:00", duration: "6h 30m", price: 40000, total: 45, booked: [2,6,10,18] },
  { id: 7, name: "Elgon Coach",   type: "Standard", from: "Kampala", to: "Mbale",   dep: "06:30", arr: "11:00", duration: "4h 30m", price: 22000, total: 45, booked: [1,4,8,12,16,24,32,36,42] },
  { id: 8, name: "Nile Express",  type: "Executive", from: "Kampala", to: "Jinja",   dep: "07:00", arr: "09:00", duration: "2h",     price: 12000, total: 45, booked: [5,13,21,29] },
  { id: 9, name: "Twin Cities",   type: "Standard", from: "Kampala", to: "Masaka",  dep: "08:00", arr: "10:30", duration: "2h 30m", price: 15000, total: 45, booked: [2,7,17,27] },
  { id: 10, name: "Airport Shuttle", type: "Luxury", from: "Kampala", to: "Entebbe", dep: "05:30", arr: "06:30", duration: "1h",    price: 8000,  total: 45, booked: [3,9,15] },
  { id: 11, name: "Kabale Coach", type: "Executive", from: "Mbarara", to: "Kampala", dep: "06:00", arr: "10:00", duration: "4h",    price: 28000, total: 45, booked: [4,8,20] },
  { id: 12, name: "Kira Link",    type: "Standard", from: "Jinja", to: "Kampala",  dep: "06:00", arr: "08:00", duration: "2h",     price: 12000, total: 45, booked: [1,6,11,25] },
  { id: 13, name: "Gulu Express", type: "Luxury",   from: "Gulu", to: "Kampala",   dep: "05:00", arr: "10:30", duration: "5h 30m", price: 35000, total: 45, booked: [3,9,15,22] },
];

const FEATURED_ROUTES = [
  { from: "Kampala", to: "Gulu",      price: "UGX 25,000", duration: "5h 30m", tag: "🔥 Popular" },
  { from: "Kampala", to: "Mbarara",   price: "UGX 25,000", duration: "4h",     tag: "⭐ Top Rated" },
  { from: "Kampala", to: "Fort Portal",price: "UGX 40,000",duration: "6h 30m", tag: "🏔️ Scenic" },
  { from: "Kampala", to: "Jinja",     price: "UGX 12,000", duration: "2h",     tag: "⚡ Fast" },
  { from: "Kampala", to: "Mbale",     price: "UGX 22,000", duration: "4h 30m", tag: "🛡️ Safe" },
  { from: "Kampala", to: "Entebbe",   price: "UGX 8,000",  duration: "1h",     tag: "✈️ Airport" },
  { from: "Kampala", to: "Masaka",    price: "UGX 15,000", duration: "2h 30m", tag: "🌿 Relaxing" },
  { from: "Gulu",    to: "Kampala",   price: "UGX 35,000", duration: "5h 30m", tag: "🔄 Return" },
];

/* ===== STATE ===== */
let currentSearch = {};
let currentBus = null;
let selectedSeats = [];

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('travelDate');
  if (dateInput) { dateInput.min = today; dateInput.value = today; }

  renderFeaturedRoutes();
  renderAllRoutes();

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });
});

/* ===== NAVIGATION ===== */
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) { el.classList.add('active'); window.scrollTo(0, 0); }

  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  if (page === 'home') document.querySelectorAll('.nav-link')[0]?.classList.add('active');

  if (page === 'mybookings') renderMyBookings();
  if (page === 'results' && currentSearch.from) renderResults(currentSearch);
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ===== FEATURED ROUTES ===== */
function renderFeaturedRoutes() {
  const container = document.getElementById('featuredRoutes');
  if (!container) return;
  container.innerHTML = FEATURED_ROUTES.map(r => `
    <div class="route-card" onclick="quickSearch('${r.from}','${r.to}')">
      <div class="route-cities">
        <span>${r.from}</span>
        <span class="route-arrow">→</span>
        <span>${r.to}</span>
      </div>
      <div class="route-meta">
        <span class="route-price">${r.price}</span>
        <span class="route-duration">⏱ ${r.duration}</span>
      </div>
      <span class="route-tag">${r.tag}</span>
    </div>
  `).join('');
}

function quickSearch(from, to) {
  document.getElementById('fromCity').value = from;
  document.getElementById('toCity').value = to;
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('travelDate').value = today;
  doSearch(from, to, today);
}

/* ===== SEARCH ===== */
function searchBuses(e) {
  e.preventDefault();
  const from = document.getElementById('fromCity').value;
  const to   = document.getElementById('toCity').value;
  const date = document.getElementById('travelDate').value;
  if (from === to) { showToast('⚠️ Departure and destination cannot be the same.'); return; }
  doSearch(from, to, date);
}

function doSearch(from, to, date) {
  currentSearch = { from, to, date };
  renderResults({ from, to, date });
  showPage('results');
}

function renderResults({ from, to, date }) {
  const title = document.getElementById('resultsTitle');
  const sub   = document.getElementById('resultsSubtitle');
  const grid  = document.getElementById('busResults');
  if (!grid) return;

  title.textContent = `${from} → ${to}`;
  sub.textContent   = `${formatDate(date)} · Showing available buses`;

  const matches = BUSES.filter(b => b.from === from && b.to === to);

  if (matches.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>No buses found</h3>
        <p>Try a different route or date. We add new routes regularly!</p>
      </div>`;
    return;
  }

  grid.innerHTML = matches.map(bus => {
    const avail = bus.total - bus.booked.length;
    const seatsClass = avail <= 5 ? 'low' : 'ok';
    return `
    <div class="bus-card">
      <div class="bus-main">
        <div class="bus-name">${bus.name}</div>
        <div class="bus-type">${bus.type} · ${bus.duration}</div>
      </div>
      <div class="bus-times">
        <div class="time-block">
          <div class="time-val">${bus.dep}</div>
          <div class="time-city">${bus.from}</div>
        </div>
        <div class="time-arrow">
          <span>${bus.duration}</span>
          <div class="time-line"></div>
          <span>→</span>
        </div>
        <div class="time-block">
          <div class="time-val">${bus.arr}</div>
          <div class="time-city">${bus.to}</div>
        </div>
      </div>
      <div class="bus-price-block">
        <div class="bus-price">UGX ${bus.price.toLocaleString()}</div>
        <div class="bus-price-label">per seat</div>
      </div>
      <div class="bus-seats-block">
        <div class="seats-num ${seatsClass}">${avail}</div>
        <div class="seats-label">seats left</div>
      </div>
      <div class="bus-action">
        <button class="select-seats-btn" onclick="selectBus(${bus.id})">Select Seats</button>
      </div>
    </div>`;
  }).join('');
}

function swapCities() {
  const f = document.getElementById('fromCity');
  const t = document.getElementById('toCity');
  [f.value, t.value] = [t.value, f.value];
}

/* ===== SEAT SELECTION ===== */
function selectBus(busId) {
  currentBus = BUSES.find(b => b.id === busId);
  if (!currentBus) return;
  selectedSeats = [];

  document.getElementById('busNameDisplay').textContent = currentBus.name;
  document.getElementById('busInfoDisplay').textContent =
    `${currentBus.from} → ${currentBus.to} · ${currentBus.dep} · ${formatDate(currentSearch.date)}`;

  document.getElementById('summRoute').textContent = `${currentBus.from} → ${currentBus.to}`;
  document.getElementById('summDate').textContent  = formatDate(currentSearch.date);
  document.getElementById('summDep').textContent   = currentBus.dep;
  document.getElementById('summPricePerSeat').textContent = `UGX ${currentBus.price.toLocaleString()}`;

  renderSeats();
  updateSeatSummary();
  showPage('seats');
}

function renderSeats() {
  const grid = document.getElementById('seatGrid');
  grid.innerHTML = '';

  // 4 columns: [A][B][aisle][C][D] → rendered as 4 visible seats per row
  // We show 45 seats in 12 rows (row 1 = 3 seats for rear)
  for (let i = 1; i <= currentBus.total; i++) {
    const seat = document.createElement('div');
    seat.className = 'seat';
    seat.dataset.seat = i;
    seat.textContent = i;

    if (currentBus.booked.includes(i)) {
      seat.classList.add('booked');
      seat.title = 'Booked';
    } else {
      seat.classList.add('available');
      seat.title = `Seat ${i}`;
      seat.onclick = () => toggleSeat(i, seat);
    }

    // Aisle gap after every 2nd seat in a row of 4
    if (i % 4 === 3) {
      const aisle = document.createElement('div');
      aisle.className = 'seat aisle';
      grid.appendChild(aisle);
    }
    grid.appendChild(seat);
  }
}

function toggleSeat(num, el) {
  if (selectedSeats.includes(num)) {
    selectedSeats = selectedSeats.filter(s => s !== num);
    el.classList.remove('selected'); el.classList.add('available');
  } else {
    if (selectedSeats.length >= 5) { showToast('⚠️ Max 5 seats per booking.'); return; }
    selectedSeats.push(num);
    el.classList.remove('available'); el.classList.add('selected');
  }
  updateSeatSummary();
}

function updateSeatSummary() {
  const total = selectedSeats.length * currentBus.price;
  document.getElementById('summSeats').textContent  = selectedSeats.length ? selectedSeats.sort((a,b)=>a-b).join(', ') : 'None';
  document.getElementById('summTotal').textContent  = `UGX ${total.toLocaleString()}`;
  document.getElementById('proceedBtn').disabled    = selectedSeats.length === 0;
}

/* ===== BOOKING FORM ===== */
function proceedToBooking() {
  if (!selectedSeats.length) return;

  const box = document.getElementById('bookingSummaryBox');
  box.innerHTML = `
    <div class="summ-row"><span>Route</span><span>${currentBus.from} → ${currentBus.to}</span></div>
    <div class="summ-row"><span>Bus</span><span>${currentBus.name} (${currentBus.type})</span></div>
    <div class="summ-row"><span>Date</span><span>${formatDate(currentSearch.date)}</span></div>
    <div class="summ-row"><span>Departure</span><span>${currentBus.dep}</span></div>
    <div class="summ-row"><span>Seats</span><span>${selectedSeats.sort((a,b)=>a-b).join(', ')}</span></div>
    <div class="summ-row total"><span>Total</span><span>UGX ${(selectedSeats.length * currentBus.price).toLocaleString()}</span></div>
  `;
  showPage('booking');
}

function confirmBooking(e) {
  e.preventDefault();
  const name  = document.getElementById('passengerName').value.trim();
  const phone = document.getElementById('passengerPhone').value.trim();
  const email = document.getElementById('passengerEmail').value.trim();

  // Validate
  let valid = true;
  document.getElementById('nameError').textContent  = '';
  document.getElementById('phoneError').textContent = '';
  document.getElementById('emailError').textContent = '';

  if (name.length < 3) {
    document.getElementById('nameError').textContent = 'Enter a valid full name.'; valid = false;
  }
  if (!/^(\+256|0)[0-9]{9}$/.test(phone.replace(/\s/g,''))) {
    document.getElementById('phoneError').textContent = 'Enter a valid Uganda phone number.'; valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('emailError').textContent = 'Enter a valid email address.'; valid = false;
  }
  if (!valid) return;

  // Build booking object
  const refId = 'SR' + Date.now().toString().slice(-8).toUpperCase();
  const booking = {
    ref: refId,
    name, phone, email,
    from: currentBus.from, to: currentBus.to,
    busName: currentBus.name, busType: currentBus.type,
    dep: currentBus.dep, arr: currentBus.arr,
    date: currentSearch.date,
    seats: [...selectedSeats].sort((a,b)=>a-b),
    price: currentBus.price,
    total: selectedSeats.length * currentBus.price,
    bookedAt: new Date().toISOString()
  };

  // Mark seats as booked in bus data
  currentBus.booked.push(...selectedSeats);

  // Save to localStorage
  const bookings = JSON.parse(localStorage.getItem('swiftride_bookings') || '[]');
  bookings.push(booking);
  localStorage.setItem('swiftride_bookings', JSON.stringify(bookings));

  renderConfirmation(booking);
  showPage('confirmation');
}

/* ===== CONFIRMATION ===== */
function renderConfirmation(b) {
  document.getElementById('ticketRef').textContent = 'REF: ' + b.ref;
  document.getElementById('ticketRoute').textContent = `${b.from} → ${b.to}`;

  document.getElementById('ticketDetails').innerHTML = `
    <div class="ticket-detail-row">
      <div class="td-label">Passenger</div>
      <div class="td-value">${b.name}</div>
    </div>
    <div class="ticket-detail-row">
      <div class="td-label">Phone</div>
      <div class="td-value">${b.phone}</div>
    </div>
    <div class="ticket-detail-row">
      <div class="td-label">Date</div>
      <div class="td-value">${formatDate(b.date)}</div>
    </div>
    <div class="ticket-detail-row">
      <div class="td-label">Departure</div>
      <div class="td-value">${b.dep}</div>
    </div>
    <div class="ticket-detail-row">
      <div class="td-label">Bus</div>
      <div class="td-value">${b.busName}</div>
    </div>
    <div class="ticket-detail-row">
      <div class="td-label">Seats</div>
      <div class="td-value">${b.seats.join(', ')}</div>
    </div>
    <div class="ticket-detail-row">
      <div class="td-label">Total Paid</div>
      <div class="td-value" style="color:var(--primary);font-weight:800">UGX ${b.total.toLocaleString()}</div>
    </div>
    <div class="ticket-detail-row">
      <div class="td-label">Email</div>
      <div class="td-value">${b.email}</div>
    </div>
  `;

  // Barcode visual
  const bc = document.getElementById('barcodeLines');
  bc.innerHTML = '';
  const heights = [20,35,25,40,18,32,28,22,38,16,30,24,36,20,42,18,26,34,22,38,16,30,28,40,20];
  heights.forEach(h => {
    const line = document.createElement('div');
    line.className = 'barcode-line';
    line.style.cssText = `height:${h}px; background: var(--primary-dark); flex:1; border-radius:1px;`;
    bc.appendChild(line);
  });
  bc.style.cssText = 'display:flex; gap:2px; margin-bottom:0.7rem; align-items:flex-end;';

  showToast('🎉 Booking confirmed! Your ticket is ready.');
}

function printTicket() {
  window.print();
}

/* ===== MY BOOKINGS ===== */
function renderMyBookings() {
  const container = document.getElementById('myBookingsList');
  const bookings  = JSON.parse(localStorage.getItem('swiftride_bookings') || '[]');

  if (!bookings.length) {
    container.innerHTML = `
      <div class="empty-bookings">
        <div class="empty-icon">🎫</div>
        <h3 style="font-family:var(--font-display);font-size:1.4rem;margin-bottom:0.5rem;">No bookings yet</h3>
        <p>Book your first bus ticket to see it here!</p>
        <button class="proceed-btn" onclick="showPage('home')" style="width:auto;margin:1.5rem auto 0;display:block">Search Buses</button>
      </div>`;
    return;
  }

  // Show newest first
  const sorted = [...bookings].reverse();
  container.innerHTML = sorted.map(b => `
    <div class="my-booking-card">
      <div class="booking-info">
        <div class="booking-route">${b.from} → ${b.to}</div>
        <div class="booking-meta">
          ${b.busName} · ${formatDate(b.date)} · Dep. ${b.dep} · Seats: ${b.seats.join(', ')}
        </div>
      </div>
      <div>
        <div class="booking-status">Confirmed</div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.4rem;">${b.ref}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-family:var(--font-display);font-weight:800;color:var(--primary);font-size:1.1rem;">UGX ${b.total.toLocaleString()}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);">${b.seats.length} seat${b.seats.length > 1 ? 's' : ''}</div>
      </div>
    </div>
  `).join('');
}

/* ===== ROUTES PAGE ===== */
function renderAllRoutes() {
  const container = document.getElementById('allRoutesGrid');
  if (!container) return;

  const unique = {};
  BUSES.forEach(b => {
    const key = `${b.from}|${b.to}`;
    if (!unique[key]) {
      unique[key] = { from: b.from, to: b.to, minPrice: b.price, buses: 0, duration: b.duration };
    }
    if (b.price < unique[key].minPrice) unique[key].minPrice = b.price;
    unique[key].buses++;
  });

  container.innerHTML = Object.values(unique).map(r => `
    <div class="all-route-card">
      <div class="arc-route">${r.from} → ${r.to}</div>
      <div class="arc-details">
        <span>⏱ ${r.duration}</span>
        <span>${r.buses} bus${r.buses > 1 ? 'es' : ''}/day</span>
        <span class="arc-price">From UGX ${r.minPrice.toLocaleString()}</span>
      </div>
      <button class="select-seats-btn" style="margin-top:1rem;width:100%;padding:0.6rem;"
        onclick="quickSearch('${r.from}','${r.to}')">View Buses</button>
    </div>
  `).join('');
}

/* ===== CONTACT ===== */
function sendContactMsg(e) {
  e.preventDefault();
  document.getElementById('contactSuccess').style.display = 'block';
  e.target.reset();
  showToast('✅ Message sent! We\'ll be in touch soon.');
  setTimeout(() => {
    document.getElementById('contactSuccess').style.display = 'none';
  }, 5000);
}

/* ===== UTILS ===== */
function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-UG', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}
