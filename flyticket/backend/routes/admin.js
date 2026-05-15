const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { verifyAdmin } = require('../middleware/auth');

// Admin login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [rows] = await pool.query(
            'SELECT * FROM admins WHERE username = ?', [username]
        );
        if (rows.length === 0) {
            return res.status(401).json({ error: 'User not found.' });
        }
        const admin = rows[0];
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid password.' });
        }
        const token = jwt.sign(
            { id: admin.id, username: admin.username },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );
        res.json({ token });
    } catch (err) {
        res.status(500).json({ error: 'Sunucu hatası.' });
    }
});

// Admin oluştur (ilk kurulum için - sonradan kaldırılabilir)
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await pool.query(
        'INSERT INTO admins (username, password) VALUES (?, ?)',
        [username, hashed]
    );
    res.json({ message: 'Admin oluşturuldu.' });
});

// Tüm biletleri getir (Admin için)
router.get('/tickets', verifyAdmin, async (req, res) => {
    try {
        const [rows] = await pool.query(`
      SELECT t.*, f.departure_time, f.arrival_time,
             c1.city_name as from_city_name,
             c2.city_name as to_city_name
      FROM tickets t
      JOIN flights f ON t.flight_id = f.flight_id
      JOIN cities c1 ON f.from_city = c1.city_id
      JOIN cities c2 ON f.to_city = c2.city_id
    `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
});

module.exports = router;