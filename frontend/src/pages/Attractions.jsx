import { motion } from 'framer-motion';
import { HeartPulse, Castle, Trees, ShoppingBag, Wine, MapPin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  {
    title: 'Gyógyulás és pihenés',
    icon: <HeartPulse size={32} className="text-emerald-600 mb-4" />,
    desc: 'Töltődj fel testben és lélekben – a környéken számos gyógy- és élményfürdő vár rád.',
    items: [
      { name: 'Mátraderecskei mofetta', desc: 'Természetes gyógyhely mozgásszervi panaszokra, pár perc sétára a vendégháztól.', link: '/latnivalok/mofetta' },
      { name: 'Bükkszéki gyógy- és strandfürdő', desc: 'Salvus víz, gyógyulás és kikapcsolódás egy helyen.' },
      { name: 'Demjén termáltó', desc: 'Különleges termáltó és Barlangfürdő.' },
      { name: 'Egri termál- és török fürdő', desc: 'Történelmi fürdőélmény a város szívében.' }
    ]
  },
  {
    title: 'Történelem és hagyományok',
    icon: <Castle size={32} className="text-emerald-600 mb-4" />,
    desc: 'Barangolj vissza a múltba, fedezd fel a környék kastélyait, várromjait és népi örökségeit!',
    items: [
      { name: 'Siroki vár', desc: 'Lenyűgöző kilátás, középkori hangulat a sziklákon.' },
      { name: 'Károlyi kastély', desc: 'Parádsasvár ékköve, gyönyörű építészeti műemlék.' },
      { name: 'Kisnánai várrom', desc: 'Késő középkori várrom és népi műemlék.' },
      { name: 'Kanázsvár rom', desc: 'Könnyű túracélpont Mátraderecske felett.' },
      { name: 'Recski tájház', desc: 'Palóc hagyományok és paraszti életmód bemutatása.' }
    ]
  },
  {
    title: 'Természet és túra',
    icon: <Trees size={32} className="text-emerald-600 mb-4" />,
    desc: 'A Mátra tele van csodaszép kirándulóhelyekkel, túraútvonalakkal, kilátókkal.',
    items: [
      { name: 'Kékestető', desc: 'Magyarország legmagasabb pontja, lenyűgöző panorámával.' },
      { name: 'Sástó és libegő', desc: 'Csónakázótó, kilátó és egy izgalmas libegőzés.' },
      { name: 'Oxygen adrenalin park', desc: 'Lombkorona sétány és kalandpark az egész családnak.' },
      { name: 'Sirok–Szajla tanösvények', desc: 'Többféle útvonal pihenőkkel és infótáblákkal.' },
      { name: 'Búzásvölgyi-tó', desc: 'Nyugodt horgásztó Recsk határában.' },
      { name: 'Fehérkő kilátó', desc: 'Könnyű túra Parád környékén pazar kilátással.' }
    ]
  },
  {
    title: 'Helyi különlegességek és piacok',
    icon: <ShoppingBag size={32} className="text-emerald-600 mb-4" />,
    desc: 'Ha szereted a helyi ízeket, kézműves termékeket, ne hagyd ki ezeket!',
    items: [
      { name: 'Palóc piac', desc: 'Helyi termelők finomságai Parádsasváron.' },
      { name: 'Kisasszony piac', desc: 'Nyüzsgő termelői piac Egerben.' },
      { name: 'Parádsasvári üvegmanufaktúra', desc: 'Évszázados üvegfúvó mesterség testközelből.' }
    ]
  },
  {
    title: 'Élmények Egerben',
    icon: <Wine size={32} className="text-emerald-600 mb-4" />,
    desc: 'Ha egy kis városi pezsgésre vágysz, Eger csak egy rövid autóút – és rengeteg élményt tartogat.',
    items: [
      { name: 'Egri vár', desc: 'Magyarország egyik leghíresebb történelmi emlékhelye.' },
      { name: 'Szépasszony-völgy', desc: 'Borospincék, borkóstolás és páratlan gasztroélmények.' },
      { name: 'Gárdonyi Géza színház', desc: 'Kulturális feltöltődés a város szívében.' }
    ]
  }
];

export default function Attractions() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="w-full bg-zinc-50 py-24 text-zinc-950 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="mb-20 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Látnivalók a környéken</h1>
          <div className="h-px w-24 bg-emerald-600 mx-auto mb-8"></div>
          <p className="text-lg text-zinc-600 font-light leading-relaxed mb-12">
            A Mátra és Mátraderecske környéke igazi kincsesláda a természet, a kultúra, a gyógyulás és a kalandok szerelmeseinek. Válogass kedvedre, és töltsd meg a pihenésed élményekkel!
          </p>
          
          {/* Térkép beillesztése */}
          <motion.div 
            className="w-full h-[400px] border-4 border-white shadow-xl bg-zinc-200"
            initial="hidden" animate="visible" variants={fadeUp}
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d85632.12876611385!2d20.06316279999999!3d47.90425029999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1shu!2shu!4v1716462000000!5m2!1shu!2shu" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mátra régió térkép"
            ></iframe>
          </motion.div>
        </div>

        <div className="space-y-24">
          {categories.map((cat, index) => (
            <motion.section 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
            >
              <div className="flex flex-col items-center text-center mb-12">
                {cat.icon}
                <h2 className="text-3xl font-bold uppercase tracking-tighter mb-4">{cat.title}</h2>
                <p className="text-zinc-500 font-light max-w-2xl text-lg">{cat.desc}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.items.map((item, idx) => (
                  <div key={idx} className="bg-white border border-zinc-200 p-8 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all group flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold uppercase tracking-tight mb-3 flex items-start gap-2">
                        <MapPin size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                        {item.name}
                      </h3>
                      <p className="text-zinc-600 font-light text-base leading-relaxed">{item.desc}</p>
                    </div>
                    
                    {item.link && (
                      <Link to={item.link} className="inline-flex items-center gap-2 mt-6 text-sm font-bold uppercase tracking-widest text-emerald-600 hover:text-emerald-500 transition-colors">
                        Részletek <ExternalLink size={16} />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

      </div>
    </div>
  );
}