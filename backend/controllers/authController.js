const pool = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'borostyan_super_secret_key_2026';

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'E-mail cím és jelszó megadása kötelező.' });
  }

  try {
    // 1. Megkeressük a usert az EMAIL alapján a public.users táblában
    const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    
    if (userResult.rows.length === 0) {
      return res.status(401).json({ error: 'Helytelen e-mail cím vagy jelszó!' });
    }

    const user = userResult.rows[0];

    // 2. EXTRA VÉDELEM: Csak admin léphet be az admin felületre!
    if (user.role !== 'admin') {
      return res.status(403).json({ error: 'Nincs jogosultsága az adminisztrációs felület eléréséhez!' });
    }

    // 3. Jelszó ellenőrzése
    const validPassword = await bcrypt.compare(password, user.password_hash);

    if (!validPassword) {
      return res.status(401).json({ error: 'Helytelen e-mail cím vagy jelszó!' });
    }

    // 4. Token generálása a dinamikus role alapján
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });

    res.json({ success: true, token });
  } catch (err) {
    res.status(500).json({ error: 'Szerverhiba a bejelentkezés során.' });
  }
};