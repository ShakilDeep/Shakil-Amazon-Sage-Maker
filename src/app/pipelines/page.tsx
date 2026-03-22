import React from "react";
import Image from "next/image";

export default function PipelinesPage() {
  return (
    <div className="bg-[#111317] text-[#e2e2e8] font-sans overflow-hidden h-screen flex flex-col">
      {/* Top Bar Area */}
      <header className="flex justify-between items-center w-full px-4 h-12 z-50 bg-[#1a1c20] border-b border-[#424753]/15">
        <div className="flex items-center gap-6">
          <span className="text-lg font-bold tracking-tighter uppercase italic">Precision Pipelines</span>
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
            <Image width={40} height={40} unoptimized src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=40" className="w-full h-full object-cover" alt="User" />
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col bg-[#111317] relative">
        {/* Workspace Header */}
        <div className="h-12 bg-[#1a1c20] flex items-center justify-between px-6 border-b border-[#424753]/15">
          <div className="flex items-center gap-4">
            <h1 className="text-sm font-bold uppercase tracking-[0.2em]">production_inference_v4</h1>
            <div className="flex items-center gap-2 px-2 py-0.5 rounded bg-emerald-400/10 text-emerald-400 text-[10px] font-bold border border-emerald-400/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              EXECUTING
            </div>
          </div>
          <div className="flex gap-4">
            <button className="text-[#8c909f] hover:text-white transition-colors">
              <span className="material-symbols-outlined text-[20px]">zoom_in</span>
            </button>
            <button className="text-[#8c909f] hover:text-white transition-colors">
              <span className="material-symbols-outlined text-[20px]">zoom_out</span>
            </button>
            <div className="w-px h-4 bg-white/10 mx-2 self-center"></div>
            <button className="bg-[#adc6ff] text-[#002e69] px-4 py-1.5 rounded text-xs font-bold uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all">
              Execute New Run
            </button>
          </div>
        </div>

        {/* DAG Workspace */}
        <div className="flex-1 overflow-hidden relative" style={{ 
          backgroundImage: 'radial-gradient(circle, #424753 0.5px, transparent 0.5px)',
          backgroundSize: '32px 32px'
        }}>
          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <path d="M 240 160 C 320 160, 320 220, 400 220" fill="none" stroke="#adc6ff" strokeWidth="1.5" strokeDasharray="4" />
            <path d="M 600 220 C 680 220, 680 180, 760 180" fill="none" stroke="#adc6ff" strokeWidth="1.5" />
            <path d="M 960 180 C 1040 180, 1040 240, 1120 240" fill="none" stroke="#8c909f" strokeWidth="1.5" strokeDasharray="2" />
          </svg>

          {/* Nodes */}
          {[
            { x: 100, y: 150, type: 'INPUT', label: 'Batch S3 Ingest', icon: 'database', status: 'done', color: 'text-[#adc6ff]' },
            { x: 400, y: 200, type: 'STEP', label: 'Feature Extraction', icon: 'auto_fix_high', status: 'running', color: 'text-emerald-400' },
            { x: 740, y: 160, type: 'STEP', label: 'Inference Engine', icon: 'biotech', status: 'pending', color: 'text-[#8c909f]' },
            { x: 1080, y: 220, type: 'OUTPUT', label: 'Export to DB', icon: 'ios_share', status: 'pending', color: 'text-[#8c909f]' },
          ].map((node, i) => (
            <div 
              key={i} 
              className={`absolute w-60 bg-[#1a1c20] border ${node.status === 'running' ? 'border-emerald-400/50 shadow-[0_0_30px_rgba(52,211,153,0.1)]' : 'border-white/5'} rounded-lg p-4 cursor-pointer hover:border-[#adc6ff]/40 transition-all group`}
              style={{ left: node.x, top: node.y }}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[9px] font-mono text-[#8c909f] uppercase tracking-widest">{node.type}</span>
                <span className={`material-symbols-outlined text-[16px] ${node.status === 'done' ? 'text-emerald-400' : node.status === 'running' ? 'text-emerald-400 animate-spin' : 'text-[#8c909f]'}`}>
                  {node.status === 'done' ? 'check_circle' : node.status === 'running' ? 'progress_activity' : 'wait_for_container'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className={`material-symbols-outlined ${node.color}`}>{node.icon}</span>
                <span className="text-xs font-bold text-[#e2e2e8] group-hover:text-[#adc6ff] transition-colors">{node.label}</span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#8c909f]">v2.4.0</span>
                <span className="text-[10px] font-mono text-[#8c909f]">244ms</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Details Panel */}
        <div className="h-64 bg-[#0c0e12] border-t border-[#424753]/20 flex flex-col z-20">
          <div className="h-10 bg-[#1a1c20] flex items-center px-6 justify-between border-b border-white/5">
            <div className="flex gap-8">
              {['Execution Logs', 'Output Data', 'Resource Usage', 'Metadata'].map((tab, i) => (
                <span key={i} className={`text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-white transition-colors ${i === 0 ? 'text-[#adc6ff] border-b-2 border-[#adc6ff] h-10 flex items-center' : 'text-[#8c909f] h-10 flex items-center'}`}>
                  {tab}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <button className="material-symbols-outlined text-[18px] text-[#8c909f] hover:text-white">download</button>
              <button className="material-symbols-outlined text-[18px] text-[#8c909f] hover:text-white">open_in_new</button>
            </div>
          </div>
          <div className="flex-1 p-6 font-mono text-[11px] text-[#8c909f] overflow-y-auto custom-scrollbar flex flex-col gap-1.5 bg-[#0c0e12]">
            <div className="flex gap-4"><span className="text-emerald-400">[2024-03-21 14:22:01]</span> INFO: Initializing pipeline Execution ID: run-992-cc-01</div>
            <div className="flex gap-4"><span className="text-emerald-400">[2024-03-21 14:22:05]</span> INFO: Pulling container image precision-worker:v2.4.0</div>
            <div className="flex gap-4"><span className="text-[#adc6ff]">[2024-03-21 14:22:12]</span> STEP: Starting 'Feature Extraction' on node PRECISION-H100-01</div>
            <div className="flex gap-4"><span className="text-emerald-400">[2024-03-21 14:22:14]</span> INFO: 42,912 rows processed (Stream: active)</div>
            <div className="flex gap-4 animate-pulse"><span className="text-[#adc6ff]">[2024-03-21 14:22:16]</span> STEP: Running spark job for one-hot encoding...</div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-7 bg-[#0c0e12] border-t border-white/5 flex justify-between items-center px-4 font-mono text-[9px] tracking-[0.2em] text-[#8c909f] shrink-0">
        <div className="flex items-center gap-6">
          <span className="font-bold">DOM_ADMIN: P4D_NODE_A</span>
          <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-tighter">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            US-EAST-1 LIVE
          </div>
        </div>
        <div className="flex gap-6 font-bold uppercase cursor-default">
          <span className="text-[#adc6ff]">STABLE_REVISION_C</span>
        </div>
      </footer>
    </div>
  );
}


