import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Ide jöhetnek majd a saját fotóitok elérési útjai
  const images = [
    { id: 1, src: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=1200&auto=format&fit=crop", alt: "Kényelmes hálószoba a Mátrában" },
    { id: 2, src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop", alt: "Nappali és közösségi tér" },
    { id: 3, src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop", alt: "Teljesen felszerelt konyha" },
    { id: 4, src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop", alt: "Fedett kerti terasz" },
    { id: 5, src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop", alt: "Modern fürdőszoba" },
    { id: 6, src: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1200&auto=format&fit=crop", alt: "Kilátás az udvarra" }
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  // Esc gomb figyelése a lightbox bezárásához
  // (Nem kötelező, de jó UX apróság)
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setSelectedImage(null);
    }
  };

  return (
    <div className="w-full bg-zinc-50 min-h-screen py-24 text-zinc-950 font-sans" onKeyDown={handleKeyDown}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <motion.div 
          className="mb-16 text-center"
          initial="hidden" animate="visible" variants={fadeUp}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Galéria</h1>
          <div className="h-px w-24 bg-emerald-600 mx-auto mb-8"></div>
          <p className="text-lg text-zinc-600 font-light max-w-2xl mx-auto leading-relaxed">
            Tekintsd meg a Borostyán Vendégház belső tereit, kényelmes szobáinkat és a csodálatos erdei környezetet.
          </p>
        </motion.div>

        {/* FOTÓ RÁCS */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
        >
          {images.map((img) => (
            <motion.div 
              key={img.id} 
              variants={fadeUp}
              className="relative aspect-[4/3] overflow-hidden cursor-pointer group border border-zinc-200 bg-white p-2 shadow-sm hover:border-emerald-400 transition-colors"
              onClick={() => setSelectedImage(img)}
            >
              <div className="w-full h-full overflow-hidden relative">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  loading="lazy"
                  className="w-full h-full object-cover filter grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                {/* Hover sötétítés és ikon */}
                <div className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/40 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110" size={32} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* LIGHTBOX (KÉPNÉZEGETŐ OVERLAY) */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-zinc-950/95 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out backdrop-blur-sm"
          >
            {/* Bezárás gomb */}
            <button 
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
              className="absolute top-6 right-6 md:top-8 md:right-8 text-white/70 hover:text-white transition-colors"
            >
              <X size={40} />
            </button>
            
            {/* Maga a megnyitott kép */}
            <motion.img 
              key={selectedImage.id}
              src={selectedImage.src}
              alt={selectedImage.alt}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="max-w-full max-h-full object-contain shadow-2xl border-4 border-white/5 cursor-default"
              onClick={(e) => e.stopPropagation()} // Megakadályozza, hogy a képre kattintva bezáródjon
            />
            
            {/* Képaláírás */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-8 left-0 right-0 text-center pointer-events-none"
            >
              <span className="bg-zinc-950/80 text-white px-6 py-3 text-sm font-bold uppercase tracking-widest border border-white/10">
                {selectedImage.alt}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}