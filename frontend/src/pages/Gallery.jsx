export default function Gallery() {
  // Magazin szintű stock fotók az erdőről és prémium belső terekről
  const images = [
    "https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=800&auto=format&fit=crop"
  ];

  return (
    <div className="w-full bg-zinc-50 py-24 text-zinc-950 font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Cím */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-4">Galéria</h1>
          <div className="h-px w-16 bg-emerald-600"></div>
        </div>

        {/* Fotó Rács */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((src, idx) => (
            <div 
              key={idx} 
              className="border border-zinc-200 bg-white p-2 aspect-[4/3] group relative overflow-hidden cursor-pointer"
            >
              <div className="w-full h-full overflow-hidden relative">
                <img 
                  src={src} 
                  alt={`Borostyán vizuális tér ${idx + 1}`} 
                  className="w-full h-full object-cover filter grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                {/* Geometrikus Tech Overlay sötétítés */}
                <div className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/40 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 border border-white px-4 py-2 transition-opacity duration-300">
                    Kép megtekintése
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}