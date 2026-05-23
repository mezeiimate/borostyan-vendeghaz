const pool = require('../db');

// Összes beállítás és korosztály lekérése
exports.getAdminConfig = async (req, res) => {
  try {
    const settings = await pool.query('SELECT * FROM settings');
    const policies = await pool.query('SELECT * FROM age_policies ORDER BY min_age');
    const closedDates = await pool.query('SELECT * FROM closed_dates ORDER BY start_date');
    
    res.json({
      settings: settings.rows,
      agePolicies: policies.rows,
      closedDates: closedDates.rows
    });
  } catch (err) {
    res.status(500).json({ error: 'Hiba a beállítások lekérésekor' });
  }
};

// Korosztályos kedvezmény frissítése
exports.updateAgePolicy = async (req, res) => {
  const { id } = req.params;
  const { discount_percent } = req.body;
  try {
    await pool.query('UPDATE age_policies SET discount_percent = $1 WHERE id = $2', [discount_percent, id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Hiba a frissítéskor' });
  }
};

// Buffer napok frissítése
exports.updateSetting = async (req, res) => {
  const { key, value } = req.body;
  try {
    await pool.query('UPDATE settings SET setting_value = $1 WHERE setting_key = $2', [value, key]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Hiba a beállítás mentésekor' });
  }
};

// Dátum lezárása
// Dátum lezárása (kibővített védelemmel)
exports.closeDates = async (req, res) => {
  const { start_date, end_date, reason } = req.body;
  try {
    // VÉDELEM: Ellenőrizzük, hogy van-e már aktív foglalás ebben az időszakban!
    const conflictCheck = await pool.query(
      `SELECT id FROM reservations 
       WHERE status NOT IN ('cancelled', 'rejected') 
         AND start_date <= $2 AND end_date >= $1`,
      [start_date, end_date]
    );

    if (conflictCheck.rows.length > 0) {
      return res.status(400).json({ error: 'Ezt az időszakot nem lehet lezárni, mert már van aktív foglalás ezekre a napokra!' });
    }

    // Ha nincs ütközés, mehet a lezárás
    await pool.query(
      'INSERT INTO closed_dates (start_date, end_date, reason) VALUES ($1, $2, $3)',
      [start_date, end_date, reason]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Hiba a dátum lezárásakor' });
  }
};

// Lezárás törlése (nyitás)
exports.deleteClosedDate = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM closed_dates WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Hiba a törléskor' });
  }
};