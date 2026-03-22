import React from "react";
import Image from "next/image";

export default function AdminPage() {
  return (
    <div className="bg-[#111317] text-[#e2e2e8] font-sans overflow-hidden h-screen flex flex-col">
      {/* Top Bar Area */}
      <header className="flex justify-between items-center w-full px-4 h-12 z-50 bg-[#1a1c20] border-b border-[#424753]/15">
        <div className="flex items-center gap-6">
          <span className="text-lg font-bold tracking-tighter uppercase italic">Precision Admin</span>
          <nav className="hidden md:flex gap-4 text-sm font-medium tracking-tight text-[#909094]">
            <span className="text-[#adc6ff] font-bold">Project: GPT-X-FineTune</span>
            <span className="opacity-30">|</span>
            <span>CPU: 42%</span>
            <span>GPU: 88%</span>
            <span>Cost: $1.20/hr</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="material-symbols-outlined text-[#909094] hover:bg-[#282a2e] p-1.5 rounded transition-colors">notifications</button>
          <button className="material-symbols-outlined text-[#909094] hover:bg-[#282a2e] p-1.5 rounded transition-colors">settings</button>
          <div className="w-7 h-7 bg-[#32343e] rounded-full overflow-hidden border border-[#424753]/30">
            <Image width={40} height={40} unoptimized src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=40" className="w-full h-full object-cover" alt="User" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 bg-[#111317] custom-scrollbar">
        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Active Domains', val: '142', trend: '+12 this month', icon: 'dns', color: 'text-[#adc6ff]', border: 'border-[#adc6ff]' },
            { label: 'Active User Profiles', val: '2,840', trend: '98.2% Engagement', icon: 'group', color: 'text-emerald-400', border: 'border-emerald-400' },
            { label: 'Monthly Spend', val: '$42,912', trend: 'Current Run Rate', icon: 'payments', color: 'text-[#ffc080]', border: 'border-[#ffc080]' },
            { label: 'Budget Status', val: '65%', trend: 'On Track', icon: 'track_changes', color: 'text-purple-400', border: 'border-purple-400' },
          ].map((kpi, i) => (
            <div key={i} className={`bg-[#1a1c20] p-5 rounded-xl flex flex-col justify-between border-l-4 ${kpi.border} shadow-2xl`}>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">{kpi.label}</span>
                <span className={`material-symbols-outlined ${kpi.color}`}>{kpi.icon}</span>
              </div>
              <div className="mt-6">
                <h2 className="text-2xl font-bold tracking-tighter text-[#e2e2e8]">{kpi.val}</h2>
                <p className={`text-[10px] ${kpi.color} mt-1 font-mono uppercase tracking-widest font-bold`}>{kpi.trend}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Middle Section: Explorer & Domains */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Cost Explorer */}
          <div className="lg:col-span-2 bg-[#1a1c20] rounded-xl p-6 flex flex-col border border-white/5 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">Registry Cost Explorer</h3>
              <div className="flex gap-6">
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#adc6ff]"></div><span className="text-[9px] text-[#8c909f] font-bold uppercase tracking-widest">PROD</span></div>
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-400"></div><span className="text-[9px] text-[#8c909f] font-bold uppercase tracking-widest">STAGING</span></div>
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#ffc080]"></div><span className="text-[9px] text-[#8c909f] font-bold uppercase tracking-widest">R&D</span></div>
              </div>
            </div>
            <div className="flex-1 flex items-end justify-between gap-6 px-4 py-4 min-h-[200px]">
              {['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].map((month, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-4">
                  <div className="w-full flex flex-col-reverse gap-0.5 group">
                    <div className="bg-[#adc6ff] w-full hover:opacity-80 transition-all rounded-sm shadow-[0_0_15px_rgba(173,198,255,0.1)]" style={{ height: `${20 + i * 10}px` }}></div>
                    <div className="bg-emerald-400 w-full hover:opacity-80 transition-all rounded-sm" style={{ height: `${10 + i * 5}px` }}></div>
                    <div className="bg-[#ffc080] w-full hover:opacity-80 transition-all rounded-sm" style={{ height: `${15 + i * 2}px` }}></div>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-[#8c909f] tracking-widest">{month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Domains List */}
          <div className="bg-[#1a1c20] rounded-xl p-6 flex flex-col border border-white/5 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">Active Domains</h3>
              <button className="text-[9px] font-bold text-[#adc6ff] flex items-center gap-1 hover:underline uppercase tracking-widest">
                <span className="material-symbols-outlined text-[14px]">add</span>
                Register
              </button>
            </div>
            <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
              {[
                { name: 'internal.vision.api', spec: 'H100 x 8', status: 'check_circle', color: 'text-[#adc6ff]', border: 'border-[#adc6ff]/40' },
                { name: 'stage.nlp-transformer.dev', spec: 'A10g x 2', status: 'pending', color: 'text-[#ffc080]', border: 'border-[#ffc080]/40' },
                { name: 'cluster-02.prod.aws', spec: 'Inf2.xlarge', status: 'check_circle', color: 'text-emerald-400', border: 'border-emerald-400/40' },
                { name: 'legacy-worker.v1.local', spec: 'T4 Shared', status: 'error', color: 'text-red-400', border: 'border-red-400/40' },
              ].map((domain, i) => (
                <div key={i} className={`p-4 bg-[#0c0e12] rounded-lg border-l-4 ${domain.border} flex items-center justify-between group hover:bg-[#111317] transition-all`}>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs font-mono text-[#e2e2e8] group-hover:text-[#adc6ff] transition-colors">{domain.name}</p>
                    <div className="flex gap-3 items-center">
                      <span className="text-[9px] font-bold text-[#8c909f] uppercase tracking-widest">{domain.spec}</span>
                    </div>
                  </div>
                  <span className={`material-symbols-outlined ${domain.color} text-[18px]`}>{domain.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Audit Logs Table */}
        <div className="bg-[#1a1c20] rounded-xl border border-white/5 shadow-2xl overflow-hidden mb-12">
          <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">Registry Audit Logs</h3>
            <button className="text-[9px] font-bold text-[#8c909f] hover:text-[#adc6ff] transition-all uppercase tracking-[0.2em] flex items-center gap-2 border border-white/10 px-3 py-1 rounded-lg">
              Export Analysis <span className="material-symbols-outlined text-[14px]">download</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#0c0e12]/50 text-[#8c909f] uppercase text-[9px] font-bold tracking-[0.2em]">
                <tr>
                  <th className="px-6 py-4">Auth Entity</th>
                  <th className="px-6 py-4">Action Event</th>
                  <th className="px-6 py-4">Fabric Resource</th>
                  <th className="px-6 py-4">ISO Timestamp</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-xs">
                {[
                  { user: 'sarah.j@precision.ai', action: 'DOMAIN_REGISTER', resource: 'vision-api-v2', time: '2024-03-21 14:22:01', status: 'Success', color: 'text-emerald-400' },
                  { user: 'mark.v@precision.ai', action: 'SECRET_ACCESS', resource: 'AWS_PROD_KEY_01', time: '2024-03-21 13:58:44', status: 'Denied', color: 'text-red-400' },
                  { user: 'automated_system_04', action: 'INSTANCE_SCALE', resource: 'nlp-worker-cluster', time: '2024-03-21 12:40:02', status: 'Success', color: 'text-emerald-400' },
                  { user: 'admin_root', action: 'IAM_POLICY_MOD', resource: 'finance-group-read', time: '2024-03-21 11:15:30', status: 'Success', color: 'text-emerald-400' },
                ].map((log, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-[#e2e2e8]">{log.user}</td>
                    <td className="px-6 py-4 px-2 py-0.5"><span className="bg-[#0c0e12] border border-white/5 text-[10px] px-2 py-1 rounded uppercase">{log.action}</span></td>
                    <td className="px-6 py-4 text-[#adc6ff] font-bold uppercase">{log.resource}</td>
                    <td className="px-6 py-4 text-[#8c909f] text-[10px]">{log.time}</td>
                    <td className={`px-6 py-4 text-right font-bold ${log.color} uppercase tracking-widest text-[10px]`}>{log.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Footer Shell */}
      <footer className="fixed bottom-0 w-full flex justify-between items-center px-4 z-50 bg-[#0c0e12] h-7 border-t border-white/5 font-mono text-[9px] tracking-[0.2em] text-[#8c909f]">
        <div className="flex items-center gap-6">
          <span className="font-bold">DOM_ADMIN: P4D_NODE_A</span>
          <div className="flex items-center gap-2 text-[#adc6ff] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#adc6ff] shadow-[0_0_8px_rgba(173,198,255,0.6)]"></span>
            CONNECTED: US-EAST-1
          </div>
        </div>
        <div className="flex gap-6 font-bold uppercase cursor-default">
          <span className="hover:text-white transition-colors cursor-pointer">Security Protocol</span>
          <span className="hover:text-white transition-colors cursor-pointer">Logs</span>
          <span className="text-[#FE9800]">V-12.4.0</span>
        </div>
      </footer>
    </div>
  );
}


