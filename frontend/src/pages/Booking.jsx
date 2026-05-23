import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, AlertTriangle, Users, Bed, Check } from 'lucide-react';

export default function Booking() {
  // Alap állapotok
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [dates, setDates] = useState({ start: null, end: null });
  const [rooms, setRooms] = useState([]);
  const [agePolicies, setAgePolicies] = useState([]);
  const [closedDates, setClosedDates] = useState([]);
  const [guests, setGuests] = useState({});
  const [guestDetails, setGuestDetails] = useState({ name: '', email: '', phone: '' });
  
  // Rendszer állapotok
  const [step, setStep] = useState(1);
  const [availability, setAvailability] = useState(null);
  const [availableRooms, setAvailableRooms] = useState([]);
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [discountCode, setDiscountCode] = useState('');
  const [successData, setSuccessData] = useState(null);

  // Adatok betöltése
  useEffect(() => {
    fetch('http://localhost:5002/api/public/config')
      .then(res => res.json())
      .then(data => {
        setRooms(data.rooms);
        setAgePolicies(data.agePolicies);
        setClosedDates(data.closedDates || []);
        
        // Vendégek állapotának inicializálása
        const initialGuests = {};
        data.agePolicies.forEach(p => initialGuests[p.id] = 0);
        setGuests(initialGuests);
        
        setLoading(false);
      })
      .catch(err => {
        setError('Nem sikerült betölteni a konfigurációt.');
        setLoading(false);
      });
  }, []);

  const changeMonth = (offset) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1));
  };

  const handleDateClick = (clickedDate) => {
    if (!dates.start || (dates.start && dates.end)) {
      setDates({ start: clickedDate, end: null });
      setAvailability(null);
    } else if (clickedDate > dates.start) {
      setDates({ ...dates, end: clickedDate });
    } else {
      setDates({ start: clickedDate, end: null });
      setAvailability(null);
    }
  };

  const updateGuestCount = (policyId, change) => {
    setGuests(prev => {
      const current = prev[policyId];
      const newVal = current + change;
      if (newVal < 0) return prev;
      return { ...prev, [policyId]: newVal };
    });
    setAvailability(null);
  };

  const getTotalGuests = () => Object.values(guests).reduce((a, b) => a + b, 0);

  // FOGLALHATÓSÁG ÉS SZABAD SZOBÁK LEKÉRÉSE (A visszaállított komplex logika)
  const checkAvailability = async () => {
    if (!dates.start || !dates.end) {
      alert("Kérlek válassz érkezési és távozási dátumot!");
      return;
    }
    const totalGuests = getTotalGuests();
    if (totalGuests === 0) {
      alert("Kérlek add meg a vendégek számát!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5002/api/public/check-availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startDate: dates.start.toISOString().split('T')[0],
          endDate: dates.end.toISOString().split('T')[0],
          roomCountNeeded: Math.ceil(totalGuests / 2)
        })
      });
      const data = await res.json();
      
      if (!data.available) {
        setAvailability({ available: false, message: data.message });
      } else {
        // Szűkítjük a szobákat az átfedések alapján
        const overlappingIds = data.overlappingRooms ? data.overlappingRooms.map(r => r.room_id) : [];
        const freeRooms = rooms.filter(r => !overlappingIds.includes(r.id));
        
        setAvailableRooms(freeRooms);
        setSelectedRooms([]);
        setAvailability({ available: true });
        setStep(2); // Átlépés a szobaválasztóhoz
      }
    } catch (err) {
      alert('Hiba a foglaltság ellenőrzésekor.');
    } finally {
      setLoading(false);
    }
  };

  // ÁRKALKULÁCIÓ ÉS KAPACITÁS
  const calculateSelectedCapacity = () => {
    return availableRooms
      .filter(r => selectedRooms.includes(r.id))
      .reduce((sum, room) => sum + (parseInt(room.max_capacity) || 2), 0);
  };

  const calculateTotalPrice = () => {
    const nights = Math.ceil((dates.end - dates.start) / (1000 * 60 * 60 * 24));
    let basePrice = 0;
    
    // Alapár kiszámítása a korosztályos kedvezményekkel (példa logika)
    Object.keys(guests).forEach(policyId => {
      const count = guests[policyId];
      const policy = agePolicies.find(p => p.id === parseInt(policyId));
      if (policy) {
        const baseRate = 15000; // Feltételezett alapár/fő
        const pricePerNight = baseRate * (1 - (policy.discount_percent / 100));
        basePrice += count * pricePerNight * nights;
      }
    });

    // Ha több szobát is foglalnak felár (opcionális extra logika helye)
    return basePrice;
  };

  // VÉGLEGESÍTÉS
  const submitBooking = async (e) => {
    e.preventDefault();
    setLoading(true);

    const breakdown = agePolicies.map(p => ({
      policy_id: p.id,
      policy_name: p.policy_name,
      count: guests[p.id]
    })).filter(b => b.count > 0);

    const bookingData = {
      guest_name: guestDetails.name,
      guest_email: guestDetails.email,
      guest_phone: guestDetails.phone,
      startDate: dates.start.toISOString().split('T')[0],
      endDate: dates.end.toISOString().split('T')[0],
      total_price: calculateTotalPrice(),
      room_ids: selectedRooms,
      guest_breakdown: JSON.stringify(breakdown),
      discount_code: discountCode || null
    };

    try {
      const res = await fetch('http://localhost:5002/api/public/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      setSuccessData(data);
      setStep(4);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // NAPTÁR GENERÁLÁS (Atombiztos lezárás-logikával)
  const generateCalendarCellsForMonth = (targetMonth) => {
    const year = targetMonth.getFullYear();
    const month = targetMonth.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const cells = [];
    const blanks = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    for (let i = 0; i < blanks; i++) {
      cells.push(<div key={`blank-${month}-${i}`} className="p-4 border border-zinc-100 bg-zinc-50/50"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(year, month, day);
      cellDate.setHours(0,0,0,0); 
      
      let cellClass = "p-4 border border-zinc-200 text-center font-mono text-sm font-medium transition-colors ";
      
      const isToday = new Date().setHours(0,0,0,0) === cellDate.getTime();
      const isPast = cellDate.getTime() < new Date().setHours(0,0,0,0);
      
      // VIZSGÁLAT: Beleesik-e egy lezárt intervallumba?
      const isClosed = closedDates.some(cd => {
        const start = new Date(cd.start_date);
        start.setHours(0,0,0,0);
        const end = new Date(cd.end_date);
        end.setHours(0,0,0,0);
        return cellDate.getTime() >= start.getTime() && cellDate.getTime() <= end.getTime();
      });
      
      const isStart = dates.start && dates.start.getTime() === cellDate.getTime();
      const isEnd = dates.end && dates.end.getTime() === cellDate.getTime();
      const isWithinRange = dates.start && dates.end && cellDate > dates.start && cellDate < dates.end;

      if (isPast || isClosed) {
        cellClass += "text-zinc-300 bg-zinc-100 cursor-not-allowed";
        if (isClosed) cellClass += " line-through decoration-red-400";
      }
      else if (isStart || isEnd) cellClass += "bg-emerald-600 text-white border-emerald-600 font-bold cursor-pointer shadow-md";
      else if (isWithinRange) cellClass += "bg-emerald-50 text-emerald-900 border-emerald-100 cursor-pointer";
      else if (isToday) cellClass += "text-emerald-600 border-emerald-600 bg-white cursor-pointer hover:bg-zinc-100";
      else cellClass += "bg-white text-zinc-900 cursor-pointer hover:bg-zinc-100";

      cells.push(
        <div 
          key={`day-${month}-${day}`} 
          onClick={() => !(isPast || isClosed) && handleDateClick(cellDate)} 
          className={cellClass}
        >
          {day}
        </div>
      );
    }
    return cells;
  };

  if (loading && step === 1) return <div className="min-h-screen flex items-center justify-center text-sm font-mono uppercase">Rendszer betöltése...</div>;

  return (
    <div className="w-full bg-zinc-50 min-h-screen py-16 text-zinc-950 font-sans">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6">Szoba Foglalása</h1>
          <div className="h-px w-24 bg-emerald-600"></div>
        </div>

        {/* LÉPÉS 1: DÁTUM ÉS VENDÉGEK */}
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white border border-zinc-200 p-8 shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <button onClick={() => changeMonth(-1)} className="p-2 border border-zinc-200 hover:bg-zinc-100 transition-colors"><ChevronLeft size={20} /></button>
                  <h2 className="text-xl font-bold uppercase tracking-widest">{currentMonth.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long' })}</h2>
                  <button onClick={() => changeMonth(1)} className="p-2 border border-zinc-200 hover:bg-zinc-100 transition-colors"><ChevronRight size={20} /></button>
                </div>
                
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'].map(d => (
                    <div key={d} className="text-xs font-bold uppercase tracking-widest text-zinc-400 py-2">{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {generateCalendarCellsForMonth(currentMonth)}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-zinc-200 p-8 shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Vendégek</h3>
                <div className="space-y-6">
                  {agePolicies.map(policy => (
                    <div key={policy.id} className="flex justify-between items-center pb-4 border-b border-zinc-100 last:border-0 last:pb-0">
                      <div>
                        <div className="font-bold uppercase tracking-tight text-sm">{policy.policy_name}</div>
                        <div className="text-xs text-zinc-400 font-mono mt-1">{policy.min_age}-{policy.max_age} év</div>
                      </div>
                      <div className="flex items-center gap-4">
                        <button onClick={() => updateGuestCount(policy.id, -1)} className="w-8 h-8 flex items-center justify-center border border-zinc-300 hover:bg-zinc-100 font-mono text-lg">-</button>
                        <span className="w-4 text-center font-bold font-mono">{guests[policy.id]}</span>
                        <button onClick={() => updateGuestCount(policy.id, 1)} className="w-8 h-8 flex items-center justify-center border border-zinc-300 hover:bg-zinc-100 font-mono text-lg">+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={checkAvailability}
                className="w-full bg-zinc-950 text-white p-5 font-bold uppercase tracking-widest hover:bg-emerald-600 transition-colors text-sm flex justify-center items-center gap-2"
              >
                Kalkuláció és Tovább
              </button>
            </div>
          </div>
        )}

        {/* LÉPÉS 2: SZOBAVÁLASZTÓ (A Visszaállított Modul) */}
        {step === 2 && availability && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white border border-zinc-200 p-8 shadow-sm">
                <h2 className="text-2xl font-bold uppercase tracking-tighter mb-6">Elérhető Szobák</h2>
                <p className="text-sm text-zinc-500 mb-8 font-light">Kérjük, válassza ki a foglalni kívánt szobákat. A kiválasztott szobák maximális kapacitásának el kell érnie a vendégek számát ({getTotalGuests()} fő).</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableRooms.map(room => (
                    <label key={room.id} className={`border p-4 cursor-pointer transition-colors ${selectedRooms.includes(room.id) ? 'border-emerald-600 bg-emerald-50' : 'border-zinc-200 hover:border-emerald-400'}`}>
                      <div className="flex items-start gap-4">
                        <input 
                          type="checkbox" 
                          className="mt-1 w-4 h-4 accent-emerald-600"
                          checked={selectedRooms.includes(room.id)}
                          onChange={(e) => {
                            if (e.target.checked) setSelectedRooms([...selectedRooms, room.id]);
                            else setSelectedRooms(selectedRooms.filter(id => id !== room.id));
                          }}
                        />
                        <div>
                          <div className="font-bold uppercase tracking-widest text-sm text-zinc-900">{room.name}</div>
                          <div className="text-xs text-zinc-500 font-mono mt-2 flex items-center gap-2">
                            <Users size={14}/> Max {room.max_capacity} fő
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-zinc-950 text-white p-8">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-zinc-400">Kapacitás Ellenőrzés</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between border-b border-zinc-800 pb-4">
                    <span className="font-light">Érkező vendégek</span>
                    <span className="font-bold font-mono">{getTotalGuests()} fő</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-800 pb-4">
                    <span className="font-light">Kiválasztott kapacitás</span>
                    <span className={`font-bold font-mono ${calculateSelectedCapacity() >= getTotalGuests() ? 'text-emerald-500' : 'text-red-400'}`}>
                      {calculateSelectedCapacity()} férőhely
                    </span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="flex-1 bg-zinc-800 text-white p-4 font-bold uppercase tracking-widest hover:bg-zinc-700 transition-colors text-xs">Vissza</button>
                  <button 
                    onClick={() => setStep(3)} 
                    disabled={calculateSelectedCapacity() < getTotalGuests()}
                    className="flex-2 bg-emerald-600 text-white p-4 font-bold uppercase tracking-widest hover:bg-emerald-500 transition-colors text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Tovább
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LÉPÉS 3: ADATOK MEGADÁSA ÉS ÖSSZEGZÉS */}
        {step === 3 && availability && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            <div className="bg-white border border-zinc-200 p-8 shadow-sm">
              <h3 className="text-xl font-bold uppercase tracking-tighter mb-8 flex items-center gap-3">
                <CheckCircle className="text-emerald-600" /> Vendég Adatai
              </h3>
              
              <form onSubmit={submitBooking} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Teljes Név</label>
                  <input type="text" required value={guestDetails.name} onChange={e => setGuestDetails({...guestDetails, name: e.target.value})} className="w-full border border-zinc-300 p-4 focus:border-emerald-600 focus:outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">E-mail cím</label>
                    <input type="email" required value={guestDetails.email} onChange={e => setGuestDetails({...guestDetails, email: e.target.value})} className="w-full border border-zinc-300 p-4 focus:border-emerald-600 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Telefonszám</label>
                    <input type="tel" required value={guestDetails.phone} onChange={e => setGuestDetails({...guestDetails, phone: e.target.value})} className="w-full border border-zinc-300 p-4 focus:border-emerald-600 focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Kuponkód (Opcionális)</label>
                  <input type="text" value={discountCode} onChange={e => setDiscountCode(e.target.value)} className="w-full border border-zinc-300 p-4 font-mono uppercase focus:border-emerald-600 focus:outline-none" />
                </div>

                <div className="pt-6 mt-6 border-t border-zinc-200 flex gap-4">
                  <button type="button" onClick={() => setStep(2)} className="flex-1 bg-white border border-zinc-300 text-zinc-950 p-4 font-bold uppercase tracking-widest hover:bg-zinc-100 transition-colors text-xs">Vissza</button>
                  <button type="submit" disabled={loading} className="flex-2 bg-emerald-600 text-white p-4 font-bold uppercase tracking-widest hover:bg-zinc-950 transition-colors text-xs disabled:opacity-50">
                    {loading ? 'Feldolgozás...' : 'Foglalás Véglegesítése'}
                  </button>
                </div>
              </form>
            </div>

            {/* ÖSSZEGZÉS OLDALSÁV */}
            <div className="bg-zinc-950 text-white p-8 h-fit">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-zinc-400">Foglalás Összegzése</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between border-b border-zinc-800 pb-4">
                  <span className="font-light">Érkezés</span>
                  <span className="font-bold font-mono">{dates.start?.toLocaleDateString('hu-HU')}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-4">
                  <span className="font-light">Távozás</span>
                  <span className="font-bold font-mono">{dates.end?.toLocaleDateString('hu-HU')}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-4">
                  <span className="font-light">Lefoglalt Szobák</span>
                  <span className="font-bold font-mono">{selectedRooms.length} db</span>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-4">
                  <span className="font-light">Vendégek</span>
                  <span className="font-bold font-mono">{getTotalGuests()} fő</span>
                </div>
              </div>

              <div className="flex justify-between items-end mt-12">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">Végösszeg</span>
                <span className="text-3xl font-bold font-mono tracking-tighter">{parseInt(calculateTotalPrice()).toLocaleString('hu-HU')} Ft</span>
              </div>
            </div>
          </div>
        )}

        {/* LÉPÉS 4: SIKERES FOGLALÁS */}
        {step === 4 && successData && (
          <div className="bg-white border border-zinc-200 p-12 text-center max-w-2xl mx-auto shadow-sm">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle size={40} />
            </div>
            <h2 className="text-3xl font-bold uppercase tracking-tighter mb-4">Sikeres Foglalás!</h2>
            <p className="text-zinc-600 leading-relaxed mb-8">
              Köszönjük, hogy a Borostyán Vendégházat választottátok! A foglalás adatait és a visszaigazolást hamarosan elküldjük a megadott e-mail címre.
            </p>
            <div className="bg-zinc-50 p-6 border border-zinc-200 font-mono text-sm mb-8">
              Foglalási azonosító: <strong className="text-emerald-600 text-lg block mt-2">#{successData.reservation_id}</strong>
            </div>
            <button onClick={() => window.location.href = '/'} className="bg-zinc-950 text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-emerald-600 transition-colors">
              Vissza a Kezdőlapra
            </button>
          </div>
        )}

      </div>
    </div>
  );
}