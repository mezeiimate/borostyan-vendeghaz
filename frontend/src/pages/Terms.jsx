import { motion } from 'framer-motion';
import { Scale, ShieldCheck, ScrollText, AlertCircle, Camera, Wifi } from 'lucide-react';

export default function Terms() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="w-full bg-zinc-50 min-h-screen py-24 text-zinc-950 font-sans">
      <div className="max-w-4xl mx-auto px-6">
        
        <motion.div 
          className="mb-20 text-center"
          initial="hidden" animate="visible" variants={fadeUp}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Házirend és jogi információk</h1>
          <div className="h-px w-24 bg-emerald-600 mx-auto mb-8"></div>
          <p className="mt-6 text-zinc-500 font-mono text-sm">Utolsó frissítés: 2026. május 23.</p>
        </motion.div>

        <div className="space-y-16">
          
          {/* HÁZIREND SZEKCIÓ */}
          <motion.section 
            className="bg-white border border-zinc-200 p-8 md:p-12 shadow-sm"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
          >
            <div className="flex items-center gap-4 mb-8 border-b border-zinc-100 pb-6">
              <ScrollText size={32} className="text-emerald-600 shrink-0" />
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Házirend</h2>
            </div>
            
            <div className="space-y-8 text-zinc-700 text-base leading-relaxed font-light">
              <div>
                <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3">Érkezés és elutazás</h3>
                <p>
                  A szálláshely az érkezés napján 14:00 órától, az elutazás napján délelőtt 10:00 óráig áll rendelkezésre. 
                  Előzetes egyeztetés alapján van lehetőség korábbi érkezésre vagy későbbi távozásra.
                </p>
              </div>

              <div>
                <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3">Csendrendelet és pihenés</h3>
                <p>
                  A csendrendeletre és a szomszédokra való tekintettel este 22:00 és reggel 08:00 óra között hangoskodni, 
                  erős zajjal járó tevékenységet folytatni szigorúan tilos.
                </p>
              </div>

              <div>
                <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3">Dohányzás és biztonság</h3>
                <p>
                  Az épületben dohányozni (minden alternatív dohánytermékre vonatkozóan) szigorúan tilos! A kertben dohányzásra 
                  kijelölt hely a terasz és a tűzrakóhely környéke. A szobákba tilos bevinni gyúlékony anyagot. Tüzet rakni kizárólag a kijelölt helyen, szélcsendben lehet.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-zinc-100">
                <div className="flex gap-3 items-start">
                  <Wifi className="text-emerald-500 mt-1 shrink-0" size={20} />
                  <p className="text-sm">A Wi-Fi ingyenes, a jelszót érkezéskor biztosítjuk.</p>
                </div>
                <div className="flex gap-3 items-start">
                  <AlertCircle className="text-emerald-500 mt-1 shrink-0" size={20} />
                  <p className="text-sm">Elektromos autó töltésére előzetes megbeszélés alapján, felár ellenében van lehetőség.</p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ÁSZF SZEKCIÓ */}
          <motion.section 
            className="bg-zinc-950 text-white border border-zinc-800 p-8 md:p-12 shadow-sm"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
          >
            <div className="flex items-center gap-4 mb-8 border-b border-zinc-800 pb-6">
              <Scale size={32} className="text-emerald-500 shrink-0" />
              <h2 className="text-2xl font-bold uppercase tracking-tighter text-white">Általános szerződési feltételek (ÁSZF)</h2>
            </div>
            
            <div className="space-y-6 text-zinc-300 text-base leading-relaxed font-light">
              <p>
                A jelen ÁSZF tartalmazza a Borostyán Vendégház (3246 Mátraderecske, Kossuth Lajos út 50.) és a szálláshelyet lefoglaló vendég közötti jogviszony feltételeit.
              </p>
              
              <h3 className="text-white font-bold uppercase tracking-widest text-xs mt-8 mb-2">Foglalás és fizetés</h3>
              <p>
                Nálunk nincs automatizált foglalórendszer, minden vendéggel személyesen foglalkozunk. A foglalás e-mailen vagy telefonon történő visszaigazolással válik érvényessé. A szállásdíj kiegyenlítése a helyszínen, készpénzben vagy banki átutalással lehetséges. SZÉP-kártyát jelenleg nem áll módunkban elfogadni.
              </p>

              <h3 className="text-white font-bold uppercase tracking-widest text-xs mt-8 mb-2">Felelősségvállalás</h3>
              <p>
                A szálláshely területére behozott személyes tárgyakért, valamint az udvaron álló gépjárművek biztonságáért felelősséget nem vállalunk, azonban az udvart kamerarendszer védi. A szállás területén okozott kárt a károkozó 5 napon belül köteles megtéríteni.
              </p>
            </div>
          </motion.section>

          {/* ADATVÉDELEM SZEKCIÓ */}
          <motion.section 
            className="bg-white border border-zinc-200 p-8 md:p-12 shadow-sm"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
          >
            <div className="flex items-center gap-4 mb-8 border-b border-zinc-100 pb-6">
              <ShieldCheck size={32} className="text-emerald-600 shrink-0" />
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Adatvédelmi tájékoztató</h2>
            </div>
            
            <div className="space-y-6 text-zinc-700 text-base leading-relaxed font-light">
              
              <div className="bg-zinc-50 p-6 border border-zinc-100 mb-8 font-mono text-sm text-zinc-600">
                <strong>Adatkezelő:</strong> Mezei Géza<br/>
                <strong>Cím:</strong> 3246 Mátraderecske, Kossuth Lajos út 50.<br/>
                <strong>NTAK szám:</strong> MA22039829<br/>
                <strong>Adószám:</strong> 57720357-1-30
              </div>

              <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2">Kezelt adatok köre és célja</h3>
              <p>
                A kapcsolatfelvétel és foglalás során bekért adatokat (név, e-mail, telefonszám, érkezés/távozás dátuma) kizárólag a foglalások kezelésére, kapcsolattartásra, számlázásra és törvényi kötelezettségek (pl. NTAK-adatszolgáltatás) teljesítésére használjuk.
              </p>

              <div className="flex gap-4 items-start mt-6 bg-emerald-50 p-6 border border-emerald-100">
                <Camera size={24} className="text-emerald-600 shrink-0 mt-1" />
                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2">Kamerás megfigyelés</h3>
                  <p className="text-sm">
                    A vendégház udvarán biztonsági kamerarendszer működik az ingatlan és a vendégek védelme érdekében. A felvételeket saját eszközön, biztonságosan tároljuk, és max. 3 napig őrizzük meg (kivételes eset hiányában).
                  </p>
                </div>
              </div>

              <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mt-8 mb-2">Jogok és jogorvoslat</h3>
              <p>
                Ön jogosult tájékoztatást kérni, valamint kérheti adatai helyesbítését vagy törlését (a kötelezően megőrzendő számlázási adatok kivételével). Panaszával a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH) fordulhat.
              </p>
            </div>
          </motion.section>

        </div>
      </div>
    </div>
  );
}