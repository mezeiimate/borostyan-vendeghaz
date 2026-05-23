import { motion } from 'framer-motion';
import { ArrowLeft, HeartPulse, Info, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Mofetta() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 font-sans py-24 px-6">
      <div className="max-w-4xl mx-auto">
        
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <Link to="/latnivalok" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-emerald-600 mb-8 transition-colors">
            <ArrowLeft size={16} /> Vissza a látnivalókhoz
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Mátraderecskei mofetta</h1>
          <div className="h-px w-24 bg-emerald-600 mb-12"></div>
        </motion.div>

        <motion.div 
          className="bg-white border border-zinc-200 p-8 md:p-12 shadow-sm mb-12"
          initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.1 }}
        >
          <h2 className="text-2xl font-bold uppercase tracking-tighter mb-6 flex items-center gap-3">
            <HeartPulse className="text-emerald-600" size={28} />
            Őserő a föld mélyéből
          </h2>
          
          <div className="space-y-6 text-zinc-700 font-light leading-relaxed text-lg">
            <p>
              A vulkáni utóműködésként feláramló, szén-dioxidban gazdag gyógygáz hazánkban egyedülálló természeti kincs.
            </p>
            <p>
              A több éves tapasztalat azt mutatja, hogy a természetes úton feláramló széndioxidos gáz jó eredménnyel segít azoknak, akik érrendszeri betegségekben, magas vérnyomásban, a cukorbetegség érszövődményeiben, fekélyes és különböző reumatológiai betegségekben szenvednek.
            </p>
            <p>
              A kezelés szárazfürdő formájában történik, szigorú orvosi felügyelet mellett, biztonságos, esztétikus és hangulatos környezetben. A mofetta nemcsak a már kialakult problémák kezelésére, hanem megelőzésre is kiválóan alkalmas.
            </p>
          </div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.2 }}
        >
          <div className="bg-emerald-50 border border-emerald-100 p-8">
            <MapPin className="text-emerald-600 mb-4" size={32} />
            <h3 className="font-bold uppercase tracking-widest text-sm mb-3">Távolság a vendégháztól</h3>
            <p className="text-zinc-600 font-light text-sm">
              Mindössze pár perc sétatávolság. Szállásunk tökéletes bázis azok számára, akik több napos, kúraszerűen veszik igénybe a kezeléseket. Zárt parkolóval, kényelmes szobákkal és teljes nyugalommal várjuk a gyógyulni vágyókat.
            </p>
          </div>

          <div className="bg-zinc-950 text-white p-8 flex flex-col justify-center items-start">
            <Info className="text-emerald-500 mb-4" size={32} />
            <h3 className="font-bold uppercase tracking-widest text-sm mb-3 text-zinc-300">Szállás a kúra idejére</h3>
            <p className="text-zinc-400 font-light text-sm mb-6">
              Biztosítsa be szállását a kezelések időtartamára a Borostyán Vendégházban!
            </p>
            <Link to="/foglalas" className="bg-emerald-600 text-white px-6 py-3 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-zinc-950 transition-colors">
              Szoba foglalása
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}