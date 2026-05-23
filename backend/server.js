const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Útvonalak (Routes) importálása
const authRoutes = require('./routes/authRoutes');
const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const port = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());

// Útvonalak bekötése
app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);

app.listen(port, () => {
  console.log(`A backend szerver elindult a http://localhost:${port} címen`);
});