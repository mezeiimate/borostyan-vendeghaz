import { motion } from 'framer-motion';
import { Scale, ShieldCheck, ScrollText, ClipboardList, Target, CalendarDays, Camera, Cookie, Handshake, Megaphone, Landmark, Gavel, RefreshCw, BadgeInfo } from 'lucide-react';

export default function Terms() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="w-full bg-zinc-50 min-h-screen py-24 text-zinc-950 font-sans">
      <div className="max-w-5xl mx-auto px-6">
        
        <motion.div 
          className="mb-16 text-center"
          initial="hidden" animate="visible" variants={fadeUp}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Házirend és jogi információk</h1>
          <div className="h-px w-24 bg-emerald-600 mx-auto mb-8"></div>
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
            
            <div className="space-y-6 text-zinc-700 text-sm md:text-base leading-relaxed font-light">
              <p className="font-bold text-zinc-900">Kedves Vendégeink!</p>
              <p>A vendégházunkat magánszállás keretein belül működtetjük. Annak érdekében, hogy a szálláshelyünkön töltött idő kellemes, a pihenésük pedig zavartalan legyen és elkerüljük az esetleges félreértéseket kérjük, ismerkedjenek meg házirendünkkel.</p>
              <p>A szállás igénybevételével Önök elismerik, és elfogadják annak házirendjét, valamint kötelezettséget vállalnak az abban foglaltak betartására, és felelősséget vállalnak a házirend be nem tartása miatt okozott károkért. A házirend betartása a vendégházban tartózkodó minden személy számára kötelező, a házirend bármilyen nemű megsértése azonnali távozási kötelezettséget von maga után.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2 border-l-2 border-emerald-500 pl-2">Érkezés és elutazás</h3>
                  <p className="mb-2">A szálláshely az érkezés napján 14:00 órától az elutazás napján délelőtt 10:00 óráig áll rendelkezésre. Vendégházunk családi vállalkozás, munkaidőnk változatos. Rendelkezésre állunk érkezési és távozási időpontban, de leginkább vendégeink érkezési idejéhez igazítjuk.</p>
                  <p className="mb-2">Lehetőség van a szállás korábbi időpontban való elfoglalásához, illetve a távozás napján történő későbbi kijelentkezéshez. Azonban mindkét esetben előzetes egyeztetésre van szükség. Amennyiben úgy döntenek, hogy az itt tartózkodást előbb szakítják meg, nem áll módunkban a szállás díját visszafizetni.</p>
                  <p className="mb-2">A szállás elfoglalásakor vendégeinknek be kell mutatniuk személyes okmányaikat. Vendégeink érkezéskor szoba és kapukulcsot is kapnak. A távozás napján kérjük, a kulcsot kívülről a szoba ajtajában hagyni! A kulcsok esetleges elvesztése esetén a vendégek kötelesek azt haladéktalanul jelezni és annak árát, illetve a zárcserét a szállásadónak megtéríteni.</p>
                </div>

                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2 border-l-2 border-emerald-500 pl-2">Fizetés</h3>
                  <p className="mb-2">A szállásdíj és az idegenforgalmi adó megfizetése érkezés előtt / távozáskor történik – megbeszélés alapján. A szálláshelyen a következő fizetési módok állnak rendelkezésre: készpénz és utalás (SZÉP-kártyát nem áll módunkban elfogadni).</p>
                  
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2 mt-6 border-l-2 border-emerald-500 pl-2">Látogatók fogadása</h3>
                  <p className="mb-2">A vendégházat a megrendelésben szereplő számú vendég veheti igénybe, maximum 10+1 fő. A szállásadó jogosult - előzetes bejelentés nélkül - ellenőrizni, hogy a szálláshelyen a fizetett létszámban tartózkodnak-e.</p>
                  <p>A vendégházban a vendégeknek a tulajdonossal történő egyeztetés után lehetőségük van látogatók fogadására, kizárólag a közösségi helyiségekben. A megbeszélt időponton túl maradó látogatóknak a mindenkori szállásdíjat számoljuk fel. A csendrendeletre és a többi vendégünkre való tekintettel kérjük, mindenféle zajos tevékenységet legyenek szívesek mellőzni!</p>
                </div>

                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2 border-l-2 border-emerald-500 pl-2">Berendezés</h3>
                  <p className="mb-2">Kérjük a szálláshely épületeit és eszközeit rendeltetésszerűen használni. A házban található berendezési tárgyakat csak a szállásadó előzetes hozzájárulásával lehet átrendezni. A szállásadó nem vállal felelősséget a nem rendeltetésszerű használatból adódó anyagi károkért vagy balesetekért.</p>
                  <p className="mb-2">Kérjük, hogy figyeljenek a rendre, óvják a ház berendezését. A házban lévő berendezési tárgyakat (ágynemű, pléd, asztalok, székek, stb.) ne vigyék ki a teraszra, a kertbe. A ház törölközőit, plédjeit házon kívülre (strandra, fürdőbe) kivinni tilos!</p>
                  <p className="mb-2">A szobák elhagyásakor zárják el a vizet, villanyt, csukják be az ablakot, és zárják be az ajtót. A szállás területén okozott kárt a károkozó 5 napon belül köteles megtéríteni. Tíz napnál hosszabb tartózkodás esetén lehetőség van ágynemű/törölköző cseréjét, illetve takarítást kérni.</p>
                </div>

                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2 border-l-2 border-emerald-500 pl-2">Étkezés és szemét</h3>
                  <p className="mb-2">Kérjük étkezésre a konyhát vagy a teraszt használni, a szobákban ne étkezzenek. A konyhát kérjük tartsák rendben. A szemét gyűjtése a kihelyezett szemetesekben lehetséges. A háztartási szemetet (lebomló) a konyhai szemetesben helyezzék el. Ha megtelnek, ürítsék ki a kiskapunál található nagy kukák valamelyikébe, és elutazáskor ne hagyjanak mosatlan edényt.</p>
                  
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2 mt-6 border-l-2 border-emerald-500 pl-2">Dohányzás és biztonság</h3>
                  <p className="mb-2">A szálláshelyen 18 éven aluli vendégek szeszesitalt nem fogyaszthatnak, nem dohányozhatnak! Az épületben dohányozni (ez minden alternatív dohánytermékre vonatkozik!), valamint füstölőt, gyertyát használni tilos! Kijelölt hely: terasz és a tűzrakóhely. A vendégház egész területén a drog fogyasztása TILOS!</p>
                  <p>A szobákba tilos bevinni bármiféle gyúlékony anyagot, eszközt! 22 óra és reggel 8 óra között hangoskodni szigorúan tilos.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-100">
                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2 border-l-2 border-emerald-500 pl-2">Kert, parkolás és egyéb</h3>
                  <p className="mb-2">Parkolni az udvar területén a kijelölt helyeken lehetséges. Elektromos autó töltésre előzetes megbeszélés alapján plusz költsége fejében van lehetőség. A kertet a házigazda gondozza. Szemetet ne dobáljanak el.</p>
                  <p className="mb-2">Tüzet rakni kizárólag a kijelölt tűzrakó helyen a kijelölt farakásból, szélcsendben, egy vödör oltóvízzel felszerelkezve lehet. A tűzrakó helyet a vendég saját felelősségére használhatja. Tűz esetén azonnal kezdje az oltást és hívja a tűzoltókat a 105-ös számon, majd értesítse a szállásadót is. A kerti bográcsozáshoz minden eszközt a tulajdonos biztosít, melyek tisztán kerülnek visszaadásra. A fát a házigazda biztosítja.</p>
                </div>
                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-2 border-l-2 border-emerald-500 pl-2">Felelősség korlátozása</h3>
                  <p className="mb-2">A szálláshely területére behozott, a szobákban hagyott személyes tárgyakért (pl. ékszer, telefon, laptop), valamint az udvaron álló gépjárművek biztonságáért felelősséget nem vállalunk! Udvarunkon kamera szolgálja a biztonságérzetet.</p>
                  <p className="mb-2">A szállásadó nem vállal felelősséget, és kártérítést nem áll módjában fizetni a természeti csapásokból eredő károkért (jégeső, villámcsapás), a közüzemi szolgáltatók hálózati meghibásodásából eredő kellemetlenségekért, vagy az esetleges balesetekért.</p>
                  <p>A szállásadó fenntartja a jogot, hogy a botrányosan viselkedő, a házirendet be nem tartó vendégeket nem fogadja, illetve a szállásról azonnal eltávolítja.</p>
                </div>
              </div>

            </div>
          </motion.section>

          {/* ADATVÉDELMI TÁJÉKOZTATÓ / ÁSZF SZEKCIÓ */}
          <motion.section 
            className="bg-white border border-zinc-200 p-8 md:p-12 shadow-sm"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
          >
            <div className="flex items-center gap-4 mb-8 border-b border-zinc-100 pb-6">
              <ShieldCheck size={32} className="text-emerald-600 shrink-0" />
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Adatvédelmi tájékoztató / Általános szerződési feltételek</h2>
            </div>
            
            <div className="space-y-8 text-zinc-700 text-sm md:text-base leading-relaxed font-light">
              
              <div className="bg-zinc-50 p-6 border border-zinc-200 font-mono text-sm text-zinc-800 shadow-sm">
                <strong className="flex items-center gap-2 mb-4 text-zinc-950 uppercase tracking-widest border-b border-zinc-200 pb-3">
                  <BadgeInfo size={18} className="text-emerald-600" /> Ki az adatkezelő?
                </strong>
                Név: Mezei Géza<br/>
                Cím: 3246 Mátraderecske, Kossuth Lajos út 50.<br/>
                E-mail: info@borostyanvendeghaz-matraderecske.hu<br/>
                Telefon: +36 20 446 1216<br/>
                NTAK szám: MA22039829<br/>
                Adószám: 57720357-1-30<br/><br/>
                <span className="text-xs text-zinc-500">Mezei Géza megfelelő intézkedéseket hoz annak érdekében, hogy az érintettek részére a személyes adatok kezelésére vonatkozó, a GDPR 13. és a 14. cikkben említett valamennyi információt és a 15–22. és 34. cikk szerinti minden egyes tájékoztatást tömör, átlátható, érthető és könnyen hozzáférhető formában, világosan és közérthetően megfogalmazva nyújtsa.</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <ClipboardList size={16} className="text-emerald-600" /> Milyen adatokat kezelünk?
                  </h3>
                  <p className="mb-2">A kapcsolatfelvétel és foglalás során a következő személyes adatokat kérhetjük el:</p>
                  <ul className="list-disc pl-5 space-y-1 mb-4">
                    <li>név</li>
                    <li>e-mail cím</li>
                    <li>telefonszám</li>
                    <li>érkezés és távozás dátuma</li>
                    <li>vendégek száma</li>
                    <li>egyéb, Ön által önkéntesen megadott információ (pl. kérés, megjegyzés)</li>
                  </ul>

                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 mt-8 flex items-center gap-2">
                    <Target size={16} className="text-emerald-600" /> Miért kezeljük ezeket az adatokat?
                  </h3>
                  <p className="mb-2">Az adatkezelés célja:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>foglalások kezelése</li>
                    <li>kapcsolattartás</li>
                    <li>számlázás</li>
                    <li>törvényi kötelezettségek teljesítése (pl. NTAK-adatszolgáltatás)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <Scale size={16} className="text-emerald-600" /> Mi az adatkezelés jogalapja?
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 mb-6">
                    <li>Az Ön hozzájárulása</li>
                    <li>Szerződés teljesítése (foglalás)</li>
                    <li>Jogszabályi kötelezettség teljesítése</li>
                  </ul>

                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <CalendarDays size={16} className="text-emerald-600" /> Mennyi ideig őrizzük meg az adatokat?
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Foglalási adatok: 5 év (számlázási szabályok miatt)</li>
                    <li>Kapcsolatfelvételi adatok: 1 év</li>
                    <li>Kamerafelvételek: max. 3 nap (kivételes eset hiányában)</li>
                  </ul>
                </div>
              </div>

              <div className="bg-emerald-50 p-6 border border-emerald-100">
                <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                  <Camera size={16} className="text-emerald-600" /> Kamerás megfigyelés
                </h3>
                <p className="mb-2">A vendégház udvarán biztonsági kamerarendszer működik a vendégek, a szolgáltató és az ingatlan védelme érdekében. A kamerák kizárólag az udvar területét figyelik. A rendszer képrögzítésre és hangrögzítésre is alkalmas, és azt végzi is.</p>
                <p className="mb-2">A felvételeket a Szolgáltató saját eszközön, biztonságosan tárolja, és csak az adatkezelés céljához szükséges ideig őrzi meg (maximum 3 nap).</p>
                <p className="text-sm font-medium">Jogalap: a Szolgáltató jogos érdeke (GDPR 6. cikk (1) f)).</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <Cookie size={16} className="text-emerald-600" /> Használunk sütiket (cookie-kat)?
                  </h3>
                  <p className="mb-2">Igen. A weboldal működéséhez és statisztikai célokra az alábbi cookie-kat használjuk:</p>
                  <ul className="list-disc pl-5 space-y-1 mb-4">
                    <li>Technikai és statisztikai sütik</li>
                    <li>Facebook-pixel (látogatottság mérése, kampányok elemzése)</li>
                  </ul>
                  <p>A sütik használatát Ön a böngészőjében bármikor letilthatja.</p>
                </div>

                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <Handshake size={16} className="text-emerald-600" /> Kinek adjuk át az adatokat?
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 mb-4">
                    <li>könyvelő (számlázás céljából)</li>
                    <li>hatóságok (pl. NAV, NTAK) jogszabályi kötelezettség esetén</li>
                  </ul>
                  <p className="mb-2 font-medium">Nem történik adatértékesítés vagy marketingcélú adattovábbítás.</p>
                  <p>Hírlevélre való feliratkozás/leiratkozás lehetősége: nem használunk hírleveleket.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-100">
                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <Megaphone size={16} className="text-emerald-600" /> Milyen jogai vannak?
                  </h3>
                  <p className="mb-2">Ön jogosult:</p>
                  <ul className="list-disc pl-5 space-y-1 mb-8">
                    <li>tájékoztatást kérni az adatkezelésről</li>
                    <li>kérni személyes adatainak helyesbítését vagy törlését</li>
                    <li>tiltakozni az adatkezelés ellen</li>
                    <li>panaszt tenni az adatvédelmi hatóságnál</li>
                  </ul>

                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <Landmark size={16} className="text-emerald-600" /> Hol tehet panaszt?
                  </h3>
                  <p className="mb-2 font-bold">Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)</p>
                  <p className="text-sm">
                    📍 Cím: 1125 Budapest, Szilágyi Erzsébet fasor 22/C<br/>
                    📧 E-mail: ugyfelszolgalat@naih.hu<br/>
                    🌐 Weboldal: www.naih.hu<br/>
                    📞 Telefon: +36 1 391 1400
                  </p>
                </div>

                <div>
                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <RefreshCw size={16} className="text-emerald-600" /> Adatkezelési tájékoztató módosítása
                  </h3>
                  <p className="mb-6">Fenntartjuk a jogot jelen Adatkezelési tájékoztató módosítására, amelyről az érintetteket megfelelő módon tájékoztatjuk. Az adatkezeléssel kapcsolatos információk közzététele a weboldalon történik. Kérjük Önt, hogy mielőtt a felügyeleti hatósághoz vagy bírósághoz fordulna panaszával – egyeztetés és a felmerült probléma minél gyorsabb megoldása érdekében – keressen meg.</p>

                  <h3 className="text-zinc-900 font-bold uppercase tracking-widest text-xs mb-3 flex items-center gap-2">
                    <Gavel size={16} className="text-emerald-600" /> Irányadó jogszabályok
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 mb-4 text-sm">
                    <li>a természetes személyeknek a személyes adatok kezeléséről szóló az Európai Parlament és a Tanács (EU) 2016/679 rendelete (GDPR)</li>
                    <li>az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény – (Info tv.)</li>
                    <li>a Polgári Törvénykönyvről szóló 2013. évi V. törvény (Ptk.)</li>
                    <li>az elektronikus kereskedelmi szolgáltatások, valamint az információs társadalommal összefüggő szolgáltatások egyes kérdéseiről szóló 2001. évi CVIII. törvény – (Eker tv.)</li>
                    <li>az elektronikus hírközlésről szóló 2003. évi C. törvény – (Ehtv)</li>
                    <li>a fogyasztóvédelemről szóló 1997. évi CLV. törvény (Fogyv tv.)</li>
                    <li>a panaszokról és a közérdekű bejelentésekről szóló 2013. évi CLXV. törvény. (Pktv.)</li>
                    <li>a gazdasági reklámtevékenység alapvető feltételeiről és egyes korlátairól szóló 2008. évi XLVIII. törvény (Grtv.)</li>
                  </ul>
                  
                  <div className="mt-6 p-4 bg-zinc-100 text-sm text-zinc-600 border border-zinc-200">
                    <strong className="text-zinc-900 block mb-1">Frissítés</strong>
                    Ez az adatkezelési tájékoztató 2025. április 09-től érvényes, és visszavonásig vagy frissítésig hatályos.
                  </div>
                </div>
              </div>

            </div>
          </motion.section>

        </div>
      </div>
    </div>
  );
}