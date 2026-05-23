const pool = require('../db');

exports.getConfig = async (req, res) => {
  try {
    const rooms = await pool.query('SELECT * FROM rooms ORDER BY id');
    const policies = await pool.query('SELECT * FROM age_policies ORDER BY min_age');
    const settings = await pool.query('SELECT * FROM settings');
    // ÚJ: Lekérjük a lezárt dátumokat is a naptár színezéséhez
    const closedDates = await pool.query('SELECT * FROM closed_dates');
    
    res.json({
      rooms: rooms.rows,
      agePolicies: policies.rows,
      closedDates: closedDates.rows,
      settings: settings.rows.reduce((acc, row) => ({ ...acc, [row.setting_key]: row.setting_value }), {})
    });
  } catch (err) {
    res.status(500).json({ error: 'Hiba a konfiguráció lekérésekor' });
  }
};

exports.checkAvailability = async (req, res) => {
  const { startDate, endDate, roomCountNeeded } = req.body;
  
  try {
    if (new Date(startDate) >= new Date(endDate)) {
      return res.status(400).json({ error: 'A távozás napjának későbbinek kell lennie, mint az érkezés napja!' });
    }

    // ÚJ VÉDELEM: Ellenőrizzük, hogy nincs-e lezárva a ház
    const closedCheck = await pool.query(
      'SELECT * FROM closed_dates WHERE start_date <= $2 AND end_date >= $1',
      [startDate, endDate]
    );
    if (closedCheck.rows.length > 0) {
      return res.json({ available: false, message: 'A vendégház a kiválasztott időszakban technikai okok miatt zárva tart.' });
    }

    const bufferSetting = await pool.query("SELECT setting_value FROM settings WHERE setting_key = 'buffer_days_count'");
    const bufferDays = parseInt(bufferSetting.rows[0]?.setting_value || '0', 10);

    const overlappingQuery = `
      SELECT r.id, r.start_date, r.end_date, rr.room_id 
      FROM reservations r
      JOIN reservation_rooms rr ON r.id = rr.reservation_id
      WHERE r.status != 'cancelled'
        AND r.status != 'rejected'
        AND (r.end_date + $1 * INTERVAL '1 day') > $2
        AND r.start_date < $3
    `;
    const overlapping = await pool.query(overlappingQuery, [bufferDays, startDate, endDate]);

    if (roomCountNeeded === 5 && overlapping.rows.length > 0) {
      return res.json({ available: false, message: 'Az adott időpontban a teljes ház nem foglalható.' });
    }

    res.json({ available: true, overlappingRooms: overlapping.rows });
  } catch (err) {
    res.status(500).json({ error: 'Hiba a foglaltság ellenőrzésekor' });
  }
};

exports.bookReservation = async (req, res) => {
  const { guest_name, guest_email, guest_phone, guest_breakdown, startDate, endDate, total_price, room_ids, discount_code } = req.body;
  
  if (!guest_name || !guest_email || !guest_phone || guest_name.trim() === "" || guest_email.trim() === "" || guest_phone.trim() === "") {
    return res.status(400).json({ error: 'Szerveroldali hiba: A név, e-mail cím és telefonszám megadása kötelező!' });
  }

  if (new Date(startDate) >= new Date(endDate)) {
    return res.status(400).json({ error: 'Szerveroldali hiba: Hibás dátumok!' });
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // ÚJ VÉDELEM AZ ADATBÁZISBA ÍRÁS ELŐTT IS
    const closedCheck = await client.query(
      'SELECT * FROM closed_dates WHERE start_date <= $2 AND end_date >= $1',
      [startDate, endDate]
    );
    if (closedCheck.rows.length > 0) {
      throw new Error('Biztonsági hiba: A választott időszakban a ház zárva tart!');
    }

    const parsedBreakdown = JSON.parse(guest_breakdown);
    const totalGuests = parsedBreakdown.reduce((sum, g) => sum + g.count, 0);

    const roomsCapacityQuery = await client.query("SELECT SUM(max_capacity) as total_capacity FROM rooms WHERE id = ANY($1)", [room_ids]);
    const totalSelectedCapacity = parseInt(roomsCapacityQuery.rows[0].total_capacity || '0', 10);

    if (totalSelectedCapacity < totalGuests) {
      throw new Error('Szerveroldali biztonsági hiba: Nincs elég szobakapacitás!');
    }

    let discount_code_id = null;
    if (discount_code) {
      const kuponRes = await client.query("SELECT id, used_count, max_uses FROM discount_codes WHERE code = $1 AND active = TRUE AND valid_from <= $2 AND valid_to >= $2", [discount_code, new Date()]);
      if (kuponRes.rows.length > 0) {
        const kupon = kuponRes.rows[0];
        if (kupon.max_uses === null || kupon.used_count < kupon.max_uses) {
          discount_code_id = kupon.id;
          await client.query("UPDATE discount_codes SET used_count = used_count + 1 WHERE id = $1", [kupon.id]);
        } else throw new Error('A kuponkód limitje betelt.');
      } else throw new Error('Érvénytelen kuponkód!');
    }

    const insertResQuery = `INSERT INTO reservations (guest_name, guest_email, guest_phone, guest_breakdown, start_date, end_date, total_price, discount_code_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, cancel_token`;
    const resResult = await client.query(insertResQuery, [guest_name, guest_email, guest_phone, guest_breakdown, startDate, endDate, total_price, discount_code_id]);
    
    for (const roomId of room_ids) {
      await client.query("INSERT INTO reservation_rooms (reservation_id, room_id) VALUES ($1, $2)", [resResult.rows[0].id, roomId]);
    }

    await client.query('COMMIT');
    res.json({ success: true, reservation_id: resResult.rows[0].id, cancel_token: resResult.rows[0].cancel_token });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(400).json({ error: err.message });
  } finally {
    client.release();
  }
};