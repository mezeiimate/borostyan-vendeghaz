import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Wifi, Car, Waves, Flame, Users, Fish, Bike, HeartPulse, Phone, Mail } from 'lucide-react';

export default function Home() {
  // Animációs alapbeállítások a Framer Motion-höz
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="w-full font-sans text-zinc-950 bg-zinc-50">
      
      {/* HERO SZEKCIÓ */}
      <section className="bg-zinc-950 text-white py-32 md:py-48 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        <motion.div 
          className="relative z-10 max-w-4xl mx-auto"
          initial="hidden" animate="visible" variants={fadeUp}
        >
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-6 drop-shadow-lg">Borostyán Vendégház</h1>
          <p className="text-zinc-100 mb-10 text-xl md:text-2xl font-light leading-relaxed drop-shadow-md">
            Nyugodt pihenés a Mátrában. Kényelmes szállás családoknak, baráti társaságoknak és a Mofettába érkező gyógyulni vágyóknak.
          </p>
          <Link to="/foglalas" className="inline-block bg-emerald-600 px-10 py-5 text-lg font-bold uppercase tracking-widest hover:bg-white hover:text-zinc-950 transition-colors shadow-2xl">
            Szoba foglalása
          </Link>
        </motion.div>
      </section>

      {/* GYORS INFORMÁCIÓK (USP Sáv) */}
      <section className="bg-emerald-600 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: <Users size={36} />, text: "Akár 11 fő részére" },
            { icon: <Waves size={36} />, text: "Kerti jakuzzi" },
            { icon: <Flame size={36} />, text: "Kemence & bogrács" },
            { icon: <Car size={36} />, text: "Zárt parkoló" }
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              {item.icon}
              <span className="font-bold uppercase tracking-widest text-base">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* RÓLUNK - SZEMÉLYES BEMUTATKOZÁS */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold uppercase tracking-tighter mb-4">Üdvözlünk a Mátrában!</h2>
              <div className="h-px w-24 bg-emerald-600"></div>
            </div>
            
            <div className="text-zinc-700 text-lg md:text-xl font-light leading-loose space-y-6">
              <p>
                <strong>Sziasztok! Mezei Géza vagyok, a Borostyán Vendégház gazdája</strong> – mármint szó szerint is, meg úgy is, hogy néha füvet nyírok, máskor meg vendégeket fogadok.
              </p>
              <p>
                Régóta szemeztem ezzel a házzal, és pár éve végre valóra vált az álmom. Ma már a feleségemmel, Krisztinával együtt alakítjuk, szépítgetjük a helyet. Szeretjük a vidéki életérzést, a természetet és a régi tárgyakat.
              </p>
              <p>
                A célunk az, hogy egy olyan helyet hozzunk létre, ahol mindenki lelassíthat és kiszakadhat a hétköznapok rohanásából. A legnagyobb bók számunkra, amikor a vendégek azt mondják: itt olyan, mintha hazaérkeznének.
              </p>
              <p className="font-bold text-zinc-900 pt-4">
                Gyere el hozzánk, kapcsolj ki egy picit, és legyél a vendégünk! Nyitott kapuval és friss kávéval várunk!
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="relative h-[600px] w-full bg-zinc-200">
            <img 
              src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1000&auto=format&fit=crop" 
              alt="Borostyán Vendégház Kertje" 
              className="w-full h-full object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-xl border border-zinc-100 hidden md:block">
              <p className="text-2xl font-bold tracking-tighter uppercase text-emerald-600">5 kényelmes szoba</p>
              <p className="text-zinc-500 font-mono text-sm mt-1">Saját fürdőszobával</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* KIKNEK AJÁNLJUK? (Kártyás szekció) */}
      <section className="py-24 bg-zinc-100 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          >
            <h2 className="text-4xl font-bold uppercase tracking-tighter mb-4">Kiknek ajánljuk?</h2>
            <div className="h-px w-24 bg-emerald-600 mx-auto"></div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            {[
              { icon: <HeartPulse size={40} />, title: "Mofettába érkezőknek", desc: "A Mátraderecskei Széndioxid Gyógygázfürdő pár perc sétára van tőlünk. Tökéletes bázis a többnapos kúrák idejére nyugodt, csendes környezetben." },
              { icon: <Bike size={40} />, title: "Motorosoknak", desc: "Én magam is motoros vagyok, így tudom, mi kell a túra után: zárt, biztonságos udvar a gépeknek, jakuzzi és egy jó bográcsozás a csapatnak." },
              { icon: <Fish size={40} />, title: "Horgászoknak", desc: "A népszerű Búzásvölgyi-tó mindössze 10 percre (7 km) található. A sikeres pecanap után a teraszon és a kemencénél folytatódhat az este." },
              { icon: <Users size={40} />, title: "Baráti társaságoknak", desc: "Akár a teljes ház (11 fő) is bérelhető. Tágas közös konyha, fedett terasz, pingpong, darts és teljes elvonulás várja a csapatépítőket." }
            ].map((card, idx) => (
              <motion.div key={idx} variants={fadeUp} className="bg-white p-10 shadow-sm border border-zinc-200 hover:border-emerald-500 transition-colors">
                <div className="text-emerald-600 mb-6">{card.icon}</div>
                <h3 className="text-2xl font-bold uppercase tracking-tighter mb-4">{card.title}</h3>
                <p className="text-zinc-600 text-lg font-light leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TÉRKÉP ÉS FACEBOOK INTEGRÁCIÓ */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Google Maps Iframe */}
          <motion.div 
            className="h-[600px] w-full border-4 border-white shadow-xl bg-zinc-200"
            initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2681.4422206411516!2d20.086300075630043!3d47.94706597920704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x474011eb11c08afb%3A0xc622e9e63c0a4e32!2sM%C3%A1traderecske%2C%20Kossuth%20Lajos%20%C3%BAt%2050%2C%203246!5e0!3m2!1shu!2shu!4v1716460000000!5m2!1shu!2shu" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Borostyán Vendégház Térkép"
            ></iframe>
          </motion.div>

          {/* Facebook Feed & Kapcsolat */}
          <motion.div 
            className="flex flex-col h-[600px]"
            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <div className="mb-6 space-y-4">
              <h2 className="text-3xl font-bold uppercase tracking-tighter mb-2">Itt találsz minket</h2>
              <div className="h-px w-24 bg-emerald-600 mb-4"></div>
              
              <div className="space-y-3 text-lg text-zinc-700 font-light">
                <p className="flex items-center gap-3">
                  <MapPin className="text-emerald-600 shrink-0" size={24} /> 
                  3246 Mátraderecske, Kossuth Lajos út 50.
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="text-emerald-600 shrink-0" size={24} /> 
                  <a href="tel:+36204461216" className="hover:text-emerald-600 transition-colors">+36 20 446 1216</a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="text-emerald-600 shrink-0" size={24} /> 
                  <a href="mailto:info@borostyanvendeghaz-matraderecske.hu" className="hover:text-emerald-600 transition-colors">info@borostyanvendeghaz-matraderecske.hu</a>
                </p>
              </div>

              <div className="pt-2">
                <Link to="/foglalas" className="inline-block bg-zinc-950 text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-emerald-600 transition-colors">
                  Azonnali foglalás
                </Link>
              </div>
            </div>

            <div className="flex-grow bg-white border border-zinc-200 shadow-sm overflow-hidden p-4">
              <h3 className="text-lg font-bold uppercase tracking-widest mb-4 text-zinc-900 border-b border-zinc-100 pb-2">Hírek a Facebookról</h3>
              <iframe 
                src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FMatraderecskeBorostyanVendeghaz&tabs=timeline&width=500&height=400&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=false" 
                width="100%" 
                height="100%" 
                style={{ border: 'none', overflow: 'hidden' }} 
                scrolling="no" 
                frameBorder="0" 
                allowFullScreen={true} 
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="Facebook Feed"
              ></iframe>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}