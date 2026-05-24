import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, BedDouble, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, CalendarClock } from 'lucide-react';
import { DateRange } from 'react-date-range';
import { hu } from 'date-fns/locale';
import { format, eachDayOfInterval } from 'date-fns';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

export default function Booking() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // Backend adatok
  const [availableRooms, setAvailableRooms] = useState([]);
  const [agePolicies, setAgePolicies] = useState([]);
  const [closedDates, setClosedDates] = useState([]);
  
  // Dátumválasztó state
  const [dateRange, setDateRange] = useState([{
    startDate: new Date(),
    endDate: new Date(new Date().setDate(new Date().getDate() + 1)),
    key: 'selection'
  }]);
  
  // Naptár nézete és egy egyedi kulcs az "Ugrás a mai napra" kényszerítéséhez
  const [shownDate, setShownDate] = useState(new Date());
  const [calendarKey, setCalendarKey] = useState(Date.now());

  const [guests, setGuests] = useState({ felnott: 2, gyermek: 0, baba: 0 });
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [contact, setContact] = useState({ name: '', email: '', phone: '', note: '' });
  const [calculatedPrice, setCalculatedPrice] = useState(0);

  // 1. Alapkonfiguráció betöltése
  useEffect(() => {
    fetch('http://localhost:5002/api/public/config')
      .then(res => res.json())
      .then(data => {
        if (data.agePolicies) {
          const initialGuests = {};
          data.agePolicies.forEach(p => {
            // Dinamikusan a DB-ből szedjük a korosztályokat
            initialGuests[p.policy_name] = p.policy_name.toLowerCase() === 'felnőtt' ? 2 : 0;
          });
          setAgePolicies(data.agePolicies);
          setGuests(initialGuests);
        }
        if (data.closedDates) {
          let blocked = [];
          data.closedDates.forEach(cd => {
            const dates = eachDayOfInterval({ start: new Date(cd.start_date), end: new Date(cd.end_date) });
            blocked = [...blocked, ...dates];
          });
          setClosedDates(blocked);
        }
      })
      .catch(err => console.error("Hiba a konfig betöltésekor:", err));
  }, []);

  // 2. Árkalkuláció
  useEffect(() => {
    if (step < 2) return;
    
    let total = 0;
    const start = dateRange[0].startDate;
    const end = dateRange[0].endDate;
    const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
    const month = start.getMonth() + 1;
    
    // Nyári vs Téli ár
    const isSummer = month >= 6 && month <= 8;
    const basePrice = isSummer ? 7000 : 10000;

    if (selectedRooms.length === 5) {
      total = 70000 * nights;
    } else {
      Object.entries(guests).forEach(([category, count]) => {
        if (count > 0) {
          const policy = agePolicies.find(p => p.policy_name === category);
          const discount = policy ? policy.discount_percent : 0;
          const pricePerNight = basePrice * (1 - (discount / 100));
          total += pricePerNight * count * nights;
        }
      });
    }

    setCalculatedPrice(total);
  }, [guests, dateRange, step, selectedRooms, agePolicies]);

  // Ünnepek ellenőrzése
  const checkHoliday = (date) => {
    const formatted = format(date, 'MM-dd');
    const holidays = ['01-01', '03-15', '05-01', '08-20', '10-23', '11-01', '12-25', '12-26'];
    return holidays.includes(formatted);
  };

  // Ugrás a mai napra funkció kényszerített frissítéssel
  const jumpToToday = () => {
    setShownDate(new Date());
    setCalendarKey(Date.now()); // React kényszerítése a naptár újrarenderelésére
  };

  // Keresés gomb (1. lépés -> 2. lépés)
  const searchRooms = async () => {
    const startStr = format(dateRange[0].startDate, 'yyyy-MM-dd');
    const endStr = format(dateRange[0].endDate, 'yyyy-MM-dd');

    if (startStr === endStr) {
      setError("Kérjük, válasszon legalább egy éjszakát!");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:5002/api/public/check-availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ startDate: startStr, endDate: endStr })
      });
      
      if (!res.ok) throw new Error("Hiba történt a szobák lekérésekor.");
      
      const data = await res.json();
      if (!data.available) {
        throw new Error(data.message || "A ház ebben az időszakban technikai okok miatt nem foglalható.");
      }

      // Elérhető szobák szűrése a lekérdezés alapján
      const configRes = await fetch('http://localhost:5002/api/public/config');
      const configData = await configRes.json();
      
      const occupiedRoomIds = data.overlappingRooms ? data.overlappingRooms.map(r => r.room_id) : [];
      const freeRooms = configData.rooms.filter(r => !occupiedRoomIds.includes(r.id));
      
      setAvailableRooms(freeRooms);
      setSelectedRooms([]); // Töröljük a korábbi kiválasztásokat
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleRoom = (roomId) => {
    setSelectedRooms(prev => prev.includes(roomId) ? prev.filter(id => id !== roomId) : [...prev, roomId]);
  };

  // Szigorú kapacitás validáció a 3. lépés előtt
  const validateAndProceedToContact = () => {
    if (selectedRooms.length === 0) {
      setError("Kérjük, válasszon ki legalább egy szobát a folytatáshoz!");
      return;
    }

    // A babákat általában nem számolják bele az ágykapacitásba, de a felnőtt és a gyermek igen!
    let totalGuestsToFit = 0;
    Object.entries(guests).forEach(([cat, count]) => {
      if (cat.toLowerCase() !== 'baba') {
        totalGuestsToFit += Number(count);
      }
    });

    const selectedCapacity = availableRooms
      .filter(r => selectedRooms.includes(r.id))
      .reduce((sum, r) => sum + Number(r.max_capacity), 0);

    if (totalGuestsToFit > selectedCapacity) {
      setError(`Kapacitáshiba! A kiválasztott szobák maximum ${selectedCapacity} főt bírnak el, de Önök ${totalGuestsToFit} fővel (felnőtt és gyermek) érkeznének.`);
      return;
    }

    setError(null);
    setStep(3);
  };

  // Végleges foglalás küldése az adatbázisba
  const submitBooking = async () => {
    if (!contact.name || !contact.email || !contact.phone) {
      setError("Kérjük, töltse ki az összes csillaggal jelölt kötelező adatot!");
      return;
    }

    setLoading(true);
    setError(null);
    
    const guestBreakdown = Object.entries(guests).map(([category, count]) => ({
      category, count: Number(count)
    })).filter(g => g.count > 0);

    const bookingPayload = {
      guest_name: contact.name,
      guest_email: contact.email,
      guest_phone: contact.phone,
      guest_breakdown: JSON.stringify(guestBreakdown),
      startDate: format(dateRange[0].startDate, 'yyyy-MM-dd'),
      endDate: format(dateRange[0].endDate, 'yyyy-MM-dd'),
      total_price: calculatedPrice,
      room_ids: selectedRooms,
      note: contact.note 
    };

    try {
      const res = await fetch('http://localhost:5002/api/public/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload)
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Hiba a foglalás során.");
      
      setSuccess(true);
      setStep(4);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const pageTransition = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } }
  };

  // Dinamikus kapacitás kijelző kiszámítása (UI visszajelzéshez)
  const currentSelectedCapacity = availableRooms
    .filter(r => selectedRooms.includes(r.id))
    .reduce((sum, r) => sum + Number(r.max_capacity), 0);
  
  let requiredCapacity = 0;
  Object.entries(guests).forEach(([cat, count]) => {
    if (cat.toLowerCase() !== 'baba') requiredCapacity += Number(count);
  });

  return (
    <div className="w-full bg-zinc-50 min-h-screen py-24 text-zinc-950 font-sans">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* CÍMSOR ÉS LÉPÉSEK */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Szoba foglalása</h1>
          <div className="h-px w-24 bg-emerald-600 mx-auto mb-8"></div>
          
          {step < 4 && (
            <div className="flex justify-center items-center gap-4 text-sm font-bold uppercase tracking-widest overflow-x-auto pb-4">
              <span className={step >= 1 ? "text-emerald-600" : "text-zinc-400"}>1. Időpont</span>
              <div className="w-8 h-px bg-zinc-300"></div>
              <span className={step >= 2 ? "text-emerald-600" : "text-zinc-400"}>2. Szobák</span>
              <div className="w-8 h-px bg-zinc-300"></div>
              <span className={step >= 3 ? "text-emerald-600" : "text-zinc-400"}>3. Adatok</span>
            </div>
          )}
        </div>

        {/* HIBAÜZENET */}
        {error && (
          <motion.initial initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 p-4 bg-red-50 border border-red-200 text-red-600 flex items-center gap-3 max-w-4xl mx-auto">
            <AlertCircle size={20} className="shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </motion.initial>
        )}

        <div className="bg-white border border-zinc-200 p-8 md:p-12 shadow-sm relative overflow-hidden max-w-4xl mx-auto rounded-xl">
          <AnimatePresence mode="wait">
            
            {/* --- 1. LÉPÉS: DÁTUMVÁLASZTÓ ÉS VENDÉGEK --- */}
            {step === 1 && (
              <motion.div key="step1" {...pageTransition} className="space-y-10">
                
                <div className="flex justify-end mb-2">
                  <button 
                    onClick={jumpToToday} 
                    className="text-xs font-bold uppercase tracking-widest text-emerald-600 hover:text-emerald-800 bg-emerald-50 px-3 py-2 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <CalendarClock size={16}/> Ugrás a mai napra
                  </button>
                </div>

                <div className="border border-zinc-200 p-4 bg-white rounded-xl shadow-inner flex justify-center overflow-x-auto">
                  <DateRange
                    key={calendarKey}
                    ranges={dateRange}
                    onChange={item => setDateRange([item.selection])}
                    minDate={new Date()}
                    maxDate={new Date(new Date().setDate(new Date().getDate() + 500))} // Max 500 nap előre
                    shownDate={shownDate}
                    onShownDateChange={setShownDate}
                    disabledDates={closedDates}
                    months={2}
                    direction="horizontal"
                    locale={hu}
                    rangeColors={['#059669']} 
                    showDateDisplay={false}
                    dayContentRenderer={(date) => {
                      const isHoliday = checkHoliday(date);
                      return (
                        <div className="relative flex items-center justify-center w-full h-full">
                          <span className={isHoliday ? 'holiday-text' : ''}>
                            {format(date, 'd')}
                          </span>
                        </div>
                      );
                    }}
                  />
                </div>

                <div className="border-t border-zinc-100 pt-8">
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2"><Users size={18} className="text-emerald-600"/> Vendégek száma</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {Object.keys(guests).map(category => (
                      <div key={category} className="flex items-center justify-between p-4 border border-zinc-100 bg-zinc-50 rounded-lg">
                        <span className="font-bold text-zinc-700 capitalize">{category}</span>
                        <div className="flex items-center gap-3">
                          <button onClick={() => setGuests(prev => ({...prev, [category]: Math.max(0, Number(prev[category]) - 1)}))} className="w-8 h-8 border border-zinc-300 rounded bg-white hover:border-emerald-500 font-mono">-</button>
                          <span className="w-4 text-center font-mono font-bold">{guests[category]}</span>
                          <button onClick={() => setGuests(prev => ({...prev, [category]: Number(prev[category]) + 1}))} className="w-8 h-8 border border-zinc-300 rounded bg-white hover:border-emerald-500 font-mono">+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-zinc-100">
                  <button onClick={searchRooms} disabled={loading} className="bg-zinc-950 text-white px-8 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-emerald-600 transition-colors flex items-center gap-3 disabled:opacity-50">
                    {loading ? 'Keresés...' : 'Szabad szobák keresése'} <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* --- 2. LÉPÉS: SZOBAVÁLASZTÁS --- */}
            {step === 2 && (
              <motion.div key="step2" {...pageTransition} className="space-y-8">
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-emerald-50 rounded-lg p-4 border border-emerald-100">
                  <div className="text-sm text-emerald-900 font-medium">
                    Foglalás ideje: <span className="font-mono font-bold bg-white px-2 py-1 mx-1 rounded border border-emerald-200">{format(dateRange[0].startDate, 'yyyy. MM. dd.')} - {format(dateRange[0].endDate, 'yyyy. MM. dd.')}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-zinc-50 p-4 border border-zinc-200 rounded-lg">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 block">Kiválasztott kapacitás</span>
                    <span className={`text-xl font-bold font-mono ${currentSelectedCapacity >= requiredCapacity ? 'text-emerald-600' : 'text-red-600'}`}>
                      {currentSelectedCapacity} / {requiredCapacity} fő
                    </span>
                  </div>
                  {currentSelectedCapacity < requiredCapacity && (
                    <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded">Válasszon még szobát!</span>
                  )}
                </div>

                {availableRooms.length === 0 ? (
                  <div className="text-center py-12 text-zinc-500 border border-zinc-200 border-dashed rounded-lg">
                    Sajnos a kiválasztott időpontban nincs szabad szoba.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {availableRooms.map(room => (
                      <div 
                        key={room.id} 
                        onClick={() => toggleRoom(room.id)}
                        className={`cursor-pointer p-6 border-2 rounded-xl transition-all ${selectedRooms.includes(room.id) ? 'border-emerald-600 bg-emerald-50' : 'border-zinc-200 hover:border-emerald-300'}`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold uppercase tracking-tight">{room.name}</h4>
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedRooms.includes(room.id) ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-zinc-300'}`}>
                            {selectedRooms.includes(room.id) && <CheckCircle2 size={14} />}
                          </div>
                        </div>
                        <p className="text-xs font-mono text-zinc-500 flex items-center gap-2"><BedDouble size={14}/> Max kapacitás: {room.max_capacity} fő</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex justify-between pt-8 border-t border-zinc-100 items-center">
                  <button onClick={() => setStep(1)} className="text-zinc-500 hover:text-zinc-950 font-bold uppercase tracking-widest text-sm flex items-center gap-2 transition-colors">
                    <ArrowLeft size={16} /> Vissza
                  </button>
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">Kalkulált ár</p>
                      <p className="text-2xl font-bold font-mono text-emerald-600">{calculatedPrice.toLocaleString('hu-HU')} Ft</p>
                    </div>
                    <button 
                      onClick={validateAndProceedToContact}
                      className="bg-zinc-950 text-white px-8 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-emerald-600 transition-colors flex items-center gap-3"
                    >
                      Tovább <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* --- 3. LÉPÉS: ADATOK --- */}
            {step === 3 && (
              <motion.div key="step3" {...pageTransition} className="space-y-8">
                
                <div className="bg-zinc-950 text-white p-6 rounded-xl grid grid-cols-2 md:grid-cols-4 gap-4 text-sm shadow-lg">
                  <div><span className="block text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Érkezés</span>{format(dateRange[0].startDate, 'yyyy. MM. dd.')}</div>
                  <div><span className="block text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Távozás</span>{format(dateRange[0].endDate, 'yyyy. MM. dd.')}</div>
                  <div><span className="block text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Szobák</span>{selectedRooms.length} db</div>
                  <div><span className="block text-emerald-500 text-xs font-bold uppercase tracking-widest mb-1">Végösszeg</span><span className="font-mono font-bold text-lg">{calculatedPrice.toLocaleString('hu-HU')} Ft</span></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Teljes név *</label>
                    <input type="text" value={contact.name} onChange={(e) => setContact({...contact, name: e.target.value})} className="w-full p-4 rounded-lg border border-zinc-200 focus:border-emerald-500 outline-none" placeholder="Pl. Kovács János" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Telefonszám *</label>
                    <input type="tel" value={contact.phone} onChange={(e) => setContact({...contact, phone: e.target.value})} className="w-full p-4 rounded-lg border border-zinc-200 focus:border-emerald-500 outline-none font-mono" placeholder="+36 30 123 4567" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">E-mail cím *</label>
                    <input type="email" value={contact.email} onChange={(e) => setContact({...contact, email: e.target.value})} className="w-full p-4 rounded-lg border border-zinc-200 focus:border-emerald-500 outline-none font-mono" placeholder="kovacs.janos@email.com" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Megjegyzés / Különleges kérés</label>
                    <textarea value={contact.note} onChange={(e) => setContact({...contact, note: e.target.value})} rows={3} className="w-full p-4 rounded-lg border border-zinc-200 focus:border-emerald-500 outline-none resize-none" />
                  </div>
                </div>

                <div className="flex justify-between pt-8 border-t border-zinc-100">
                  <button onClick={() => setStep(2)} className="text-zinc-500 hover:text-zinc-950 font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                    <ArrowLeft size={16} /> Vissza
                  </button>
                  <button onClick={submitBooking} disabled={loading} className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-emerald-700 transition-colors flex items-center gap-3">
                    {loading ? 'Feldolgozás...' : 'Foglalás véglegesítése'}
                  </button>
                </div>
              </motion.div>
            )}

            {/* --- 4. LÉPÉS: SIKER --- */}
            {step === 4 && success && (
              <motion.div key="step4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-bold uppercase tracking-tighter mb-4">Sikeres foglalás!</h2>
                <p className="text-zinc-600 font-light mb-8 max-w-md mx-auto">Rögzítettük a foglalását. Hamarosan felvesszük Önnel a kapcsolatot a megadott elérhetőségeken a részletekkel kapcsolatban.</p>
                <button onClick={() => window.location.reload()} className="text-sm font-bold uppercase tracking-widest text-emerald-600 hover:text-zinc-950 border-b-2 border-emerald-600 pb-1 transition-colors">
                  Új foglalás indítása
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}