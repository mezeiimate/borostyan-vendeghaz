import { Scale, ShieldCheck } from 'lucide-react';

export default function Terms() {
  return (
    <div className="w-full bg-zinc-50 min-h-screen py-16 text-zinc-950 font-sans">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Jogi Információk</h1>
          <div className="h-px w-24 bg-emerald-600"></div>
          <p className="mt-6 text-zinc-500 font-mono text-sm">Utolsó frissítés: 2026. május 1.</p>
        </div>

        <div className="space-y-16">
          
          {/* ÁSZF SZEKCIÓ */}
          <section className="bg-white border border-zinc-200 p-8 md:p-12 shadow-sm">
            <div className="flex items-center gap-4 mb-8 border-b border-zinc-100 pb-6">
              <Scale size={32} className="text-emerald-600" />
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Általános Szerződési Feltételek (ÁSZF)</h2>
            </div>
            
            <div className="space-y-6 text-zinc-700 text-sm leading-relaxed font-light">
              <p>
                A jelen Általános Szerződési Feltételek (a továbbiakban: ÁSZF) tartalmazzák a Borostyán Vendégház (Mátraderecske) és a szálláshelyet lefoglaló vendég (a továbbiakban: Vendég) közötti jogviszony feltételeit.
              </p>
              
              <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mt-8 mb-2">1. Foglalás és Fizetés</h3>
              <p>
                A foglalás a weboldalon keresztül, az online foglalási rendszer használatával történik. A foglalás a rendszer által küldött automatikus visszaigazolással válik érvényessé. A szállásdíj kiegyenlítése a helyszínen érkezéskor, készpénzben vagy bankkártyával, illetve előre utalással lehetséges.
              </p>

              <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mt-8 mb-2">2. Lemondási Feltételek</h3>
              <p>
                A foglalás díjmentesen lemondható az érkezést megelőző 14. napig. A 14 napon belüli lemondás esetén a teljes szállásdíj 50%-a fizetendő kötbérként. Meg nem jelenés (no-show) esetén a teljes összeg 100%-a kerül kiszámlázásra.
              </p>

              <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mt-8 mb-2">3. Házirend és Felelősség</h3>
              <p>
                A Vendég köteles a szálláshelyet rendeltetésszerűen használni, a Házirendet betartani. A szálláshely területén okozott károkért a Vendég anyagi felelősséggel tartozik. A Vendégház nem vállal felelősséget a behozott értéktárgyakért.
              </p>
            </div>
          </section>

          {/* ADATVÉDELEM SZEKCIÓ */}
          <section className="bg-white border border-zinc-200 p-8 md:p-12 shadow-sm">
            <div className="flex items-center gap-4 mb-8 border-b border-zinc-100 pb-6">
              <ShieldCheck size={32} className="text-emerald-600" />
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Adatvédelmi Tájékoztató</h2>
            </div>
            
            <div className="space-y-6 text-zinc-700 text-sm leading-relaxed font-light">
              <p>
                A Borostyán Vendégház kiemelt figyelmet fordít a személyes adatok védelmére, és a GDPR (Általános Adatvédelmi Rendelet) előírásainak megfelelően jár el.
              </p>
              
              <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mt-8 mb-2">1. Kezelt Adatok Köre</h3>
              <p>
                A foglalás során a következő adatokat kérjük be és tároljuk: Név, E-mail cím, Telefonszám. Ezek az adatok kizárólag a foglalás adminisztrációjához, a számlázáshoz és a kapcsolattartáshoz szükségesek.
              </p>

              <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mt-8 mb-2">2. Sütik (Cookie-k) Használata</h3>
              <p>
                A weboldal böngészése során a rendszer kisméretű adatfájlokat (sütiket) ment a felhasználó eszközére. Ezek a sütik a munkamenet fenntartását és az oldal megfelelő működését (pl. a felugró ablakok kezelését) szolgálják. A sütik használatát a felhasználó a böngészőjében tilthatja le.
              </p>

              <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mt-8 mb-2">3. Adatok Törlése és Módosítása</h3>
              <p>
                A Vendég bármikor jogosult tájékoztatást kérni a róla tárolt adatokról, kérheti azok helyesbítését, illetve – a törvényben előírt számlázási adatok kivételével – azok törlését a megadott kapcsolattartási e-mail címen.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}