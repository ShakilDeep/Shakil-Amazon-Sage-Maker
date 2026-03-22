import React from "react";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="bg-[#111317] text-[#e2e2e8] font-sans h-screen flex flex-col overflow-hidden">
      {/* Top Bar Area */}
      <header className="flex justify-between items-center w-full px-4 h-12 z-50 bg-[#1a1c20] border-b border-[#424753]/15">
        <div className="flex items-center gap-6">
          <span className="text-lg font-bold tracking-tighter uppercase italic">Precision Studio</span>
          <nav className="hidden md:flex gap-4 text-sm font-medium tracking-tight text-[#909094]">
            <span className="text-[#adc6ff] font-bold">SageMaker Global</span>
            <span className="opacity-30">|</span>
            <span>All Region Active</span>
            <span>Clusters: 24</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="material-symbols-outlined text-[#909094] hover:bg-[#282a2e] p-1.5 rounded transition-colors">notifications</button>
          <div className="w-7 h-7 bg-[#32343e] rounded-full overflow-hidden border border-[#424753]/30">
            <Image width={40} height={40} unoptimized src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=40" className="w-full h-full object-cover" alt="User" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8 bg-[#111317] custom-scrollbar">
        {/* Welcome Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tighter text-[#e2e2e8] mb-2">Welcome back, Sarah.</h1>
          <p className="text-[#8c909f] font-medium uppercase tracking-[0.2em] text-xs">Your ML infrastructure is operating at peak efficiency.</p>
        </div>

        {/* Quick Launch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { title: 'Feature Registry', desc: 'Managed feature storage (12.4TB)', icon: 'database', color: 'bg-[#adc6ff]/10 text-[#adc6ff]' },
            { title: 'Active Studio', desc: 'Precision platform IDE active', icon: 'code', color: 'bg-emerald-400/10 text-emerald-400' },
            { title: 'Cost Optimizer', desc: 'Registry spend analysis tool', icon: 'analytics', color: 'bg-[#ffc080]/10 text-[#ffc080]' },
          ].map((card, i) => (
            <div key={i} className="group p-6 bg-[#1a1c20] rounded-2xl border border-white/5 hover:border-[#adc6ff]/30 transition-all cursor-pointer shadow-2xl relative overflow-hidden">
              <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined">{card.icon}</span>
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-1">{card.title}</h3>
              <p className="text-[10px] text-[#8c909f] font-medium">{card.desc}</p>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats and Trends Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Active Workloads */}
          <div className="bg-[#1a1c20] rounded-2xl p-8 border border-white/5 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">Active Workloads</h3>
              <span className="text-[10px] font-mono text-[#adc6ff]">LAST 24H</span>
            </div>
            <div className="space-y-6">
              {[
                { label: 'Model Training', val: 78, color: 'bg-[#adc6ff]' },
                { label: 'Data Ingestion', val: 45, color: 'bg-emerald-400' },
                { label: 'System Inference', val: 92, color: 'bg-purple-400' },
              ].map((work, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                    <span>{work.label}</span>
                    <span className="text-[#8c909f]">{work.val}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#0c0e12] rounded-full overflow-hidden">
                    <div className={`h-full ${work.color} shadow-[0_0_15px_rgba(173,198,255,0.2)]`} style={{ width: `${work.val}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Infrastructure Health */}
          <div className="bg-[#1a1c20] rounded-2xl p-8 border border-white/5 shadow-2xl flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">Infra Health</h3>
              <span className="material-symbols-outlined text-emerald-400 text-[18px]">verified_user</span>
            </div>
            <div className="flex-1 flex items-center justify-center py-4">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-[#0c0e12]" />
                  <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="364.4" strokeDashoffset="36.4" className="text-[#adc6ff]" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold tracking-tighter">90%</span>
                  <span className="text-[8px] font-bold text-[#8c909f] uppercase tracking-widest">Global</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-3 bg-[#0c0e12] rounded-xl text-center">
                <p className="text-[10px] font-bold text-[#8c909f] uppercase tracking-widest mb-1">Latency</p>
                <p className="text-sm font-bold text-emerald-400">12ms</p>
              </div>
              <div className="p-3 bg-[#0c0e12] rounded-xl text-center">
                <p className="text-[10px] font-bold text-[#8c909f] uppercase tracking-widest mb-1">Errors</p>
                <p className="text-sm font-bold text-emerald-400">0.00%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Feed */}
        <div className="bg-[#1a1c20] rounded-2xl border border-white/5 shadow-2xl overflow-hidden mb-12">
          <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">Critical Event stream</h3>
            <button className="text-[10px] font-bold text-[#adc6ff] uppercase tracking-widest hover:underline">View All Logs</button>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { time: '2m ago', icon: 'sync_alt', msg: 'Successful migration of GPT-X model weights to US-EAST-1 cluster.', type: 'info' },
              { time: '15m ago', icon: 'warning', msg: 'High memory pressure detected on inference-node-492.', type: 'warn' },
              { time: '1h ago', icon: 'add_task', msg: 'Batch data ingestion pipeline: customer_churn_v4 completed.', type: 'success' },
              { time: '4h ago', icon: 'security', msg: 'New admin profile authorized for mark.v@precision.ai', type: 'info' },
            ].map((event, i) => (
              <div key={i} className="px-8 py-5 flex items-center gap-6 hover:bg-white/[0.02] transition-colors group cursor-default">
                <span className="text-[10px] font-mono text-[#8c909f] w-14 shrink-0">{event.time}</span>
                <span className={`material-symbols-outlined text-[18px] ${event.type === 'warn' ? 'text-[#ffc080]' : event.type === 'success' ? 'text-emerald-400' : 'text-[#adc6ff]'}`}>
                  {event.icon}
                </span>
                <p className="text-xs font-medium text-[#c2c6d5] group-hover:text-white transition-colors">{event.msg}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-7 bg-[#0c0e12] border-t border-white/5 flex justify-between items-center px-4 font-mono text-[9px] tracking-[0.2em] text-[#8c909f]">
        <div className="flex items-center gap-6">
          <span className="font-bold">PRECISION_CORE: NOMINAL</span>
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></span>
            ACTIVE NODES: 2,492
          </div>
        </div>
        <div className="flex gap-6 font-bold uppercase">
          <span className="text-[#adc6ff]">SYSTEM VER 12.4.0-R1</span>
        </div>
      </footer>
    </div>
  );
}


