import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BedDouble, Bath, Tv, Refrigerator, Coffee, Utensils, Flame, Wind } from 'lucide-react';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  useEffect(() => {
    fetch('http://localhost:5002/api/public/config')
      .then(res => {
        if (!res.ok) throw new Error('Hiba a szobák lekérésekor.');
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

  return (
    <div className="w-full bg-zinc-50 py-24 text-zinc-950 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <motion.div 
          className="mb-16 text-center max-w-3xl mx-auto"
          initial="hidden" animate="visible" variants={fadeUp}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Szobáink és felszereltség</h1>
          <div className="h-px w-24 bg-emerald-600 mx-auto mb-8"></div>
          <p className="text-lg text-zinc-600 font-light leading-relaxed">
            A Borostyán Vendégházban összesen 5 különálló, barátságos szoba áll vendégeink rendelkezésére – maximum 11 fő számára biztosítunk kényelmes pihenést.
          </p>
        </motion.div>

        {/* KÖZÖS TEREK ÉS EXTRÁK */}
        <motion.section 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
        >
          <motion.div variants={fadeUp} className="bg-white border border-zinc-200 p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <Utensils size={32} className="text-emerald-600" />
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Közös konyha és étkező</h2>
            </div>
            <p className="text-zinc-600 font-light mb-6 leading-relaxed">
              Teljesen felszerelt nagy konyha és társalgó várja a vendégeket, ahol minden adott az otthonos étkezésekhez. Minden érkező vendégünket bekészített kávéval, teával és süteménnyel várjuk!
            </p>
            <ul className="grid grid-cols-2 gap-4 text-sm font-bold uppercase tracking-widest text-zinc-700">
              <li className="flex items-center gap-2"><Coffee size={18} className="text-emerald-500"/> Kávéfőzők (Nespresso, Kotyogó)</li>
              <li className="flex items-center gap-2"><Wind size={18} className="text-emerald-500"/> Mikrohullámú sütő</li>
              <li className="flex items-center gap-2"><Flame size={18} className="text-emerald-500"/> Tűzhely és kenyérpirító</li>
              <li className="flex items-center gap-2"><Refrigerator size={18} className="text-emerald-500"/> 2 nagy hűtőgép</li>
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-zinc-950 text-white border border-zinc-800 p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <BedDouble size={32} className="text-emerald-500" />
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Általános szobainformációk</h2>
            </div>
            <p className="text-zinc-400 font-light mb-6 leading-relaxed">
              Világos, otthonos, 16–21 m² közötti szobáink tökéletes pihenést biztosítanak az aktív nappalok vagy a mofettás kezelések után.
            </p>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-widest text-zinc-100">
              <li className="flex items-center gap-3"><Bath size={20} className="text-emerald-500"/> Minden szobához saját fürdőszoba</li>
              <li className="flex items-center gap-3"><Wind size={20} className="text-emerald-500"/> Hajszárító és törölköző bekészítés</li>
              <li className="flex items-center gap-3"><Tv size={20} className="text-emerald-500"/> Televízió minden szobában</li>
              <li className="flex items-center gap-3"><Refrigerator size={20} className="text-emerald-500"/> Saját hűtőszekrény a szobákban</li>
            </ul>
          </motion.div>
        </motion.section>

        {/* SZOBÁK LISTÁJA (BACKENDRŐL) */}
        {loading ? (
          <div className="text-center font-mono text-zinc-400 uppercase tracking-widest">Szobák betöltése...</div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-6 text-center border border-red-200">{error}</div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          >
            {rooms.map((room) => (
              <motion.div key={room.id} variants={fadeUp} className="bg-white border border-zinc-200 p-8 flex flex-col justify-between hover:border-emerald-400 transition-colors group shadow-sm">
                <div>
                  <span className="font-mono text-xs font-bold text-zinc-400 block mb-2">ID: {String(room.id).padStart(3, '0')}</span>
                  <h3 className="text-2xl font-bold tracking-tighter text-zinc-950 mb-4 uppercase">{room.name}</h3>
                  <p className="text-zinc-500 font-light text-sm leading-relaxed mb-6">
                    Kényelmes, modern kialakítású szoba, amely garantálja a tökéletes nyugalmat a Mátra szívében.
                  </p>
                </div>
                <div className="border-t border-zinc-100 pt-6 mt-auto">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Kapacitás</span>
                    <span className="text-base font-bold font-mono text-emerald-600 bg-emerald-50 px-3 py-1 border border-emerald-100">
                      MAX {room.max_capacity} FŐ
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>
    </div>
  );
}