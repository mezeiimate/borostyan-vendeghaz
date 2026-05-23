import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Pricing from './pages/Pricing';
import Gallery from './pages/Gallery';
import Booking from './pages/Booking';
import Terms from './pages/Terms';
import Attractions from './pages/Attractions';

// Admin oldalak
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Settings from './pages/admin/Settings';
import Mofetta from './pages/latnivalok/Mofetta';

export default function App() {
  return (
    <Router>
      <Routes>
        
        {/* PUBLIKUS OLDALAK (A fő menüvel és lábléccel) */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="szobak" element={<Rooms />} />
          <Route path="hazirend" element={<Pricing />} />
          <Route path="galeria" element={<Gallery />} />
          <Route path="foglalas" element={<Booking />} />
          <Route path="aszf" element={<Terms />} />
          <Route path="latnivalok" element={<Attractions />} />
          <Route path="latnivalok/mofetta" element={<Mofetta />} />
        </Route>

        {/* ADMINISZTRÁCIÓS OLDALAK (Önálló, zárt felületek) */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/settings" element={<Settings />} />

      </Routes>
    </Router>
  );
}