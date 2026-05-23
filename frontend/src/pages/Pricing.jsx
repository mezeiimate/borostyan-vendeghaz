import { useState, useEffect } from 'react';

export default function Pricing() {
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5002/api/public/config')
      .then(res => {
        if (!res.ok) throw new Error('Nem sikerült lekérni a szabályzatokat a szerverről.');
        return res.json();
      })
      .then(data => {
        setPolicies(data.agePolicies);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center font-sans text-zinc-500 uppercase tracking-widest text-xs">
        Árszabályok betöltése...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center font-sans text-red-600 border border-red-200 m-12 p-8 bg-red-50">
        <span className="font-bold uppercase tracking-wider text-sm mb-2">Hálózati hiba</span>
        <p className="text-sm font-light">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-zinc-50 py-24 text-zinc-950 font-sans">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        
        {/* Oldal címe */}
        <div className="mb-20">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-4">Házirend & Árak</h1>
          <div className="h-px w-16 bg-emerald-600"></div>
        </div>

        {/* TÁBLÁZAT SZZEKCIÓ */}
        <section className="mb-24">
          <h2 className="text-xl font-bold uppercase tracking-wider text-zinc-950 mb-6">Dinamikus Korosztályos Szabályzat</h2>
          <p className="text-zinc-500 font-light text-sm mb-8 leading-relaxed max-w-2xl">
            A szállás végösszege az alábbi, az adminisztrációs felületen bármikor módosítható hivatalos korosztályi lebontások és kedvezmények alapján kalkulálódik.
          </p>

          <div className="border border-zinc-200 bg-white overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 text-xs font-bold uppercase tracking-wider text-zinc-400">
                  <th className="p-5 font-bold">Kategória megnevezése</th>
                  <th className="p-5 font-bold font-mono">Korhatár (tól - ig)</th>
                  <th className="p-5 font-bold">Kedvezmény mértéke</th>
                  <th className="p-5 font-bold">IFA (Idegenforgalmi Adó)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-sm">
                {policies.map(policy => (
                  <tr key={policy.id} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="p-5 font-bold text-zinc-900 uppercase tracking-tight">{policy.policy_name}</td>
                    <td className="p-5 font-mono text-zinc-600">{policy.min_age} - {policy.max_age} év</td>
                    <td className="p-5 font-bold font-mono text-emerald-600">-{policy.discount_percent}%</td>
                    <td className="p-5">
                      {policy.pays_ifa ? (
                        <span className="text-xs font-bold uppercase tracking-wider bg-zinc-900 text-white px-2 py-1">Kötelező (18+ év)</span>
                      ) : (
                        <span className="text-xs font-light text-zinc-400 uppercase tracking-wider">Adómentes</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* HÁZIREND SZZEKCIÓ */}
        <section className="border-t border-zinc-200 pt-16">
          <h2 className="text-xl font-bold uppercase tracking-wider text-zinc-950 mb-8">Általános Szabályzat & Feltételek</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm font-light text-zinc-600 leading-loose">
            <div>
              <h3 className="font-bold text-zinc-900 uppercase tracking-wide mb-3">Érkezés és elutazás</h3>
              <p className="mb-6">A szobákat az érkezési napon 14:00 órától lehet elfoglalni. Az elutazási napon a szobák elhagyásának legkésőbbi időpontja délelőtt 10:00 óra. Ettől eltérő igényeket kérjük előre jelezzék.</p>
              
              <h3 className="font-bold text-zinc-900 uppercase tracking-wide mb-3">Dohányzás és tűzvédelem</h3>
              <p>A vendégház épületén belül a dohányzás és az elektromos cigaretta használata szigorúan tilos. Dohányozni kizárólag a kertben, a kijelölt hamutartóknál megengedett.</p>
            </div>
            <div>
              <h3 className="font-bold text-zinc-900 uppercase tracking-wide mb-3">Pihenési idő és csendrendelet</h3>
              <p className="mb-6">A környék nyalmának biztosítása érdekében 22:00 és 08:00 óra között hangoskodással járó tevékenység nem végezhető. Kérjük, tiszteljék a többi vendég és a szomszédok pihenését.</p>
              
              <h3 className="font-bold text-zinc-900 uppercase tracking-wide mb-3">Felelősségvállalás</h3>
              <p>A vendégház berendezési tárgyaiban okozott rongálásokért a vendég anyagi felelősséggel tartozik, a kárt az üzemeltető felé a helyszínen meg kell téríteni.</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}