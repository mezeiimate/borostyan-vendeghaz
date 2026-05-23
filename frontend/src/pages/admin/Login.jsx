import { useState } from 'react';
import { Lock, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Ezzel irányítjuk át a usert sikeres belépés után
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5002/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Sikertelen bejelentkezés!');
      
      // Sikeres belépés: Token elmentése a böngészőbe
      localStorage.setItem('adminToken', data.token);
      
      // Átirányítás a Vezérlőpultra
      navigate('/admin/dashboard');

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center font-sans px-6">
      <div className="w-full max-w-md bg-white border border-zinc-200 p-8 shadow-sm">
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-zinc-950 flex items-center justify-center mb-4">
            <Lock size={20} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold uppercase tracking-tighter text-zinc-950">Rendszergazda</h1>
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mt-2">Zárt Végpont</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 flex items-start gap-3">
            <AlertTriangle size={20} className="shrink-0 mt-0.5" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">E-mail cím</label>
            <input 
              type="email" 
              value={credentials.email}
              onChange={e => setCredentials({...credentials, email: e.target.value})}
              className="w-full border border-zinc-300 p-4 bg-white focus:border-emerald-600 focus:outline-none transition-colors" 
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Jelszó</label>
            <input 
              type="password" 
              value={credentials.password}
              onChange={e => setCredentials({...credentials, password: e.target.value})}
              className="w-full border border-zinc-300 p-4 bg-white focus:border-emerald-600 focus:outline-none transition-colors font-mono" 
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-zinc-950 text-white p-4 font-bold uppercase tracking-widest hover:bg-emerald-600 transition-colors"
          >
            {loading ? 'Hitelesítés...' : 'Bejelentkezés'}
          </button>
        </form>
        
      </div>
    </div>
  );
}