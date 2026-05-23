import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Phone, Mail, Cookie } from 'lucide-react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cookieAccepted, setCookieAccepted] = useState(true);
  const location = useLocation();

  // Ellenőrizzük, hogy a user elfogadta-e már a sütiket
  useEffect(() => {
    const consent = localStorage.getItem('borostyan_cookie_consent');
    if (!consent) {
      setCookieAccepted(false);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('borostyan_cookie_consent', 'true');
    setCookieAccepted(true);
  };

  // Ha oldalt váltunk, zárjuk be a mobil menüt automatikusan
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Kezdőlap', path: '/' },
    { name: 'Szobák', path: '/szobak' },
    { name: 'Látnivalók', path: '/latnivalok' },
    { name: 'Házirend & Árak', path: '/hazirend' },
    { name: 'Galéria', path: '/galeria' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-zinc-50 text-zinc-950 selection:bg-emerald-500 selection:text-white relative">
      
      {/* FEJLÉC ÉS MENÜ */}
      <header className="bg-zinc-950 text-white border-b border-zinc-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="text-xl font-bold tracking-tighter uppercase flex items-center gap-2">
            <span className="text-emerald-500">Borostyán</span> Vendégház
          </Link>

          {/* Asztali menü */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`text-xs font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors ${location.pathname === link.path ? 'text-emerald-500' : 'text-zinc-300'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/foglalas" className="bg-emerald-600 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-zinc-950 transition-colors">
              Foglalás
            </Link>
          </nav>

          {/* Mobil Hamburger Gomb */}
          <button 
            className="md:hidden text-zinc-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobil Menü (Csak akkor látszik, ha nyitva van) */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-zinc-900 border-t border-zinc-800">
            <nav className="flex flex-col px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className={`text-sm font-bold uppercase tracking-widest block py-2 ${location.pathname === link.path ? 'text-emerald-500' : 'text-zinc-300'}`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/foglalas" className="bg-emerald-600 text-white text-center px-6 py-4 mt-4 text-sm font-bold uppercase tracking-widest">
                Foglalás
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* FŐ TARTALOM (Itt töltődnek be az aloldalak) */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* LÁBLÉC */}
      <footer className="bg-zinc-950 text-zinc-400 py-16 border-t-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-white text-lg font-bold uppercase tracking-widest mb-6">Borostyán</h3>
            <p className="text-sm font-light leading-loose mb-6">Modern menedék a Mátrában. Tökéletes kikapcsolódás családoknak és baráti társaságoknak egyaránt.</p>
          </div>
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Kapcsolat</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3"><MapPin size={16} className="text-emerald-500" /> 3246 Mátraderecske</li>
              <li className="flex items-center gap-3"><Phone size={16} className="text-emerald-500" /> +36 30 123 4567</li>
              <li className="flex items-center gap-3"><Mail size={16} className="text-emerald-500" /> info@borostyanvendeghaz.hu</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Jogi Információk</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/aszf" className="hover:text-emerald-400 transition-colors">ÁSZF & Adatvédelmi Tájékoztató</Link></li>
              <li>NTAK Regisztrációs szám: EG19012345</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-800 text-xs text-center font-mono">
          &copy; {new Date().getFullYear()} Borostyán Vendégház. Minden jog fenntartva.
        </div>
      </footer>

      {/* COOKIE SÁV */}
      {!cookieAccepted && (
        <div className="fixed bottom-0 left-0 w-full bg-zinc-900 border-t border-zinc-700 text-white p-4 z-50 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 max-w-4xl">
            <Cookie size={24} className="text-emerald-500 shrink-0 mt-1 sm:mt-0" />
            <p className="text-xs sm:text-sm font-light leading-relaxed">
              Weboldalunk a felhasználói élmény javítása érdekében sütiket (cookie-kat) használ. A weboldal böngészésével Ön hozzájárul a sütik használatához. Részleteket az <Link to="/aszf" className="underline font-bold hover:text-emerald-400">Adatvédelmi Tájékoztatónkban</Link> olvashat.
            </p>
          </div>
          <button 
            onClick={acceptCookies}
            className="bg-emerald-600 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-zinc-950 transition-colors whitespace-nowrap w-full sm:w-auto"
          >
            Elfogadom
          </button>
        </div>
      )}

    </div>
  );
}