import React from "react";
import Image from "next/image";

export default function ExperimentsPage() {
  return (
    <div className="bg-[#111317] text-[#e1e1ef] font-sans h-screen flex flex-col overflow-hidden">
      {/* Top Bar Area (Already in Layout but this page has a specific inner header) */}
      <div className="h-12 flex justify-between items-center px-6 bg-[#1a1c20] border-b border-[#424753]/15">
        <div className="flex items-center gap-6">
          <span className="text-lg font-bold tracking-tighter">ML-IDE Precision</span>
          <div className="flex items-center gap-4 text-sm font-medium tracking-tight text-[#909094]">
            <span className="text-[#adc6ff] font-bold">Project: GPT-X-FineTune</span>
            <span className="opacity-30">|</span>
            <span>CPU: 42%</span>
            <span>GPU: 88%</span>
            <span>Cost: $1.20/hr</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-[#282a2e] rounded-lg">
            <span className="material-symbols-outlined text-[#8c909f] text-[18px]">search</span>
            <input
              type="text"
              placeholder="Search experiments..."
              className="bg-transparent border-none focus:ring-0 text-xs w-48 text-[#e2e2e8]"
            />
          </div>
          <span className="material-symbols-outlined text-[#8c909f] hover:bg-[#282a2e] p-1.5 rounded transition-colors cursor-pointer">notifications</span>
          <div className="w-8 h-8 bg-[#adc6ff] rounded-full flex items-center justify-center overflow-hidden border border-[#424753]/30">
            <Image 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80" 
              className="w-full h-full object-cover"
              alt="Avatar"
              width={40}
              height={40}
              unoptimized
            />
          </div>
        </div>
      </div>

      <main className="flex-1 grid grid-cols-12 grid-rows-6 gap-0 bg-[#1a1c20]">
        {/* Filter Bar (Top Row) */}
        <section className="col-span-12 row-span-1 bg-[#1e2024] flex items-center justify-between px-6 border-b border-[#424753]/15">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold tracking-tight">Customer Churn Prediction <span className="text-xs font-normal text-[#8c909f] ml-2">v4.2.0</span></h1>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs font-medium bg-[#282a2e] hover:bg-[#37393e] rounded flex items-center gap-2 transition-colors border border-white/5">
                <span className="material-symbols-outlined text-[14px]">filter_list</span>
                Status: All
              </button>
              <button className="px-3 py-1.5 text-xs font-medium bg-[#282a2e] hover:bg-[#37393e] rounded flex items-center gap-2 transition-colors border border-white/5">
                <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                Last 7 Days
              </button>
            </div>
          </div>
          <button className="bg-[#adc6ff] text-[#002e69] px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-[0_0_20px_rgba(173,198,255,0.2)]">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
            New Run
          </button>
        </section>

        {/* Run History Table (Left Column) */}
        <section className="col-span-5 row-span-5 bg-[#0c0e12] overflow-hidden flex flex-col border-r border-[#424753]/15">
          <div className="p-4 border-b border-[#424753]/10 flex justify-between items-center bg-[#111317]">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8c909f]">Run History</span>
            <span className="text-[10px] font-mono text-[#8c909f]">12 Total Runs</span>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-[#0c0e12] z-10">
                <tr className="text-[10px] font-bold uppercase tracking-wider text-[#8c909f] border-b border-white/5">
                  <th className="px-4 py-3 w-10 text-center"><input type="checkbox" className="rounded bg-[#333539] border-[#424753] text-[#adc6ff] focus:ring-0" /></th>
                  <th className="px-2 py-3">ID</th>
                  <th className="px-2 py-3">Status</th>
                  <th className="px-2 py-3">Accuracy</th>
                  <th className="px-2 py-3">Loss</th>
                  <th className="px-2 py-3 text-right pr-4">Time</th>
                </tr>
              </thead>
              <tbody className="text-sm font-mono text-[#e2e2e8]">
                {[
                  { id: "#EX-942", status: "Running", acc: "0.942", loss: "0.031", time: "2m ago", active: true },
                  { id: "#EX-941", status: "Finished", acc: "0.938", loss: "0.034", time: "15m ago", active: true },
                  { id: "#EX-938", status: "Failed", acc: "---", loss: "---", time: "1h ago", active: false },
                  { id: "#EX-937", status: "Finished", acc: "0.912", loss: "0.052", time: "4h ago", active: false },
                  { id: "#EX-936", status: "Finished", acc: "0.899", loss: "0.068", time: "Yesterday", active: false },
                  { id: "#EX-935", status: "Finished", acc: "0.887", loss: "0.071", time: "2d ago", active: false },
                ].map((run, i) => (
                  <tr key={i} className={`hover:bg-[#1a1c20] transition-colors border-b border-white/5 ${run.active ? 'bg-[#adc6ff]/5' : ''}`}>
                    <td className="px-4 py-3 text-center"><input type="checkbox" defaultChecked={run.active} className="rounded bg-[#333539] border-[#424753] text-[#adc6ff] focus:ring-0" /></td>
                    <td className="px-2 py-3 font-bold">{run.id}</td>
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${run.status === 'Running' ? 'bg-[#adc6ff] animate-pulse' : run.status === 'Failed' ? 'bg-red-400' : 'bg-emerald-500'}`}></span>
                        <span className={`text-xs ${run.status === 'Running' ? 'text-[#adc6ff]' : run.status === 'Failed' ? 'text-red-400' : 'text-[#8c909f]'}`}>{run.status}</span>
                      </div>
                    </td>
                    <td className="px-2 py-3">{run.acc}</td>
                    <td className="px-2 py-3">{run.loss}</td>
                    <td className="px-2 py-3 text-right pr-4 text-[#8c909f] text-xs">{run.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Accuracy Over Epochs (Top Right) */}
        <section className="col-span-7 row-span-3 bg-[#111317] flex flex-col border-b border-[#424753]/15">
          <div className="px-4 py-3 border-b border-[#424753]/10 flex justify-between items-center bg-[#1a1c20]">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8c909f]">Accuracy Over Epochs</span>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#adc6ff]"></span><span className="text-[10px] text-[#8c909f]">EX-942</span></div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-[#344972]"></span><span className="text-[10px] text-[#8c909f]">EX-941</span></div>
            </div>
          </div>
          <div className="flex-1 p-8 relative overflow-hidden bg-gradient-to-b from-[#1a1c20]/50 to-transparent">
            <div className="w-full h-full flex items-end justify-between border-l border-b border-white/5 relative">
              <div className="absolute inset-0 grid grid-cols-10 grid-rows-5 pointer-events-none opacity-[0.03]">
                {Array.from({ length: 50 }).map((_, i) => (
                  <div key={i} className="border-r border-b border-white"></div>
                ))}
              </div>
              <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                <path d="M0,150 L50,130 L100,140 L150,100 L200,90 L250,110 L300,60 L350,70 L400,40 L450,45 L500,20 L550,25" fill="none" stroke="#adc6ff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <path d="M0,160 L50,145 L100,155 L150,120 L200,115 L250,125 L300,90 L350,100 L400,80 L450,85 L500,70 L550,75" fill="none" stroke="#344972" strokeDasharray="4" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="absolute -left-8 top-0 bottom-0 flex flex-col justify-between text-[9px] text-[#8c909f] pointer-events-none">
                <span>1.0</span><span>0.8</span><span>0.6</span><span>0.4</span><span>0.2</span><span>0.0</span>
              </div>
              <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-[9px] text-[#8c909f] pointer-events-none">
                <span>Ep 0</span><span>Ep 50</span><span>Ep 100</span><span>Ep 150</span><span>Ep 200</span><span>Ep 250</span>
              </div>
            </div>
          </div>
        </section>

        {/* Parallel Coordinates Plot (Bottom Right) */}
        <section className="col-span-7 row-span-2 bg-[#1a1c20] flex flex-col">
          <div className="px-4 py-3 border-b border-[#424753]/10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8c909f]">Parallel Coordinates (Hyperparameters)</span>
          </div>
          <div className="flex-1 p-6 flex gap-10 items-center justify-center">
            {['LR', 'BATCH', 'DROPOUT', 'OPTIM', 'ACC'].map((label, i) => (
              <div key={i} className="flex flex-col items-center flex-1 relative h-32">
                <div className="h-full w-px bg-white/5 relative">
                  <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#adc6ff] shadow-[0_0_8px_rgba(173,198,255,0.4)]"></div>
                  {i < 4 && (
                    <svg className="absolute top-0 left-0 w-[200%] h-full pointer-events-none overflow-visible">
                      <line x1="0" y1="32" x2="100%" y2={48 + (i * 10)} stroke={i % 2 === 0 ? "#adc6ff" : "#fe9800"} strokeWidth="1" strokeOpacity="0.2" />
                    </svg>
                  )}
                </div>
                <span className="text-[10px] mt-2 text-[#8c909f] font-mono">{label}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-10 right-10 z-[60]">
        <button className="bg-[#1e2024] text-[#adc6ff] px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 font-bold text-sm tracking-tight border border-[#adc6ff]/20 hover:scale-105 hover:bg-[#282a2e] transition-all">
          <span className="material-symbols-outlined">compare_arrows</span>
          Launch Diff Viewer (2)
        </button>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full flex justify-between items-center px-4 z-50 bg-[#0c0e12] h-6 border-t border-[#424753]/15 font-mono text-[10px] tracking-tight">
        <div className="flex gap-4 items-center">
          <span className="text-[#adc6ff]">Env: Python 3.10 | Kernel: Idle | 12:402</span>
          <span className="text-emerald-500 flex items-center gap-1.5 font-bold"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> GPU-0 ONLINE</span>
        </div>
        <div className="flex gap-4 text-[#8c909f]">
          <span className="hover:text-[#e2e2e8] cursor-pointer transition-colors">Report Issue</span>
          <span className="hover:text-[#e2e2e8] cursor-pointer transition-colors">Feedback</span>
          <span className="bg-[#adc6ff]/10 text-[#adc6ff] px-1.5 rounded uppercase font-bold text-[8px] flex items-center">Precision Node A</span>
        </div>
      </footer>
    </div>
  );
}

