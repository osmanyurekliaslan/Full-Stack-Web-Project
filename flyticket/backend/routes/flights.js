const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const pool = require('../config/db');
const { verifyAdmin } = require('../middleware/auth');

// Tüm uçuşları listele
router.get('/', async (req, res) => {
    try {
        const { from, to, date, admin } = req.query;
        let query = `
      SELECT f.*, 
             c1.city_name as from_city_name,
             c2.city_name as to_city_name
      FROM flights f
      JOIN cities c1 ON f.from_city = c1.city_id
      JOIN cities c2 ON f.to_city = c2.city_id
      WHERE 1=1
    `;
        const params = [];

        if (admin !== 'true') {
            query += ' AND f.seats_available > 0 AND f.departure_time > NOW()';
        }

        if (from) { query += ' AND f.from_city = ?'; params.push(from); }
        if (to) { query += ' AND f.to_city = ?'; params.push(to); }
        if (date) {
            query += ' AND DATE(f.departure_time) = ?';
            params.push(date);
        }
        query += ' ORDER BY f.departure_time ASC';

        const [rows] = await pool.query(query, params);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Sunucu hatası.' });
    }
});

// Tek uçuş getir
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query(`
      SELECT f.*,
             c1.city_name as from_city_name,
             c2.city_name as to_city_name
      FROM flights f
      JOIN cities c1 ON f.from_city = c1.city_id
      JOIN cities c2 ON f.to_city = c2.city_id
      WHERE f.flight_id = ?
    `, [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Flight not found.' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Sunucu hatası.' });
    }
});

// Uçuş ekle (Admin)
router.post('/', verifyAdmin, async (req, res) => {
    const { from_city, to_city, departure_time, arrival_time, price, seats_total } = req.body;

    // Kural 1: Aynı şehirden aynı saatte kalkış olamaz
    const depHour = new Date(departure_time).toISOString().slice(0, 13); // "2024-06-01T10"
    const [depConflict] = await pool.query(`
    SELECT * FROM flights
    WHERE from_city = ?
    AND DATE_FORMAT(departure_time, '%Y-%m-%d %H') = DATE_FORMAT(?, '%Y-%m-%d %H')
  `, [from_city, departure_time]);

    if (depConflict.length > 0) {
        return res.status(400).json({
            error: 'A flight is already departing from this city at the same time!'
        });
    }

    // Kural 2: Aynı şehire aynı saatte varış olamaz
    const [arrConflict] = await pool.query(`
    SELECT * FROM flights
    WHERE to_city = ?
    AND DATE_FORMAT(arrival_time, '%Y-%m-%d %H') = DATE_FORMAT(?, '%Y-%m-%d %H')
  `, [to_city, arrival_time]);

    if (arrConflict.length > 0) {
        return res.status(400).json({
            error: 'A flight is already arriving at this city at the same time!'
        });
    }

    // Kural 3: Kalkış ve varış şehri aynı olamaz
    if (from_city === to_city) {
        return res.status(400).json({ error: 'Departure and arrival cities cannot be the same!' });
    }

    // Kural 4: Varış, kalkıştan sonra olmalı
    if (new Date(arrival_time) <= new Date(departure_time)) {
        return res.status(400).json({ error: 'Arrival time must be after departure time!' });
    }

    // Kural 5: Kalkış zamanı geçmiş bir tarih olamaz
    if (new Date(departure_time) < new Date()) {
        return res.status(400).json({ error: 'You cannot schedule a flight for a past date!' });
    }

    try {
        const flight_id = 'FLY-' + uuidv4().slice(0, 8).toUpperCase();
        await pool.query(
            `INSERT INTO flights 
       (flight_id, from_city, to_city, departure_time, arrival_time, price, seats_total, seats_available)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [flight_id, from_city, to_city, departure_time, arrival_time, price, seats_total, seats_total]
        );
        res.status(201).json({ message: 'Flight added successfully.', flight_id });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
});

// Uçuş güncelle (Admin)
router.put('/:id', verifyAdmin, async (req, res) => {
    const { from_city, to_city, departure_time, arrival_time, price, seats_total } = req.body;

    // Aynı kuralları mevcut uçuş hariç kontrol et
    const [depConflict] = await pool.query(`
    SELECT * FROM flights
    WHERE from_city = ?
    AND DATE_FORMAT(departure_time, '%Y-%m-%d %H') = DATE_FORMAT(?, '%Y-%m-%d %H')
    AND flight_id != ?
  `, [from_city, departure_time, req.params.id]);

    if (depConflict.length > 0) {
        return res.status(400).json({ error: 'A flight is already departing from this city at the same time!' });
    }

    const [arrConflict] = await pool.query(`
    SELECT * FROM flights
    WHERE to_city = ?
    AND DATE_FORMAT(arrival_time, '%Y-%m-%d %H') = DATE_FORMAT(?, '%Y-%m-%d %H')
    AND flight_id != ?
  `, [to_city, arrival_time, req.params.id]);

    if (arrConflict.length > 0) {
        return res.status(400).json({ error: 'A flight is already arriving at this city at the same time!' });
    }

    // Kalkış zamanı geçmiş bir tarih olamaz
    if (new Date(departure_time) < new Date()) {
        return res.status(400).json({ error: 'You cannot schedule a flight for a past date!' });
    }

    try {
        await pool.query(
            `UPDATE flights SET from_city=?, to_city=?, departure_time=?, 
       arrival_time=?, price=?, seats_total=? WHERE flight_id=?`,
            [from_city, to_city, departure_time, arrival_time, price, seats_total, req.params.id]
        );
        res.json({ message: 'Flight updated successfully.' });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
});

// Uçuş sil (Admin)
router.delete('/:id', verifyAdmin, async (req, res) => {
    try {
        await pool.query('DELETE FROM flights WHERE flight_id = ?', [req.params.id]);
        res.json({ message: 'Flight deleted successfully.' });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
});

// Tüm şehirleri getir
router.get('/cities/all', async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM cities ORDER BY city_name');
    res.json(rows);
});

// Uçuşa ait dolu koltukları getir
router.get('/:id/seats', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT seat_number FROM tickets WHERE flight_id = ?',
            [req.params.id]
        );
        // Sadece koltuk numaralarını içeren bir dizi döndür ["1", "5", "12"]
        const bookedSeats = rows.map(r => String(r.seat_number));
        res.json(bookedSeats);
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
});

module.exports = router;