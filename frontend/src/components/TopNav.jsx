import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';

export default function TopNav() {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-neutral-200">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logó / Főcím */}
        <Link to="/" className="text-2xl font-bold tracking-tight text-emerald-900 hover:text-emerald-700 transition-colors">
          Borostyán<span className="font-light">Vendégház</span>
        </Link>

        {/* Középső Menü */}
        <nav className="hidden md:flex gap-8 font-medium text-neutral-600">
          <Link to="/" className="hover:text-emerald-700 transition-colors">Rólunk</Link>
          <Link to="/szobak" className="hover:text-emerald-700 transition-colors">Szobáink</Link>
          <Link to="/galeria" className="hover:text-emerald-700 transition-colors">Galéria</Link>
          <Link to="/hazirend" className="hover:text-emerald-700 transition-colors">Házirend & Árak</Link>
        </nav>

        {/* Jobb oldali szekció (Nyelv + Foglalás gomb) */}
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-neutral-600 hover:text-emerald-700 transition-colors">
            <Globe size={20} />
            <span className="font-medium">HU</span>
          </button>
          
          <Link 
            to="/foglalas" 
            className="bg-emerald-800 text-white px-6 py-2.5 rounded-none font-medium hover:bg-emerald-900 transition-colors shadow-sm"
          >
            Foglalás most
          </Link>
        </div>

      </div>
    </header>
  );
}