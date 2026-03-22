import React from "react";

export default function EndpointsPage() {
  const endpoints = [
    { name: "gpt-x-chat-prod", status: "Healthy", instances: "8x A100", latency: "42ms", rps: "1,200", region: "us-west-2" },
    { name: "embedding-engine-v4", status: "Healthy", instances: "4x T4", latency: "18ms", rps: "3,500", region: "us-east-1" },
    { name: "stable-diff-xl-gen", status: "Scaling", instances: "12x L4", latency: "850ms", rps: "45", region: "us-west-2" },
    { name: "legacy-nlp-classifier", status: "Degraded", instances: "2x CPU", latency: "120ms", rps: "12", region: "eu-central-1" },
  ];

  return (
    <div className="bg-[#111317] text-[#e1e1ef] font-sans min-h-screen flex flex-col overflow-y-auto w-full p-8 md:p-12 gap-8">
      {/* Header Area */}
      <header className="flex justify-between items-end border-b border-[#424753]/20 pb-6">
        <div>
          <h1 className="text-3xl font-headline font-bold text-[#e1e1ef] tracking-tighter uppercase italic">Model Endpoints</h1>
          <p className="text-[#909094] text-sm mt-2 tracking-tight italic">Live Inference Fleet & Registry Monitoring</p>
        </div>
        <div className="flex gap-4">
            <button className="px-6 py-2 bg-[#282a2e] border border-[#424753]/40 rounded-sm text-[10px] font-bold text-[#909094] hover:text-[#e1e1ef] transition-colors uppercase tracking-widest shadow-lg hidden sm:block">View Metrics</button>
            <button className="px-6 py-2 bg-[#adc6ff] text-[#111317] rounded-sm text-[10px] font-bold tracking-widest uppercase shadow-lg">+ Deploy Model</button>
        </div>
      </header>
      
      {/* Endpoints Table View */}
      <section className="bg-[#1a1c20] rounded-sm border border-[#424753]/20 shadow-2xl relative overflow-hidden flex flex-col">
        <div className="p-6 border-b border-[#424753]/20 flex justify-between items-center bg-[#1e2024]">
           <div className="flex gap-4">
              <input type="text" placeholder="Search endpoints..." className="bg-[#111317] border border-[#424753]/40 text-xs px-4 py-2 w-64 rounded-sm focus:outline-none focus:border-[#adc6ff]/50 transition-colors text-[#e1e1ef]" />
           </div>
           <div className="flex items-center gap-2 text-[#909094] text-[10px] uppercase font-bold tracking-widest">
               <span className="material-symbols-outlined text-[14px]">autorenew</span> Auto-refresh: 10s
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#424753]/20 bg-[#16181b] text-[10px] uppercase tracking-widest text-[#909094]">
                <th className="py-4 px-6 font-bold">Endpoint Name</th>
                <th className="py-4 px-6 font-bold">Status</th>
                <th className="py-4 px-6 font-bold">Hardware Config</th>
                <th className="py-4 px-6 font-bold">Latency (P99)</th>
                <th className="py-4 px-6 font-bold">Req/Sec</th>
                <th className="py-4 px-6 font-bold">Region</th>
                <th className="py-4 px-6 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium">
              {endpoints.map((ep, idx) => (
                <tr key={idx} className="border-b border-[#424753]/10 hover:bg-[#1e2024] transition-colors group">
                  <td className="py-4 px-6 font-headline tracking-tighter font-bold italic text-[#e1e1ef]">{ep.name}</td>
                  <td className="py-4 px-6">
                     <span className={`inline-flex items-center gap-2 px-2 py-1 rounded-sm text-[9px] font-bold uppercase tracking-widest ${
                         ep.status === 'Healthy' ? 'bg-[#adc6ff]/10 text-[#adc6ff] border border-[#adc6ff]/20' : 
                         ep.status === 'Scaling' ? 'bg-[#f0c14b]/10 text-[#f0c14b] border border-[#f0c14b]/20' : 
                         'bg-[#ff6e6e]/10 text-[#ff6e6e] border border-[#ff6e6e]/20'
                     }`}>
                        {ep.status === 'Healthy' && <div className="w-1.5 h-1.5 rounded-full bg-[#adc6ff] animate-pulse"></div>}
                        {ep.status === 'Scaling' && <div className="w-1.5 h-1.5 rounded-full bg-[#f0c14b] animate-pulse"></div>}
                        {ep.status === 'Degraded' && <div className="w-1.5 h-1.5 rounded-full bg-[#ff6e6e] animate-pulse"></div>}
                        {ep.status}
                     </span>
                  </td>
                  <td className="py-4 px-6 text-[#909094] font-mono text-xs">{ep.instances}</td>
                  <td className="py-4 px-6 text-[#e1e1ef] font-mono text-xs">{ep.latency}</td>
                  <td className="py-4 px-6 text-[#e1e1ef] font-mono text-xs">{ep.rps}</td>
                  <td className="py-4 px-6 text-[#909094] text-xs uppercase tracking-widest">{ep.region}</td>
                  <td className="py-4 px-6 text-right">
                     <button className="text-[10px] font-bold text-[#adc6ff] hover:text-[#e1e1ef] opacity-0 group-hover:opacity-100 transition-all uppercase tracking-widest italic">Manage →</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
