const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const pool = require('../config/db');

// Bilet satın al
router.post('/', async (req, res) => {
    const { passenger_name, passenger_surname, passenger_email, flight_id, seat_number } = req.body;

    // Validasyon
    if (!passenger_name || !passenger_surname || !passenger_email || !flight_id) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        // Uçuşu kilitle ve kontrol et
        const [flights] = await connection.query(
            'SELECT * FROM flights WHERE flight_id = ? FOR UPDATE',
            [flight_id]
        );

        if (flights.length === 0) {
            await connection.rollback();
            return res.status(404).json({ error: 'Flight not found.' });
        }

        if (flights[0].seats_available <= 0) {
            await connection.rollback();
            return res.status(400).json({ error: 'No seats available on this flight.' });
        }

        // Koltuk kontrolü (eğer seat_number verilmişse)
        if (seat_number) {
            const [existingSeat] = await connection.query(
                'SELECT * FROM tickets WHERE flight_id = ? AND seat_number = ?',
                [flight_id, seat_number]
            );
            if (existingSeat.length > 0) {
                await connection.rollback();
                return res.status(400).json({ error: 'This seat is already booked.' });
            }
        }

        const ticket_id = 'TKT-' + uuidv4().slice(0, 8).toUpperCase();
        const finalSeat = seat_number || String(flights[0].seats_total - flights[0].seats_available + 1);

        // Bilet oluştur
        await connection.query(
            `INSERT INTO tickets (ticket_id, passenger_name, passenger_surname, passenger_email, flight_id, seat_number)
       VALUES (?, ?, ?, ?, ?, ?)`,
            [ticket_id, passenger_name, passenger_surname, passenger_email, flight_id, finalSeat]
        );

        // Koltuk sayısını güncelle
        await connection.query(
            'UPDATE flights SET seats_available = seats_available - 1 WHERE flight_id = ?',
            [flight_id]
        );

        await connection.commit();
        res.status(201).json({ message: 'Ticket booked successfully!', ticket_id, seat_number: finalSeat });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: 'Server error.' });
    } finally {
        connection.release();
    }
});

// Email'e göre biletleri getir
router.get('/:email', async (req, res) => {
    try {
        const [rows] = await pool.query(`
      SELECT t.*, f.departure_time, f.arrival_time, f.price,
             c1.city_name as from_city_name,
             c2.city_name as to_city_name
      FROM tickets t
      JOIN flights f ON t.flight_id = f.flight_id
      JOIN cities c1 ON f.from_city = c1.city_id
      JOIN cities c2 ON f.to_city = c2.city_id
      WHERE t.passenger_email = ?
      ORDER BY f.departure_time DESC
    `, [req.params.email]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Sunucu hatası.' });
    }
});

module.exports = router;