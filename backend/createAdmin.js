const pool = require('./db'); // A te meglévő adatbázis kapcsolatod
const bcrypt = require('bcrypt');

async function setupAdmin() {
  try {
    const email = 'admin@borostyan.hu';
    const plainPassword = 'admin123';
    
    // 1. Legeneráljuk a friss, garantáltan működő titkosítást
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    // 2. Erőből beírjuk vagy frissítjük a users táblában
    const query = `
      INSERT INTO users (email, password_hash, role, full_name) 
      VALUES ($1, $2, 'admin', 'Rendszergazda')
      ON CONFLICT (email) 
      DO UPDATE SET password_hash = $2, role = 'admin';
    `;
    
    await pool.query(query, [email, hashedPassword]);
    console.log('✅ Admin felhasználó sikeresen létrehozva/frissítve!');
    console.log(`📧 E-mail: ${email}`);
    console.log(`🔑 Jelszó: ${plainPassword}`);
    
  } catch (err) {
    console.error('❌ Hiba történt:', err);
  } finally {
    process.exit(); // Befejezzük a futást
  }
}

setupAdmin();