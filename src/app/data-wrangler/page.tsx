import React from "react";
import Image from "next/image";

export default function DataWranglerPage() {
  return (
    <div className="bg-[#111317] text-[#e2e2e8] font-sans overflow-hidden h-screen flex flex-col">
      {/* Top Bar (Duplicate of Layout but for fidelity in subagent eyes) */}
      <header className="flex justify-between items-center w-full px-4 h-12 z-50 bg-[#1a1c20] border-b border-[#424753]/15">
        <div className="flex items-center gap-6">
          <span className="text-lg font-bold tracking-tighter">ML-IDE Precision</span>
          <nav className="hidden md:flex items-center gap-4">
            <span className="text-sm font-medium tracking-tight text-[#909094] hover:bg-[#282a2e] transition-colors px-2 py-1 cursor-pointer">Project: GPT-X-FineTune</span>
            <span className="text-sm font-medium tracking-tight text-[#909094] hover:bg-[#282a2e] transition-colors px-2 py-1 cursor-pointer">CPU: 42%</span>
            <span className="text-sm font-medium tracking-tight text-[#909094] hover:bg-[#282a2e] transition-colors px-2 py-1 cursor-pointer">GPU: 88%</span>
            <span className="text-sm font-medium tracking-tight text-[#909094] hover:bg-[#282a2e] transition-colors px-2 py-1 cursor-pointer">Cost: $1.20/hr</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="material-symbols-outlined text-[#909094] hover:bg-[#282a2e] p-1 rounded transition-colors">settings</button>
          <button className="material-symbols-outlined text-[#909094] hover:bg-[#282a2e] p-1 rounded transition-colors">notifications</button>
          <div className="w-7 h-7 bg-[#32343e] rounded-full overflow-hidden border border-[#424753]/30">
            <Image width={40} height={40} unoptimized src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80" className="w-full h-full object-cover" alt="Profile" />
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col bg-[#1a1c20] relative">
        {/* Editor Header */}
        <div className="h-10 bg-[#0c0e12] flex items-center px-4 gap-4 border-b border-[#424753]/10">
          <div className="flex items-center gap-2 px-3 py-1 bg-[#1a1c20] rounded-t text-xs font-medium text-[#adc6ff] border-t border-x border-[#424753]/20">
            <span className="material-symbols-outlined text-[14px]">grid_on</span>
            customer_churn_v2.dw
          </div>
          <div className="text-xs font-mono text-[#c2c6d5] flex gap-4">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#FE9800]"></span> 4 Nodes</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#adc6ff]"></span> Live Connection</span>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-hidden relative" style={{ 
          backgroundImage: 'radial-gradient(circle, #424753 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}>
          {/* Connection Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path d="M 240 160 C 320 160, 320 220, 400 220" fill="none" stroke="#424753" strokeWidth="2" />
            <path d="M 600 220 C 680 220, 680 180, 760 180" fill="none" stroke="#424753" strokeWidth="2" />
            <path d="M 960 180 C 1040 180, 1040 240, 1120 240" fill="none" stroke="#adc6ff" strokeDasharray="4" strokeWidth="2" />
          </svg>

          {/* Node 1: Source */}
          <div className="absolute left-40 top-32 w-48 bg-[#282a2e] border border-[#424753]/20 rounded shadow-2xl flex flex-col group hover:border-[#adc6ff]/50 transition-colors">
            <div className="bg-[#333539] p-2 flex justify-between items-center rounded-t">
              <span className="text-[10px] font-mono text-[#c2c6d5] uppercase tracking-wider">Input</span>
              <span className="material-symbols-outlined text-xs text-[#c2c6d5]">more_vert</span>
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#adc6ff]">database</span>
                <span className="text-xs font-bold">Source</span>
              </div>
              <div className="text-[10px] text-[#c2c6d5] font-mono">
                path: s3://data/raw/churn.csv<br/>
                rows: 1.2M
              </div>
            </div>
            <div className="flex justify-end p-1 border-t border-white/5">
              <div className="w-2 h-2 bg-[#8c909f] rounded-full -mr-2 mt-[-16px] border border-[#282a2e]"></div>
            </div>
          </div>

          {/* Node 2: Drop Nulls */}
          <div className="absolute left-[400px] top-48 w-48 bg-[#282a2e] border border-[#424753]/20 rounded shadow-2xl flex flex-col group hover:border-[#adc6ff]/50 transition-colors">
            <div className="bg-[#333539] p-2 flex justify-between items-center rounded-t">
              <span className="text-[10px] font-mono text-[#c2c6d5] uppercase tracking-wider">Transform</span>
              <span className="material-symbols-outlined text-xs text-[#c2c6d5]">more_vert</span>
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#FE9800]">filter_alt</span>
                <span className="text-xs font-bold">Drop NULLs</span>
              </div>
              <div className="text-[10px] text-[#c2c6d5] font-mono">
                target: all_columns<br/>
                dropped: 12,402
              </div>
            </div>
            <div className="flex justify-between items-center p-1 border-t border-white/5">
              <div className="w-2 h-2 bg-[#8c909f] rounded-full -ml-2 mt-[-16px] border border-[#282a2e]"></div>
              <div className="w-2 h-2 bg-[#8c909f] rounded-full -mr-2 mt-[-16px] border border-[#282a2e]"></div>
            </div>
          </div>

          {/* Node 3: One-Hot Encode */}
          <div className="absolute left-[760px] top-36 w-48 bg-[#282a2e] border border-[#424753]/20 rounded shadow-2xl flex flex-col group hover:border-[#adc6ff]/50 transition-colors">
            <div className="bg-[#333539] p-2 flex justify-between items-center rounded-t">
              <span className="text-[10px] font-mono text-[#c2c6d5] uppercase tracking-wider">Feature Eng</span>
              <span className="material-symbols-outlined text-xs text-[#c2c6d5]">more_vert</span>
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#ffc080]">category</span>
                <span className="text-xs font-bold">One-Hot Encode</span>
              </div>
              <div className="text-[10px] text-[#c2c6d5] font-mono">
                cols: 'geo', 'plan'<br/>
                new_features: 14
              </div>
            </div>
            <div className="flex justify-between items-center p-1 border-t border-white/5">
              <div className="w-2 h-2 bg-[#8c909f] rounded-full -ml-2 mt-[-16px] border border-[#282a2e]"></div>
              <div className="w-2 h-2 bg-[#8c909f] rounded-full -mr-2 mt-[-16px] border border-[#282a2e]"></div>
            </div>
          </div>

          {/* Node 4: Export */}
          <div className="absolute left-[1120px] top-52 w-48 bg-[#282a2e] border-2 border-[#adc6ff]/40 rounded shadow-2xl flex flex-col group scale-105">
            <div className="bg-[#adc6ff]/10 p-2 flex justify-between items-center rounded-t border-b border-[#adc6ff]/20">
              <span className="text-[10px] font-mono text-[#adc6ff] uppercase tracking-wider">Output</span>
              <span className="material-symbols-outlined text-xs text-[#adc6ff]">verified</span>
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#adc6ff]">ios_share</span>
                <span className="text-xs font-bold leading-tight">Export to Feature Store</span>
              </div>
              <div className="text-[10px] text-[#c2c6d5] font-mono">
                dest: vertex_fs_v1<br/>
                mode: append
              </div>
            </div>
            <div className="flex justify-start p-1 border-t border-white/5">
              <div className="w-2 h-2 bg-[#adc6ff] rounded-full -ml-2 mt-[-16px] border border-[#282a2e]"></div>
            </div>
          </div>
        </div>

        {/* Right Panel: Transforms */}
        <aside className="absolute right-0 top-10 bottom-0 w-72 backdrop-blur-xl bg-[#282a2e]/80 border-l border-[#424753]/15 flex flex-col z-10">
          <div className="p-4 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#c2c6d5]">Transforms (342)</h3>
              <span className="material-symbols-outlined text-sm cursor-pointer">filter_list</span>
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-2 top-1.5 text-sm text-[#8c909f]">search</span>
              <input 
                className="w-full bg-[#32343e] border-b border-[#adc6ff] rounded-t px-8 py-1.5 text-xs focus:outline-none placeholder:text-[#8c909f]" 
                placeholder="Search operations..." 
                type="text"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-1 custom-scrollbar">
            <div className="text-[10px] text-[#8c909f] font-bold px-2 py-1 mt-2">CLEANING</div>
            {[
              { icon: 'cleaning_services', label: 'Impute Missing Values', color: 'text-[#FE9800]' },
              { icon: 'remove_done', label: 'Deduplicate Rows', color: 'text-[#FE9800]' },
              { icon: 'exposure', label: 'Standardize Scaling', color: 'text-[#FE9800]' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-2 hover:bg-[#282a2e] rounded cursor-pointer group transition-colors">
                <span className={`material-symbols-outlined text-sm ${item.color}`}>{item.icon}</span>
                <span className="text-[11px] font-medium group-hover:text-[#adc6ff]">{item.label}</span>
              </div>
            ))}
            <div className="text-[10px] text-[#8c909f] font-bold px-2 py-1 mt-4 uppercase">Feature Engineering</div>
            <div className="flex items-center gap-3 p-2 hover:bg-[#282a2e] rounded cursor-pointer group transition-colors bg-[#adc6ff]/5">
              <span className="material-symbols-outlined text-sm text-[#ffc080]" style={{ fontVariationSettings: "'FILL' 1" }}>category</span>
              <span className="text-[11px] font-medium text-[#adc6ff]">One-Hot Encoding</span>
              <span className="ml-auto material-symbols-outlined text-[10px] text-[#adc6ff]">add</span>
            </div>
          </div>
        </aside>

        {/* Bottom Panel: Data Preview */}
        <div className="h-64 bg-[#0c0e12] border-t border-[#424753]/15 flex flex-col z-20">
          <div className="h-8 flex items-center justify-between px-4 bg-[#1e2024] border-b border-[#424753]/10">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#e2e2e8]">Data Preview (First 100 Rows)</span>
              <div className="h-4 w-px bg-white/5"></div>
              <span className="text-[10px] font-mono text-[#8c909f]">Latency: 24ms</span>
            </div>
            <div className="flex gap-4">
              <button className="material-symbols-outlined text-sm text-[#8c909f] hover:text-[#adc6ff]">refresh</button>
              <button className="material-symbols-outlined text-sm text-[#8c909f] hover:text-[#adc6ff]">download</button>
            </div>
          </div>
          <div className="flex-1 overflow-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1a1c20]/50 sticky top-0 z-10">
                  {['customer_id', 'tenure', 'monthly_charges', 'geo_region', 'churn_risk'].map((col, i) => (
                    <th key={i} className="p-3 border-r border-b border-[#424753]/10 min-w-[150px]">
                      <div className="text-[10px] font-mono text-[#adc6ff] mb-2 uppercase tracking-tighter">{col}</div>
                      <div className="flex items-end gap-[1px] h-6 w-full">
                        {Array.from({ length: 8 }).map((_, j) => (
                          <div key={j} className="bg-[#adc6ff]/20 w-3" style={{ height: `${Math.random() * 100}%` }}></div>
                        ))}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-[11px] font-mono text-[#c2c6d5]">
                {Array.from({ length: 10 }).map((_, i) => (
                  <tr key={i} className="hover:bg-[#1a1c20] transition-colors border-b border-white/5">
                    <td className="p-3 border-r border-[#424753]/10">0x{Math.random().toString(16).slice(2, 7).toUpperCase()}</td>
                    <td className="p-3 border-r border-[#424753]/10">{Math.floor(Math.random() * 80)}</td>
                    <td className="p-3 border-r border-[#424753]/10">${(Math.random() * 100).toFixed(2)}</td>
                    <td className="p-3 border-r border-[#424753]/10">REGION-{i+1}</td>
                    <td className="p-3">{(Math.random()).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Floating Action Button */}
        <button className="fixed bottom-10 right-10 bg-[#adc6ff] text-[#002e69] h-14 pl-4 pr-6 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:scale-105 active:scale-95 transition-all font-bold">
          <span className="material-symbols-outlined">play_arrow</span>
          <span className="text-sm uppercase tracking-widest">Run Pipeline</span>
        </button>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full flex justify-between items-center px-4 z-50 bg-[#0c0e12] h-6 border-t border-[#424753]/15 font-mono text-[10px] tracking-tight">
        <span className="text-[#adc6ff]">Env: Python 3.10 | Kernel: Idle | 12:402</span>
        <div className="flex gap-4 text-[#8c909f]">
          <span className="hover:text-[#e2e2e8] cursor-pointer">Report Issue</span>
          <span className="hover:text-[#e2e2e8] cursor-pointer">Feedback</span>
        </div>
      </footer>
    </div>
  );
}


