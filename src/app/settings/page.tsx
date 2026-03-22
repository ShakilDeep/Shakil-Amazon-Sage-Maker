import React from "react";

export default function Settings() {
  const configs = [
    { name: "Global-Neural-Mesh", owner: "System-Admin", lastModified: "12m ago", status: "Active", type: "Infrastructure" },
    { name: "Model-Registry-Meta", owner: "Registry-Lead", lastModified: "1h ago", status: "Active", type: "Governance" },
    { name: "Compute-Quota-Sync", owner: "Ops-Manager", lastModified: "4h 22m ago", status: "Paused", type: "Access" },
    { name: "Identity-Shield-Force", owner: "Security-Officer", lastModified: "1d ago", status: "Active", type: "Security" }
  ];

  return (
    <div className="bg-[#111317] text-[#e1e1ef] font-sans min-h-screen flex flex-col overflow-y-auto w-full p-8 md:p-12 gap-8">
      {/* Header Area */}
      <header className="mb-6">
        <h1 className="text-3xl font-headline font-bold text-[#e1e1ef] tracking-tighter uppercase italic">System Settings</h1>
        <p className="text-[#909094] text-sm mt-2 tracking-tight italic">Global Neural Architecture Control • Node Configurations</p>
      </header>
      
      <section className="bg-[#1a1c20] p-8 rounded-sm border border-[#424753]/20 shadow-2xl relative overflow-hidden">
        <div className="flex justify-between items-start mb-12 px-2">
            <div>
                 <h2 className="text-2xl font-headline font-bold text-[#e1e1ef] mb-2 uppercase tracking-tight italic">Active Neural Configs</h2>
                 <p className="text-[#909094] text-sm italic">Define global policies, hardware quotas, and cross-region synchronization mesh.</p>
            </div>
            <div className="flex gap-3">
                 <button className="px-6 py-2 bg-[#282a2e] border border-[#424753]/40 rounded-sm text-[10px] font-bold text-[#909094] hover:text-[#e1e1ef] transition-all uppercase tracking-widest">Filter</button>
                 <button className="px-6 py-2 bg-[#adc6ff] text-[#111317] rounded-sm text-[10px] font-bold tracking-widest uppercase shadow-lg">+ New Config</button>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            {configs.map((s, i) => (
                <div key={i} className="bg-[#1e2024] p-8 rounded-sm border border-[#424753]/10 hover:border-[#adc6ff]/20 transition-all cursor-pointer relative overflow-hidden shadow-xl group">
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 bg-[#282a2e] rounded-sm flex items-center justify-center text-[#adc6ff] font-bold shadow-lg">
                           <span className="material-symbols-outlined text-2xl">settings_suggest</span>
                        </div>
                        <div className={`px-2 py-1 rounded-sm text-[8px] font-bold uppercase tracking-widest ${s.status === 'Active' ? 'bg-[#adc6ff]/10 text-[#adc6ff] border border-[#adc6ff]/20' : 'bg-[#282a2e] text-[#909094]'}`}>{s.status}</div>
                    </div>
                    
                    <h3 className="text-xl font-headline font-bold text-[#e1e1ef] mb-6 uppercase italic tracking-tighter">{s.name}</h3>
                    <div className="flex justify-between items-end border-t border-[#424753]/10 pt-6">
                        <div className="flex gap-8">
                             <div>
                                 <div className="text-[9px] text-[#909094] font-bold uppercase mb-1">Modified</div>
                                 <div className="text-sm font-headline font-medium text-[#e1e1ef] italic tracking-tighter uppercase">{s.lastModified}</div>
                             </div>
                             <div>
                                 <div className="text-[9px] text-[#909094] font-bold uppercase mb-1">Type</div>
                                 <div className="text-sm font-headline font-bold text-[#e1e1ef] uppercase tracking-widest italic tracking-tighter">{s.type}</div>
                             </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                             <div className="text-[9px] font-mono text-[#909094] uppercase tracking-widest bg-[#282a2e] px-2 py-1 rounded-sm">{s.owner}</div>
                             <button className="text-[10px] font-bold text-[#adc6ff] hover:text-[#e1e1ef] transition-colors uppercase tracking-widest italic">Edit →</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* Settings Insights */}
      <section className="grid lg:grid-cols-3 gap-6">
          <div className="bg-[#1a1c20] p-8 rounded-sm border border-[#424753]/20 opacity-80 hover:opacity-100 transition-opacity text-center flex flex-col justify-center items-center shadow-xl">
              <div className="text-3xl font-headline font-extrabold text-[#e1e1ef] mb-1 italic">12</div>
              <div className="text-[9px] text-[#909094] font-bold uppercase tracking-widest italic">Active Configs</div>
          </div>
          <div className="bg-[#1a1c20] p-8 rounded-sm border border-[#424753]/20 opacity-80 hover:opacity-100 transition-opacity text-center flex flex-col justify-center items-center shadow-xl">
              <div className="text-3xl font-headline font-extrabold text-[#adc6ff] mb-1 italic">99.8%</div>
              <div className="text-[9px] text-[#909094] font-bold uppercase tracking-widest italic">Sync Integrity</div>
          </div>
          <div className="bg-[#1a1c20] p-8 rounded-sm border border-[#424753]/20 opacity-80 hover:opacity-100 transition-opacity text-center flex flex-col justify-center items-center shadow-xl">
              <div className="text-3xl font-headline font-extrabold text-secondary mb-1 italic">L4</div>
              <div className="text-[9px] text-[#909094] font-bold uppercase tracking-widest italic">Security Tier</div>
          </div>
      </section>
    </div>
  );
}

