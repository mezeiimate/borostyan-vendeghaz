import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Mofetta() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 font-sans py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-emerald-600 mb-8 transition-colors">
          <ArrowLeft size={16} /> Vissza a Kezdőlapra
        </Link>
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Mátraderecskei Mofetta</h1>
        <div className="h-px w-24 bg-emerald-600 mb-12"></div>
        
        <div className="prose prose-zinc max-w-none text-zinc-700 font-light leading-loose">
          <p className="text-lg font-bold text-zinc-900 mb-6">
            A vulkáni utóműködésként feláramló, szén-dioxidban gazdag gyógygáz hazánkban egyedülálló természeti kincs.
          </p>
          <p>
            A körülbelül 1000 méter mélyből feltörő gáz rendkívül jó hatással van a különböző érrendszeri betegségekre, 
            magas vérnyomásra, valamint mozgásszervi panaszokra. A kezelés szárazfürdő formájában történik, 
            szigorú orvosi felügyelet mellett. A Mofetta nemcsak a már kialakult problémák kezelésére, hanem megelőzésre is kiválóan alkalmas.
          </p>
          <p className="mt-8 p-6 bg-white border border-zinc-200">
            <strong className="block uppercase text-xs tracking-widest text-zinc-400 mb-2">Távolság a vendégháztól</strong>
            Pár perc sétatávolság. Szállásunk tökéletes bázis azok számára, akik kúraszerűen veszik igénybe a kezeléseket.
          </p>
          
          <div className="mt-12 text-center">
            <Link to="/foglalas" className="inline-block bg-emerald-600 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-950 transition-colors">
              Szoba foglalása a kúra idejére
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}