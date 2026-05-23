const jwt = require('jsonwebtoken');
const JWT_SECRET = 'borostyan_super_secret_key_2026';

module.exports = (req, res, next) => {
  // A frontend a tokent az Authorization headerben küldi (Bearer token formátumban)
  const authHeader = req.header('Authorization');

  if (!authHeader) {
    return res.status(401).json({ error: 'Hozzáférés megtagadva! Hiányzó token.' });
  }

  const token = authHeader.replace('Bearer ', '');

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    
    // Extra védelem: csak admin engedélyezett
    if (verified.role !== 'admin') {
      return res.status(403).json({ error: 'Nincs adminisztrátori jogosultsága!' });
    }

    req.user = verified;
    next(); // Ha minden jó, mehet tovább a kérés a kontrollerhez
  } catch (err) {
    res.status(400).json({ error: 'Érvénytelen vagy lejárt token!' });
  }
};