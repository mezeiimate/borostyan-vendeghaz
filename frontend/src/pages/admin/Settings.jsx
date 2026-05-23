import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Lock, ArrowLeft, Settings as SettingsIcon, Save, Check } from 'lucide-react';

export default function Settings() {
  const [config, setConfig] = useState({ settings: [], agePolicies: [], closedDates: [] });
  const [loading, setLoading] = useState(true);
  const [newClosed, setNewClosed] = useState({ start_date: '', end_date: '', reason: '' });
  
  // Átmeneti állapotok a Mentés gombhoz
  const [localPolicies, setLocalPolicies] = useState({});
  const [localBuffer, setLocalBuffer] = useState('');
  
  const [toast, setToast] = useState('');
  const navigate = useNavigate();

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchConfig = () => {
    const token = localStorage.getItem('adminToken');
    fetch('http://localhost:5002/api/admin/config', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => { 
        setConfig(data); 
        
        // Inicializáljuk a helyi állapotokat
        const policiesMap = {};
        data.agePolicies.forEach(p => policiesMap[p.id] = p.discount_percent);
        setLocalPolicies(policiesMap);
        
        const buffer = data.settings.find(s => s.setting_key === 'buffer_days_count')?.setting_value || '0';
        setLocalBuffer(buffer);
        
        setLoading(false); 
      });
  };

  useEffect(() => { fetchConfig(); }, []);

  const savePolicy = async (id) => {
    const token = localStorage.getItem('adminToken');
    await fetch(`http://localhost:5002/api/admin/age-policies/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ discount_percent: localPolicies[id] })
    });
    fetchConfig();
    showToast('Árpolitika sikeresen mentve!');
  };

  const saveBuffer = async () => {
    const token = localStorage.getItem('adminToken');
    await fetch(`http://localhost:5002/api/admin/settings/update`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ key: 'buffer_days_count', value: localBuffer })
    });
    fetchConfig();
    showToast('Buffer napok száma frissítve!');
  };

  const addClosedDate = async () => {
    const token = localStorage.getItem('adminToken');
    await fetch('http://localhost:5002/api/admin/closed-dates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(newClosed)
    });
    setNewClosed({ start_date: '', end_date: '', reason: '' });
    fetchConfig();
    showToast('Időszak sikeresen lezárva!');
  };

  const deleteClosed = async (id) => {
    const token = localStorage.getItem('adminToken');
    await fetch(`http://localhost:5002/api/admin/closed-dates/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    fetchConfig();
    showToast('Lezárás feloldva!');
  };

  if (loading) return <div className="p-12 font-mono text-xs uppercase">Betöltés...</div>;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 font-sans relative">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-emerald-600 text-white px-6 py-4 shadow-2xl flex items-center gap-3 z-50 animate-bounce">
          <Check size={20} /> <span className="font-bold uppercase tracking-widest text-xs">{toast}</span>
        </div>
      )}

      <header className="bg-zinc-950 text-white p-6 flex justify-between items-center border-b-4 border-emerald-600">
        <button onClick={() => navigate('/admin/dashboard')} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors">
          <ArrowLeft size={16} /> Vissza a Dashboardra
        </button>
        <h1 className="font-bold uppercase tracking-widest text-sm">Rendszerbeállítások</h1>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tighter mb-6 flex items-center gap-2">
              <SettingsIcon size={20} className="text-emerald-600" /> Korosztályos kedvezmények
            </h2>
            <div className="space-y-4">
              {config.agePolicies.map(p => (
                <div key={p.id} className="bg-white border border-zinc-200 p-4 flex items-center justify-between">
                  <div>
                    <p className="font-bold uppercase text-sm">{p.policy_name}</p>
                    <p className="text-xs text-zinc-400 font-mono">{p.min_age}-{p.max_age} év</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="number" 
                      value={localPolicies[p.id] !== undefined ? localPolicies[p.id] : ''} 
                      onChange={(e) => setLocalPolicies({...localPolicies, [p.id]: e.target.value})}
                      className="w-16 border border-zinc-300 p-2 text-right font-mono text-sm focus:border-emerald-600 outline-none"
                    />
                    <span className="text-xs font-bold text-zinc-400">%</span>
                    <button onClick={() => savePolicy(p.id)} className="bg-zinc-950 text-white px-3 py-2 hover:bg-emerald-600 transition-colors">
                      <Save size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-zinc-900 text-white p-8 border-l-4 border-emerald-600">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Buffer napok (Takarítási szünet)</h3>
            <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
              Ennyi napot hagy ki a rendszer automatikusan minden foglalás után, mielőtt a szoba újra foglalhatóvá válna.
            </p>
            <div className="flex items-center gap-4">
              <input 
                type="number" 
                value={localBuffer} 
                onChange={(e) => setLocalBuffer(e.target.value)}
                className="w-20 bg-zinc-800 border border-zinc-700 p-3 text-center font-mono font-bold text-emerald-400 outline-none"
              />
              <span className="text-xs font-bold uppercase tracking-widest">Nap szünet</span>
              <button onClick={saveBuffer} className="bg-emerald-600 text-white px-6 py-3 ml-auto hover:bg-emerald-500 transition-colors font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                <Save size={14} /> Mentés
              </button>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-white border border-zinc-200 p-8">
            <h2 className="text-2xl font-bold uppercase tracking-tighter mb-6 flex items-center gap-2">
              <Lock size={20} className="text-red-600" /> Dátumok lezárása
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="date" value={newClosed.start_date} onChange={e => setNewClosed({...newClosed, start_date: e.target.value})} className="border border-zinc-300 p-3 text-sm focus:border-red-600 outline-none" />
                <input type="date" value={newClosed.end_date} onChange={e => setNewClosed({...newClosed, end_date: e.target.value})} className="border border-zinc-300 p-3 text-sm focus:border-red-600 outline-none" />
              </div>
              <input type="text" placeholder="Indok (pl. Karbantartás)" value={newClosed.reason} onChange={e => setNewClosed({...newClosed, reason: e.target.value})} className="w-full border border-zinc-300 p-3 text-sm focus:border-red-600 outline-none" />
              <button onClick={addClosedDate} className="w-full bg-zinc-950 text-white p-4 font-bold uppercase tracking-widest hover:bg-red-600 transition-colors flex items-center justify-center gap-2">
                <Lock size={16} /> Időszak lezárása
              </button>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Aktív lezárások</h3>
            <div className="space-y-2">
              {config.closedDates.map(cd => (
                <div key={cd.id} className="bg-white border border-zinc-200 p-4 flex justify-between items-center group">
                  <div>
                    <p className="text-sm font-bold font-mono text-zinc-800">
                      {new Date(cd.start_date).toLocaleDateString('hu-HU')} - {new Date(cd.end_date).toLocaleDateString('hu-HU')}
                    </p>
                    <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">{cd.reason}</p>
                  </div>
                  <button onClick={() => deleteClosed(cd.id)} className="text-zinc-300 hover:text-red-600 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

      </main>
    </div>
  );
}