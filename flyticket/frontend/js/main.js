const API = 'http://localhost:5000/api';

// Şehirleri yükle
async function loadCities() {
    const res = await fetch(`${API}/flights/cities/all`);
    const cities = await res.json();
    const fromSel = document.getElementById('fromCity');
    const toSel = document.getElementById('toCity');

    cities.forEach(city => {
        fromSel.innerHTML += `<option value="${city.city_id}">${city.city_name}</option>`;
        toSel.innerHTML += `<option value="${city.city_id}">${city.city_name}</option>`;
    });
}

// Uçuşları ara
async function searchFlights() {
    const from = document.getElementById('fromCity').value;
    const to = document.getElementById('toCity').value;
    const date = document.getElementById('flightDate').value;

    let url = `${API}/flights?`;
    if (from) url += `from=${from}&`;
    if (to) url += `to=${to}&`;
    if (date) url += `date=${date}`;

    const res = await fetch(url);
    const flights = await res.json();
    renderFlights(flights);
}

function renderFlights(flights) {
    const div = document.getElementById('results');
    if (flights.length === 0) {
        div.innerHTML = '<p class="no-result">No available flights found.</p>';
        return;
    }

    div.innerHTML = flights.map(f => `
    <div class="flight-card">
      <div class="flight-route">
        <span>${f.from_city_name}</span>
        <span class="arrow">✈</span>
        <span>${f.to_city_name}</span>
      </div>
      <div class="flight-info">
        <span>🕐 ${formatDate(f.departure_time)}</span>
        <span>💺 ${f.seats_available} seats</span>
        <span class="price">${f.price} ₺</span>
      </div>
      <button onclick="bookFlight('${f.flight_id}')">Book</button>
    </div>
  `).join('');
}

function bookFlight(id) {
    window.location.href = `flight-detail.html?id=${id}`;
}

function formatDate(dt) {
    return new Date(dt).toLocaleString('en-US', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });
}

// Sayfa yüklenince tüm uçuşları getir
window.onload = async () => {
    await loadCities();
    const res = await fetch(`${API}/flights`);
    const flights = await res.json();
    renderFlights(flights);
};