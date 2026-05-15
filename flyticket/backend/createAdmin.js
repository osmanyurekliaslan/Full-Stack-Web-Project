const bcrypt = require('bcryptjs');
const pool = require('./config/db');

async function createAdmin() {
    const hashed = await bcrypt.hash('admin.123', 10);
    await pool.query(
        'INSERT INTO admins (username, password) VALUES (?, ?)',
        ['admin', hashed]
    );
    console.log('Admin oluşturuldu! Kullanıcı: admin, Şifre: admin.123');
    process.exit();
}

createAdmin();