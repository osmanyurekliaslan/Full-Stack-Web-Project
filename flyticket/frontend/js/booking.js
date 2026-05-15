const API = 'http://localhost:5000/api';
const flightId = new URLSearchParams(window.location.search).get('id');

let currentFlight = null;
let bookedSeats = [];
let selectedSeat = null;

// Tüm verileri yükle
async function init() {
    try {
        await Promise.all([loadFlight(), loadBookedSeats()]);

        // Veriler yüklendikten sonra koltuk haritasını çiz ve görünür yap
        if (currentFlight) {
            renderSeatMap();
            document.getElementById('seatMapContainer').style.display = 'block';
        }
    } catch (error) {
        console.error("Error loading data:", error);
    }
}

// Uçuş bilgilerini getir
async function loadFlight() {
    const res = await fetch(`${API}/flights/${flightId}`);
    if (!res.ok) throw new Error('Flight not found');

    currentFlight = await res.json();
    document.getElementById('flightInfo').innerHTML = `
        <h2>${currentFlight.from_city_name} → ${currentFlight.to_city_name}</h2>
        <p>Kalkış: ${new Date(currentFlight.departure_time).toLocaleString('en-US')}</p>
        <p>Varış: ${new Date(currentFlight.arrival_time).toLocaleString('en-US')}</p>
        <p>Fiyat: <strong>${currentFlight.price} ₺</strong></p>
        <p>Kalan Koltuk: ${currentFlight.seats_available} / ${currentFlight.seats_total}</p>
    `;
}

// Dolu koltukları getir
async function loadBookedSeats() {
    const res = await fetch(`${API}/flights/${flightId}/seats`);
    if (res.ok) {
        bookedSeats = await res.json();
    }
}

// Koltuk haritasını ekrana çiz
function renderSeatMap() {
    const seatGrid = document.getElementById('seatGrid');
    seatGrid.innerHTML = '';

    const totalSeats = currentFlight.seats_total;

    for (let i = 1; i <= totalSeats; i++) {
        const seatDiv = document.createElement('div');
        seatDiv.className = 'seat';
        seatDiv.textContent = i;
        seatDiv.id = `seat-${i}`;

        // Koltuk dolu mu kontrol et
        if (bookedSeats.includes(String(i))) {
            seatDiv.classList.add('occupied');
        } else {
            // Boşsa tıklama olayı ekle
            seatDiv.onclick = () => selectSeat(i);
        }

        seatGrid.appendChild(seatDiv);

        // Uçak düzeni: 2 Koltuk - Koridor - 2 Koltuk
        // Her 2. koltuktan sonra (ve sıranın sonu değilse) koridor boşluğu ekle
        if (i % 4 === 2) {
            const aisleDiv = document.createElement('div');
            aisleDiv.className = 'aisle';
            seatGrid.appendChild(aisleDiv);
        }
    }
}

// Koltuk seçme işlemi
function selectSeat(seatNum) {
    // Önceki seçimi temizle
    if (selectedSeat !== null) {
        const prevSeat = document.getElementById(`seat-${selectedSeat}`);
        if (prevSeat) prevSeat.classList.remove('selected');
    }

    // Yeni seçimi uygula
    selectedSeat = seatNum;
    const currentSeatEl = document.getElementById(`seat-${seatNum}`);
    currentSeatEl.classList.add('selected');

    // Kullanıcıya bilgi ver
    const infoText = document.getElementById('selectedSeatInfo');
    infoText.style.color = '#2e7d32'; // Yeşil renk
    infoText.textContent = `Seçilen Koltuk: ${seatNum}`;
}

// Bileti Satın Al
async function bookTicket() {
    const name = document.getElementById('name').value.trim();
    const surname = document.getElementById('surname').value.trim();
    const email = document.getElementById('email').value.trim();
    const errorEl = document.getElementById('errorMsg');

    errorEl.textContent = ''; // Hataları temizle

    // Validasyonlar
    if (!selectedSeat) {
        errorEl.textContent = 'Please select a seat from the seat map!';
        return;
    }
    if (!name || !surname || !email) {
        errorEl.textContent = 'Please fill in all passenger information.';
        return;
    }

    // Backend'e gönder
    const res = await fetch(`${API}/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            passenger_name: name,
            passenger_surname: surname,
            passenger_email: email,
            flight_id: flightId,
            seat_number: String(selectedSeat) // Seçilen koltuğu gönderiyoruz
        })
    });

    const data = await res.json();
    if (res.ok) {
        // Onay sayfasına yönlendir
        const params = new URLSearchParams({
            ticket_id: data.ticket_id,
            seat: selectedSeat,
            name,
            surname,
            flight_id: flightId
        });
        window.location.href = `confirmation.html?${params}`;
    } else {
        errorEl.textContent = data.error;
    }
}

// Sayfa açıldığında init fonksiyonunu başlat
init();