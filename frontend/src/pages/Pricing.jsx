import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Home, Info, CreditCard, ScrollText, Clock, VolumeX, CigaretteOff, ShieldAlert, Users } from 'lucide-react';

export default function Pricing() {
  const [policies, setPolicies] = useState([]);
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
        if (!res.ok) throw new Error('Nem sikerült lekérni a szabályzatokat a szerverről.');
        return res.json();
      })
      .then(data => {
        setPolicies(data.agePolicies);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="w-full bg-zinc-50 py-24 text-zinc-950 font-sans">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        
        <motion.div 
          className="mb-20 text-center"
          initial="hidden" animate="visible" variants={fadeUp}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Árak és házirend</h1>
          <div className="h-px w-24 bg-emerald-600 mx-auto mb-8"></div>
          <p className="text-lg text-zinc-600 font-light max-w-2xl mx-auto leading-relaxed">
            Átlátható árazás rejtett költségek nélkül. Vendégházunk minimum 2 éjszakára foglalható.
          </p>
        </motion.div>

        {/* SZEZONÁLIS ÁRAK */}
        <motion.section 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
        >
          <motion.div variants={fadeUp} className="bg-white border border-zinc-200 p-8 shadow-sm text-center">
            <CalendarDays size={32} className="text-emerald-600 mx-auto mb-4" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-2">Nyári szezon</h3>
            <p className="text-xs font-mono text-zinc-400 mb-6">Jún. 1. - Aug. 31.</p>
            <div className="text-4xl font-bold tracking-tighter mb-2">7 000 Ft</div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">/ fő / éj</p>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-zinc-950 text-white border border-zinc-800 p-8 shadow-md text-center transform md:-translate-y-4">
            <CalendarDays size={32} className="text-emerald-500 mx-auto mb-4" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-2">Fűtési szezon</h3>
            <p className="text-xs font-mono text-zinc-500 mb-6">Szept. 1. - Máj. 31.</p>
            <div className="text-4xl font-bold tracking-tighter mb-2">10 000 Ft</div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-500">/ fő / éj</p>
            <div className="mt-4 pt-4 border-t border-zinc-800 text-xs font-light text-zinc-400">
              Ebben az időszakban min. 4 fő foglalása szükséges.
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-white border border-zinc-200 p-8 shadow-sm text-center">
            <Home size={32} className="text-emerald-600 mx-auto mb-4" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-2">Teljes ház bérlése</h3>
            <p className="text-xs font-mono text-zinc-400 mb-6">Max. 11 fő részére</p>
            <div className="text-4xl font-bold tracking-tighter mb-2">70 000 Ft</div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">/ éj + IFA</p>
          </motion.div>
        </motion.section>

        {/* FONTOS INFORMÁCIÓK */}
        <motion.section 
          className="bg-emerald-50 border border-emerald-100 p-8 mb-24 grid grid-cols-1 md:grid-cols-2 gap-8"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
        >
          <div className="flex gap-4">
            <Info size={24} className="text-emerald-600 shrink-0" />
            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm mb-2">Kiemelt időszakok</h4>
              <p className="text-zinc-600 font-light text-sm leading-relaxed">
                Karácsonyi és szilveszteri időszakban (Dec. 20. - Jan. 4.) a teljes ház bérleti díja <strong>110.000 Ft + IFA / éj</strong>.
              </p>
              <p className="text-zinc-600 font-light text-sm mt-2">
                Idegenforgalmi adó (IFA): <strong>400 Ft / fő / éj</strong> (18 év felett fizetendő).
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <CreditCard size={24} className="text-emerald-600 shrink-0" />
            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm mb-2">Fizetési lehetőségek</h4>
              <p className="text-zinc-600 font-light text-sm leading-relaxed">
                A fizetés a helyszínen történik, készpénzzel vagy banki átutalással. SZÉP-kártya elfogadás jelenleg nem elérhető.
              </p>
            </div>
          </div>
        </motion.section>

        {/* HÁZIREND */}
        <motion.section 
          className="mb-24"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
        >
          <div className="flex items-center gap-4 mb-8 border-b border-zinc-200 pb-4">
            <ScrollText size={28} className="text-emerald-600" />
            <h2 className="text-2xl font-bold uppercase tracking-tighter">Házirend</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 text-zinc-700 font-light text-sm leading-relaxed">
            <div>
              <h3 className="font-bold uppercase tracking-widest text-xs text-zinc-900 mb-3 flex items-center gap-2"><Clock size={16} className="text-emerald-500" /> Érkezés és elutazás</h3>
              <p>A szálláshely az érkezés napján 14:00 órától, az elutazás napján délelőtt 10:00 óráig áll rendelkezésre. Korábbi érkezés vagy későbbi kijelentkezés előzetes egyeztetés alapján lehetséges. A kulcsok esetleges elvesztése esetén a vendégek kötelesek a zárcserét megtéríteni.</p>
            </div>
            
            <div>
              <h3 className="font-bold uppercase tracking-widest text-xs text-zinc-900 mb-3 flex items-center gap-2"><VolumeX size={16} className="text-emerald-500" /> Csendrendelet</h3>
              <p>A csendrendeletre és a szomszédokra való tekintettel este 22:00 és reggel 08:00 óra között hangoskodni, erős zajjal járó tevékenységet folytatni szigorúan tilos. A házirend bármilyen nemű megsértése azonnali távozási kötelezettséget von maga után.</p>
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-widest text-xs text-zinc-900 mb-3 flex items-center gap-2"><CigaretteOff size={16} className="text-emerald-500" /> Dohányzás és tűzrakás</h3>
              <p>A szálláshely épületében (beleértve az alternatív dohánytermékeket is) dohányozni szigorúan tilos! A kertben dohányzásra kijelölt hely a terasz és a tűzrakóhely. Tüzet rakni kizárólag a kijelölt tűzrakó helyen, szélcsendben, egy vödör oltóvízzel felszerelkezve lehet.</p>
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-widest text-xs text-zinc-900 mb-3 flex items-center gap-2"><Users size={16} className="text-emerald-500" /> Látogatók és közös terek</h3>
              <p>A vendégházat a megrendelésben szereplő vendég veheti igénybe (max. 10+1 fő). Látogatók fogadása csak a tulajdonossal történő egyeztetés után, a közösségi helyiségekben lehetséges. Kérjük a konyhát tartsák rendben, és elutazáskor ne hagyjanak mosatlan edényt.</p>
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-widest text-xs text-zinc-900 mb-3 flex items-center gap-2"><ShieldAlert size={16} className="text-emerald-500" /> Felelősségvállalás</h3>
              <p>A szállás területén okozott kárt a károkozó 5 napon belül köteles megtéríteni. A behozott személyes tárgyakért, valamint az udvaron álló gépjárművek biztonságáért felelősséget nem vállalunk (az udvart biztonsági kamera figyeli).</p>
            </div>
          </div>
        </motion.section>

        {/* DINAMIKUS KOROSZTÁLYOS KEDVEZMÉNYEK */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
        >
          <h2 className="text-2xl font-bold uppercase tracking-tighter mb-6">Korosztályos kedvezmények</h2>
          
          {loading ? (
            <div className="font-mono text-sm uppercase text-zinc-400">Betöltés...</div>
          ) : error ? (
            <div className="text-red-600">{error}</div>
          ) : (
            <div className="border border-zinc-200 bg-white overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-950 text-white text-xs font-bold uppercase tracking-widest">
                    <th className="p-5">Kategória</th>
                    <th className="p-5 font-mono">Korhatár</th>
                    <th className="p-5">Kedvezmény</th>
                    <th className="p-5">IFA (Adó)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-sm">
                  {policies.map(policy => (
                    <tr key={policy.id} className="hover:bg-zinc-50 transition-colors">
                      <td className="p-5 font-bold text-zinc-900 uppercase tracking-tight">{policy.policy_name}</td>
                      <td className="p-5 font-mono text-zinc-600">{policy.min_age} - {policy.max_age} év</td>
                      <td className="p-5 font-bold font-mono text-emerald-600">
                        {policy.discount_percent > 0 ? `-${policy.discount_percent}%` : 'Alapár'}
                      </td>
                      <td className="p-5">
                        {policy.pays_ifa ? (
                          <span className="text-xs font-bold uppercase tracking-wider bg-zinc-200 text-zinc-800 px-2 py-1">Kötelező (18+)</span>
                        ) : (
                          <span className="text-xs font-light text-zinc-400 uppercase tracking-wider">Adómentes</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.section>

      </div>
    </div>
  );
}