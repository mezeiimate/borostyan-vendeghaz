import { useState, useEffect } from 'react';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5002/api/public/config')
      .then(res => {
        if (!res.ok) throw new Error('Nem sikerült lekérni a szobák adatait a szerverről.');
        return res.json();
      })
      .then(data => {
        setRooms(data.rooms);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center font-sans text-zinc-500 uppercase tracking-widest text-xs">
        Szobák betöltése az adatbázisból...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center font-sans text-red-600 border border-red-200 m-12 p-8 bg-red-50">
        <span className="font-bold uppercase tracking-wider text-sm mb-2">Hálózati hiba</span>
        <p className="text-sm font-light">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-zinc-50 py-24 text-zinc-950 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Címsor */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-4">Szobáink</h1>
          <div className="h-px w-16 bg-emerald-600"></div>
        </div>

        {/* Szoba rács elrendezés */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map(room => (
            <div key={room.id} className="bg-white border border-zinc-200 p-8 flex flex-col justify-between hover:border-zinc-400 transition-colors group">
              <div>
                <span className="font-mono text-xs text-zinc-400 block mb-4">ID: 00{room.id}</span>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-4 uppercase">{room.name}</h2>
                <p className="text-zinc-500 font-light text-sm leading-relaxed mb-8">
                  Igényesen berendezett, letisztult belső térrel rendelkező szoba, amely garantálja a tökéletes nyugalmat és pihenést az erdő szélén.
                </p>
              </div>

              <div className="border-t border-zinc-100 pt-6 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Maximális kapacitás</span>
                <span className="text-lg font-bold font-mono text-emerald-600 bg-emerald-50 px-3 py-1 border border-emerald-100">
                  {room.max_capacity} FŐ
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}