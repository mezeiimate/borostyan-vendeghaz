const pool = require('../db');

exports.getReservations = async (req, res) => {
  try {
    // Okosított lekérdezés: lekéri a szobák neveit is egy tömbbe
    const query = `
      SELECT r.id, r.guest_name, r.guest_email, r.guest_phone, r.guest_breakdown, 
             r.start_date, r.end_date, r.total_price, r.status, r.created_at,
             (SELECT json_agg(rm.name) FROM reservation_rooms rr JOIN rooms rm ON rr.room_id = rm.id WHERE rr.reservation_id = r.id) as room_names
      FROM reservations r
      ORDER BY r.created_at DESC
    `;
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Hiba a foglalások lekérésekor' });
  }
};

exports.updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'confirmed', 'rejected', 'cancelled'

  try {
    const result = await pool.query(
      'UPDATE reservations SET status = $1 WHERE id = $2 RETURNING id, status',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Foglalás nem található!' });
    }

    res.json({ success: true, reservation: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Hiba a státusz frissítésekor' });
  }
};