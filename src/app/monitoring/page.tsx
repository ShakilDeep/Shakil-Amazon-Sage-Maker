import React from "react";
import Image from "next/image";

export default function MonitoringPage() {
  return (
    <div className="bg-[#111317] text-[#e2e2e8] font-sans overflow-hidden h-screen flex flex-col">
      {/* Top Bar Area */}
      <header className="flex justify-between items-center w-full px-4 h-12 z-50 bg-[#1a1c20] border-b border-[#424753]/15">
        <div className="flex items-center gap-6">
          <span className="text-lg font-bold tracking-tighter uppercase italic">Precision Monitor</span>
          <nav className="hidden md:flex gap-4 text-sm font-medium tracking-tight text-[#909094]">
            <span className="text-[#adc6ff] font-bold">Project: GPT-X-FineTune</span>
            <span className="opacity-30">|</span>
            <span>CPU: 42%</span>
            <span>GPU: 88%</span>
            <span>Cost: $1.20/hr</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-[#282a2e] rounded-lg border border-white/5">
            <span className="material-symbols-outlined text-[16px] text-[#adc6ff]">search</span>
            <input type="text" placeholder="Filter metrics..." className="bg-transparent border-none focus:ring-0 text-xs text-[#e2e2e8] w-48" />
          </div>
          <button className="material-symbols-outlined text-[#909094] hover:bg-[#282a2e] p-1.5 rounded transition-colors">notifications</button>
          <div className="w-7 h-7 bg-[#32343e] rounded-full overflow-hidden border border-[#424753]/30">
            <Image width={40} height={40} unoptimized src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=40" className="w-full h-full object-cover" alt="User" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 bg-[#111317] custom-scrollbar">
        {/* Real-time Status Header */}
        <div className="flex justify-between items-center mb-8 border-b border-[#424753]/10 pb-6">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tighter uppercase italic">System Health Overview</h1>
            <div className="flex items-center gap-4 text-[10px] font-mono font-bold tracking-widest uppercase">
              <span className="text-emerald-400 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></span> Systems Nominal</span>
              <span className="text-[#8c909f]">Uptime: 142d 12h 05m</span>
              <span className="text-[#8c909f]">Node: US-EAST-1A</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="bg-[#282a2e] hover:bg-[#37393e] px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest border border-white/5 transition-all">Export Report</button>
            <button className="bg-[#adc6ff] text-[#002e69] px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all shadow-xl shadow-[#adc6ff]/10">Configure Alerts</button>
          </div>
        </div>

        {/* Global Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'GPU Utilization', val: '88%', sub: 'NVIDIA A100 x 8', color: 'text-[#adc6ff]' },
            { label: 'System Latency', val: '14ms', sub: 'p99 Registry Invoke', color: 'text-emerald-400' },
            { label: 'Memory Pressure', val: '42%', sub: '320GB Shared VRAM', color: 'text-[#ffc080]' },
            { label: 'Inference Errors', val: '0.02%', sub: 'Last 24 Hours', color: 'text-emerald-400' },
          ].map((stat, i) => (
            <div key={i} className="bg-[#1a1c20] p-5 rounded-xl border border-white/5 shadow-2xl flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">{stat.label}</span>
              <div className="mt-4">
                <h2 className={`text-2xl font-bold tracking-tighter ${stat.color}`}>{stat.val}</h2>
                <div className="h-1 w-full bg-[#0c0e12] rounded-full mt-3 overflow-hidden">
                  <div className={`h-full ${stat.color.replace('text-', 'bg-')} shadow-[0_0_10px_rgba(173,198,255,0.3)]`} style={{ width: stat.val.includes('%') ? stat.val : '90%' }}></div>
                </div>
              </div>
              <span className="text-[9px] font-mono text-[#8c909f] mt-3 uppercase tracking-widest">{stat.sub}</span>
            </div>
          ))}
        </div>

        {/* Dynamic Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Latency Heatmap Simulation */}
          <div className="bg-[#1a1c20] rounded-xl p-6 border border-white/5 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">Inference Latency (Heatmap)</h3>
              <div className="flex gap-4">
                <span className="text-[9px] font-mono text-[#8c909f]">Resolution: 1min</span>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-1 px-2">
              {Array.from({ length: 144 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`h-4 rounded-sm transition-all hover:scale-125 cursor-help ${
                    Math.random() > 0.9 ? 'bg-[#adc6ff]' : 
                    Math.random() > 0.7 ? 'bg-[#adc6ff]/60' : 
                    Math.random() > 0.4 ? 'bg-[#adc6ff]/30' : 
                    'bg-[#adc6ff]/10'
                  }`}
                  title={`${(Math.random()*20).toFixed(1)}ms`}
                ></div>
              ))}
            </div>
          </div>

          {/* Node Status Table */}
          <div className="bg-[#1a1c20] rounded-xl border border-white/5 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-white/5 flex justify-between items-center">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">Compute Cluster Nodes</h3>
              <button className="text-[9px] font-bold text-[#adc6ff] uppercase tracking-widest hover:underline">Manage Cluster</button>
            </div>
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-[#0c0e12]/50 text-[#8c909f] uppercase text-[9px] font-bold tracking-widest">
                <tr>
                  <th className="px-6 py-3">Node ID</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Temp</th>
                  <th className="px-6 py-3 text-right">Uptime</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { id: 'PRECISION-H100-01', status: 'Online', temp: '64°C', uptime: '142d' },
                  { id: 'PRECISION-H100-02', status: 'Online', temp: '62°C', uptime: '142d' },
                  { id: 'PRECISION-H100-03', status: 'Indexing', temp: '68°C', uptime: '4h' },
                  { id: 'PRECISION-H100-04', status: 'Online', temp: '61°C', uptime: '142d' },
                ].map((node, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-bold text-[#e2e2e8]">{node.id}</td>
                    <td className="px-6 py-4">
                      <span className={`flex items-center gap-2 ${node.status === 'Online' ? 'text-emerald-400' : 'text-[#ffc080]'}`}>
                        <span className={`w-1 h-1 rounded-full ${node.status === 'Online' ? 'bg-emerald-400' : 'bg-[#ffc080] animate-pulse'}`}></span>
                        {node.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#8c909f]">{node.temp}</td>
                    <td className="px-6 py-4 text-right text-[#8c909f]">{node.uptime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Error Log Stream */}
        <div className="bg-[#0c0e12] rounded-xl border border-white/5 shadow-2xl overflow-hidden mb-12">
          <div className="bg-[#1a1c20] px-6 py-4 border-b border-white/10 flex justify-between items-center">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f] flex items-center gap-3">
              <span className="material-symbols-outlined text-[16px]">list_alt</span>
              System Event Stream
            </h3>
            <span className="text-[9px] font-mono text-[#adc6ff]">Live Feed Active</span>
          </div>
          <div className="p-4 flex flex-col gap-2 h-48 overflow-y-auto custom-scrollbar font-mono text-[11px]">
            {[
              { time: '14:22:01', src: 'AUTH', msg: 'Admin session started by sarah.j@precision.ai', type: 'info' },
              { time: '14:21:45', src: 'GPU-01', msg: 'Thermal threshold reached 65°C - FAN PWM 100%', type: 'warn' },
              { time: '14:20:12', src: 'NET', msg: 'Ingress packet burst detected from endpoint-ep-492-xk', type: 'info' },
              { time: '14:18:55', src: 'CRON', msg: 'Auto-snapshot for project: GPT-X-FineTune completed', type: 'info' },
              { time: '14:15:30', src: 'CORE', msg: 'Kernel context switch latency spike detected (4ms)', type: 'error' },
            ].map((log, i) => (
              <div key={i} className="flex gap-4 p-1 hover:bg-white/5 rounded transition-all group">
                <span className="text-[#8c909f] opacity-60">[{log.time}]</span>
                <span className={`font-bold w-12 ${log.type === 'error' ? 'text-red-400' : log.type === 'warn' ? 'text-[#ffc080]' : 'text-[#adc6ff]'}`}>{log.src}</span>
                <span className="text-[#c2c6d5] group-hover:text-white transition-colors">{log.msg}</span>
              </div>
            ))}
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
        <div className="flex gap-6 font-bold uppercase">
          <span className="text-[#adc6ff]">PRECISION CORE V12</span>
        </div>
      </footer>
    </div>
  );
}


