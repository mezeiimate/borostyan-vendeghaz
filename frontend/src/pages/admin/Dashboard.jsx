import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, CalendarDays, X, CheckCircle, XCircle, Settings as SettingsIcon } from 'lucide-react';

export default function Dashboard() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // ÚJ: Állapot a szűrőhöz
  const [filter, setFilter] = useState('all');
  
  // Modal state-ek
  const [selectedRes, setSelectedRes] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  
  const navigate = useNavigate();

  const fetchReservations = () => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    fetch('http://localhost:5002/api/admin/reservations', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => {
        if (res.status === 401 || res.status === 403) throw new Error('AuthError');
        if (!res.ok) throw new Error('Hiba az adatok lekérésekor.');
        return res.json();
      })
      .then(data => {
        setReservations(data);
        setLoading(false);
      })
      .catch(err => {
        if (err.message === 'AuthError') {
          localStorage.removeItem('adminToken');
          navigate('/admin/login');
        } else {
          setError(err.message);
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    fetchReservations();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const changeStatus = async (id, newStatus) => {
    setActionLoading(true);
    const token = localStorage.getItem('adminToken');
    
    try {
      const res = await fetch(`http://localhost:5002/api/admin/reservations/${id}/status`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (!res.ok) throw new Error('Hiba a státusz módosításakor.');
      
      fetchReservations();
      setSelectedRes(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (isoString) => new Date(isoString).toLocaleDateString('hu-HU', { year: 'numeric', month: '2-digit', day: '2-digit' });

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending': return <span className="px-2 py-1 bg-amber-100 text-amber-800">Függőben</span>;
      case 'confirmed': return <span className="px-2 py-1 bg-emerald-100 text-emerald-800">Visszaigazolva</span>;
      case 'rejected': return <span className="px-2 py-1 bg-red-100 text-red-800">Elutasítva</span>;
      case 'cancelled': return <span className="px-2 py-1 bg-zinc-200 text-zinc-800">Lemondva</span>;
      default: return <span>{status}</span>;
    }
  };

  const parseBreakdown = (jsonString) => {
    try { return JSON.parse(jsonString); } catch (e) { return []; }
  };

  // ÚJ: A szűrt lista generálása a táblázathoz
  const filteredReservations = reservations.filter(res => {
    if (filter === 'all') return true;
    return res.status === filter;
  });

  if (loading) return <div className="min-h-screen flex items-center justify-center font-mono text-sm uppercase text-zinc-500">Adatok betöltése...</div>;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 font-sans relative">
      
      <header className="bg-zinc-950 text-white p-6 flex justify-between items-center border-b-4 border-emerald-600">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-600 flex items-center justify-center">
            <CalendarDays size={16} />
          </div>
          <h1 className="font-bold uppercase tracking-widest text-sm">Borostyán Vezérlőpult</h1>
        </div>
        
        <div className="flex gap-6">
          <button 
            onClick={() => navigate('/admin/settings')} 
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors"
          >
            <SettingsIcon size={16} /> Beállítások
          </button>
          <button 
            onClick={handleLogout} 
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-red-400 transition-colors"
          >
            <LogOut size={16} /> Kijelentkezés
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tighter uppercase mb-2">Beérkezett Foglalások</h2>
          <div className="h-px w-16 bg-emerald-600"></div>
        </div>

        {/* ÚJ: Szűrő gombok sora */}
        <div className="flex gap-2 mb-6 border-b border-zinc-200 pb-4 overflow-x-auto">
          {[
            { id: 'all', label: 'Összes' },
            { id: 'pending', label: 'Függőben' },
            { id: 'confirmed', label: 'Visszaigazolt' },
            { id: 'cancelled', label: 'Lemondva' },
            { id: 'rejected', label: 'Elutasítva' }
          ].map(f => (
            <button 
              key={f.id} 
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${filter === f.id ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-500 hover:bg-zinc-100 border border-zinc-200'}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {error ? (
          <div className="p-6 bg-red-50 border border-red-200 text-red-600 font-medium text-sm">{error}</div>
        ) : (
          <div className="bg-white border border-zinc-200 overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-zinc-100 border-b border-zinc-200 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  <th className="p-4">Azonosító</th>
                  <th className="p-4">Vendég neve</th>
                  <th className="p-4">Érkezés - Távozás</th>
                  <th className="p-4">Összeg</th>
                  <th className="p-4">Státusz</th>
                  <th className="p-4">Művelet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-sm">
                {/* ÚJ: A filteredReservations tömböt térképezzük fel */}
                {filteredReservations.length === 0 ? (
                  <tr><td colSpan="6" className="p-8 text-center text-zinc-400 font-mono">Nincs a szűrésnek megfelelő foglalás.</td></tr>
                ) : (
                  filteredReservations.map(res => (
                    <tr key={res.id} className="hover:bg-zinc-50 transition-colors">
                      <td className="p-4 font-mono font-bold text-zinc-400">#{res.id}</td>
                      <td className="p-4 font-bold text-zinc-900">{res.guest_name}</td>
                      <td className="p-4 font-mono text-zinc-600">{formatDate(res.start_date)} - {formatDate(res.end_date)}</td>
                      <td className="p-4 font-mono font-bold text-emerald-600">{parseInt(res.total_price).toLocaleString('hu-HU')} Ft</td>
                      <td className="p-4 text-xs font-bold uppercase tracking-widest">{getStatusBadge(res.status)}</td>
                      <td className="p-4">
                        <button 
                          onClick={() => setSelectedRes(res)}
                          className="text-xs font-bold uppercase tracking-widest border border-zinc-300 px-3 py-1 hover:bg-zinc-950 hover:text-white transition-colors"
                        >
                          Részletek
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* RÉSZLETEK MODAL PANEL */}
      {selectedRes && (
        <div className="fixed inset-0 bg-zinc-950/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh]">
            
            <div className="flex justify-between items-center p-6 border-b border-zinc-200 bg-zinc-50">
              <div>
                <h3 className="text-xl font-bold uppercase tracking-tighter text-zinc-900">Foglalás #{selectedRes.id}</h3>
                <div className="mt-2 text-xs font-bold uppercase tracking-widest">{getStatusBadge(selectedRes.status)}</div>
              </div>
              <button onClick={() => setSelectedRes(null)} className="text-zinc-400 hover:text-zinc-900 transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-8 flex-1">
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">Vendég Adatai</span>
                  <p className="font-bold text-zinc-900">{selectedRes.guest_name}</p>
                  <p className="font-mono text-sm text-zinc-600">{selectedRes.guest_email}</p>
                  <p className="font-mono text-sm text-zinc-600">{selectedRes.guest_phone}</p>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">Időtartam</span>
                  <p className="font-bold text-zinc-900">
                    {formatDate(selectedRes.start_date)} - {formatDate(selectedRes.end_date)}
                  </p>
                  <p className="font-mono text-sm text-emerald-600 font-bold mt-2">
                    Végösszeg: {parseInt(selectedRes.total_price).toLocaleString('hu-HU')} Ft
                  </p>
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-6">
                <span className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Lefoglalt Szobák</span>
                <div className="flex flex-wrap gap-2">
                  {selectedRes.room_names && selectedRes.room_names.map((room, idx) => (
                    <span key={idx} className="bg-zinc-100 border border-zinc-300 px-3 py-1 text-sm font-bold uppercase tracking-wider">{room}</span>
                  ))}
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-6">
                <span className="block text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Vendégek Összetétele</span>
                <ul className="space-y-2">
                  {parseBreakdown(selectedRes.guest_breakdown).map((group, idx) => (
                    <li key={idx} className="flex justify-between items-center bg-zinc-50 p-3 border border-zinc-100">
                      <span className="font-bold uppercase tracking-tight text-sm">{group.policy_name}</span>
                      <span className="font-mono font-bold text-emerald-600">{group.count} fő</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* INTERAKTÍV MODAL GOMBOK */}
            {selectedRes.status === 'pending' && (
              <div className="p-6 border-t border-zinc-200 bg-zinc-50 flex gap-4">
                <button 
                  onClick={() => changeStatus(selectedRes.id, 'confirmed')}
                  disabled={actionLoading}
                  className="flex-1 bg-emerald-600 text-white p-4 font-bold uppercase tracking-widest hover:bg-emerald-700 transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  <CheckCircle size={18} /> Visszaigazolás
                </button>
                <button 
                  onClick={() => changeStatus(selectedRes.id, 'rejected')}
                  disabled={actionLoading}
                  className="flex-1 bg-white border-2 border-red-600 text-red-600 p-4 font-bold uppercase tracking-widest hover:bg-red-50 transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  <XCircle size={18} /> Elutasítás
                </button>
              </div>
            )}

            {selectedRes.status === 'confirmed' && (
              <div className="p-6 border-t border-zinc-200 bg-zinc-50">
                <button 
                  onClick={() => changeStatus(selectedRes.id, 'cancelled')}
                  disabled={actionLoading}
                  className="w-full bg-white border-2 border-zinc-800 text-zinc-800 p-4 font-bold uppercase tracking-widest hover:bg-zinc-100 transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  <XCircle size={18} /> Foglalás Lemondása
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}