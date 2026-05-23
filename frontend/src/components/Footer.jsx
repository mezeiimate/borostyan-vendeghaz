import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400 py-12 text-sm">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div>
          <h3 className="text-white text-lg font-medium mb-4">Borostyán Vendégház</h3>
          <p>A nyugalom szigete.</p>
          <p className="mt-4 text-emerald-500">NTAK regisztrációs szám: MA22039829</p>
        </div>

        <div>
          <h3 className="text-white text-lg font-medium mb-4">Kapcsolat</h3>
          <p>Cím: [Ide jön a pontos cím]</p>
          <p>Telefon: +36 30 123 4567</p>
          <p>E-mail: info@borostyanvendeghaz.hu</p>
        </div>

        <div>
          <h3 className="text-white text-lg font-medium mb-4">Jogi információk</h3>
          <div className="flex flex-col gap-2">
            <Link to="/aszf" className="hover:text-white transition-colors">Általános Szerződési Feltételek</Link>
            <Link to="/adatvedelem" className="hover:text-white transition-colors">Adatvédelmi Tájékoztató</Link>
            <Link to="/admin-login" className="hover:text-white transition-colors mt-4">Adminisztrátori belépés</Link>
          </div>
        </div>

      </div>
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-neutral-800 text-center">
        <p>&copy; {new Date().getFullYear()} Borostyán Vendégház. Minden jog fenntartva.</p>
      </div>
    </footer>
  );
}