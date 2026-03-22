"use client";

import React, { useState } from "react";
import Image from "next/image";

interface FileNode {
  name: string;
  type: string;
  open?: boolean;
  active?: boolean;
  children?: FileNode[];
}

const FILE_TREE: FileNode[] = [
  { name: "projects", type: "folder", open: true, children: [
    { name: "gpt-x-finetune", type: "folder", open: true, children: [
      { name: "data", type: "folder", open: false },
      { name: "checkpoints", type: "folder", open: false },
      { name: "train_model.ipynb", type: "nb", active: true },
      { name: "data_preprocessing.py", type: "py" },
      { name: "requirements.txt", type: "txt" },
      { name: "README.md", type: "md" },
    ]}
  ]}
];

export default function StudioPage() {
  const [activeTab, setActiveTab] = useState("train_model.ipynb");

  return (
    <div className="bg-[#0c0e12] text-[#e2e2e8] font-sans overflow-hidden h-screen flex flex-col">
      {/* TopAppBar Component */}
      <header className="bg-[#1a1c20] text-[#adc6ff] font-sans text-sm font-medium tracking-tight flex justify-between items-center w-full px-4 h-12 z-50 border-b border-white/5 shadow-lg">
        <div className="flex items-center gap-6 flex-1">
          <div className="flex items-center gap-2 text-xs font-mono text-[#8c909f] uppercase tracking-widest pl-2">
            <span>Projects</span>
            <span className="material-symbols-outlined text-[10px]">chevron_right</span>
            <span className="text-[#adc6ff]">gpt-x-finetune</span>
          </div>
          
          {/* Global Search */}
          <div className="hidden lg:flex items-center bg-[#111317] border border-white/5 px-3 py-1.5 rounded-sm w-[400px] ml-12">
            <span className="material-symbols-outlined text-[16px] text-[#8c909f] mr-2">search</span>
            <input 
              type="text" 
              placeholder="Search files, kernels, or functions..." 
              className="bg-transparent border-none outline-none text-[11px] w-full text-[#e2e2e8] placeholder-[#424753] font-mono"
            />
            <span className="text-[9px] text-[#424753] font-bold border border-white/10 px-1 rounded ml-2">⌘K</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4 text-[#8c909f] mr-4 text-[11px] font-mono">
            <span className="hover:text-white transition-colors cursor-default">CPU: 42%</span>
            <span className="hover:text-white transition-colors cursor-default">GPU: 88%</span>
            <span className="text-[#FE9800]">$1.20/hr</span>
          </div>
          <div className="flex gap-2">
            <span className="material-symbols-outlined hover:bg-white/5 p-1.5 rounded-sm transition-colors cursor-pointer text-[#adc6ff]">notifications</span>
            <span className="material-symbols-outlined hover:bg-white/5 p-1.5 rounded-sm transition-colors cursor-pointer text-[#8c909f]">settings</span>
          </div>
          <div className="w-7 h-7 rounded-sm bg-gradient-to-br from-[#adc6ff] to-[#4d8efe] border border-white/10 ml-2 overflow-hidden shadow-[0_0_10px_rgba(173,198,255,0.2)]">
             <Image width={40} height={40} unoptimized src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=40" className="w-full h-full object-cover opacity-80" alt="User" />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar (Explorer) */}
        <aside className="w-64 bg-[#111317] border-r border-[#424753]/15 flex flex-col shrink-0">
          <div className="h-10 border-b border-white/5 flex items-center px-4 justify-between bg-[#1a1c20]/50">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8c909f]">Explorer</span>
            <div className="flex gap-2 opacity-50">
              <span className="material-symbols-outlined text-[14px]">create_new_folder</span>
              <span className="material-symbols-outlined text-[14px]">note_add</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto pt-2 px-2 space-y-0.5 custom-scrollbar">
            {FILE_TREE.map((root) => (
              <div key={root.name}>
                <div className="flex items-center gap-2 p-1.5 text-[11px] text-[#adc6ff] font-bold cursor-pointer hover:bg-white/5 rounded-sm transition-colors uppercase tracking-widest">
                  <span className="material-symbols-outlined text-[16px] text-[#8c909f]">expand_more</span>
                  <span className="material-symbols-outlined text-[16px]">folder_open</span>
                  {root.name}
                </div>
                <div className="ml-4 space-y-0.5 mt-0.5">
                  {root.children?.map((child) => (
                    <div key={child.name}>
                      <div className={`flex items-center gap-2 p-1.5 text-[11px] font-medium cursor-pointer hover:bg-white/5 rounded-sm transition-colors ${child.active ? 'text-white bg-white/5' : 'text-[#8c909f]'}`}>
                        <span className="material-symbols-outlined text-[16px]">
                          {child.children ? (child.open ? 'expand_more' : 'chevron_right') : ''}
                        </span>
                        <span className={`material-symbols-outlined text-[16px] ${child.type === 'nb' ? 'text-[#FE9800]' : child.type === 'py' ? 'text-[#adc6ff]' : 'text-[#8c909f]'}`}>
                          {child.type === 'folder' ? (child.open ? 'folder_open' : 'folder') : child.type === 'nb' ? 'description' : 'code'}
                        </span>
                        {child.name}
                      </div>
                      {child.open && child.children && (
                        <div className="ml-6 border-l border-white/5 pl-2">
                           {/* Recursive structure would go here */}
                           <div className="text-[9px] text-[#424753] py-1 italic">Subdirectories hidden</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 flex flex-col overflow-hidden bg-[#0c0e12]">
          {/* Tabbed Interface */}
          <div className="h-10 bg-[#111317] flex items-center border-b border-white/5 drop-shadow-sm">
            <div className="flex h-full items-center px-4 bg-[#1a1c20] border-r border-[#424753]/30 gap-3 min-w-[220px] relative">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#adc6ff]"></div>
              <span className="material-symbols-outlined text-[#FE9800] text-[16px]">description</span>
              <span className="text-xs font-mono text-white truncate">train_model.ipynb</span>
              <span className="material-symbols-outlined text-[14px] ml-auto text-[#8c909f] hover:text-white cursor-pointer hover:bg-white/10 rounded transition-all">close</span>
            </div>
            <div className="flex h-full items-center px-4 hover:bg-[#1a1c20] text-[#8c909f] border-r border-white/5 gap-2 min-w-[200px] transition-colors group cursor-pointer">
              <span className="material-symbols-outlined text-[16px] group-hover:text-[#adc6ff]">code</span>
              <span className="text-xs font-mono truncate">data_preprocessing.py</span>
            </div>
            <div className="flex-1 flex items-center justify-end px-4 gap-4">
              <div className="flex items-center gap-2 px-2.5 py-1 rounded-sm bg-[#adc6ff]/5 text-[10px] uppercase font-black tracking-widest text-[#adc6ff] border border-[#adc6ff]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#adc6ff]/80 shadow-[0_0_8px_rgba(173,198,255,0.6)] animate-pulse"></span>
                Python 3.10 (ipykernel)
              </div>
            </div>
          </div>

          {/* Notebook Toolbar */}
          <div className="h-10 bg-[#1a1c20]/50 flex items-center px-6 border-b border-white/5 gap-2 shrink-0">
            <button className="flex items-center gap-1.5 px-3 py-1 bg-[#adc6ff] text-[#001c39] rounded-sm text-[10px] font-black uppercase hover:brightness-110 transition-all active:scale-95">
              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
              Run Cell
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1 bg-white/5 text-white/80 rounded-sm text-[10px] font-bold uppercase hover:bg-white/10 transition-all">
              <span className="material-symbols-outlined text-[14px]">add</span>
              Code
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1 bg-white/5 text-white/80 rounded-sm text-[10px] font-bold uppercase hover:bg-white/10 transition-all">
              <span className="material-symbols-outlined text-[14px]">text_fields</span>
              Markdown
            </button>
            <div className="h-4 w-px bg-white/10 mx-2"></div>
            <button className="p-1 px-2 hover:bg-white/5 rounded text-[#8c909f] hover:text-white transition-all transform hover:-rotate-12">
              <span className="material-symbols-outlined text-[18px]">cached</span>
            </button>
            <div className="flex-1"></div>
            <span className="text-[10px] font-mono text-[#424753] uppercase font-bold tracking-widest hidden md:block">Trust status: <span className="text-green-500">Trusted</span></span>
          </div>

          {/* Editor Content */}
          <div className="flex flex-1 overflow-hidden relative">
            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-12 bg-[#111317]">
              {/* Markdown Cell */}
              <div className="group relative bg-[#1e2024]/30 p-8 rounded border-l-2 border-transparent hover:border-[#adc6ff] hover:bg-[#1e2024]/50 transition-all duration-500">
                 <div className="absolute -left-8 top-8 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center gap-2">
                    <span className="text-[9px] font-mono text-[#424753] font-bold">M1</span>
                 </div>
                 <h1 className="text-3xl font-bold text-white mb-4 tracking-tighter">Domain-Specific Fine-tuning: GPT-X Large</h1>
                 <p className="text-base text-[#c2c6d5] leading-relaxed max-w-4xl font-light">
                   Implementing a memory-efficient instruction fine-tuning loop using <span className="text-[#adc6ff] font-mono font-medium">HuggingFace Transformers</span> and <span className="text-[#FE9800] font-mono font-medium">PEFT/LoRA</span>. 
                   Targeting a 4-bit quantized base weight for optimized vRAM footprint on NVIDIA A100.
                 </p>
              </div>

              {/* Code Cell 1 */}
              <div className="group flex flex-col gap-3">
                <div className="flex items-start gap-10">
                  <div className="w-12 pt-4 text-right">
                    <span className="text-[11px] font-mono text-[#8c909f] font-black opacity-40">In [2]</span>
                  </div>
                  <div className="flex-1 bg-[#0c0e12]/80 backdrop-blur-md rounded border border-white/5 shadow-2xl group-hover:border-[#adc6ff]/20 transition-colors">
                    <div className="bg-[#1a1c20] px-4 py-1.5 flex justify-between items-center border-b border-white/5 shrink-0">
                      <span className="text-[9px] font-mono text-[#424753] uppercase tracking-[0.3em] font-black">Initialization</span>
                      <div className="flex gap-4">
                        <span className="material-symbols-outlined text-[#8c909f] text-[16px] cursor-pointer hover:text-white">content_copy</span>
                        <span className="material-symbols-outlined text-[#adc6ff] text-[20px] cursor-pointer hover:scale-110 transition-all active:scale-90" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                      </div>
                    </div>
                    <pre className="p-8 font-mono text-[13px] leading-7 overflow-x-auto text-[#e2e2e8]">
                      <span className="text-purple-400">from</span> <span className="text-orange-300">transformers</span> <span className="text-purple-400">import</span> AutoModelForCausalLM, Trainer, TrainingArguments<br/>
                      <span className="text-purple-400">from</span> <span className="text-orange-300">peft</span> <span className="text-purple-400">import</span> get_peft_model, LoraConfig, TaskType<br/><br/>
                      <span className="text-gray-600 italic"># Hyper-parameter Injection</span><br/>
                      model_id = <span className="text-green-300">"gpt-x-large-v2"</span><br/>
                      peft_config = LoraConfig(<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;task_type=TaskType.CAUSAL_LM,<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;inference_mode=<span className="text-orange-300 font-bold italic">False</span>,<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;r=<span className="text-blue-400 font-bold">8</span>,<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;lora_alpha=<span className="text-blue-400 font-bold">32</span><br/>
                      )
                    </pre>
                  </div>
                </div>
              </div>

              {/* Code Cell 2 (Active) */}
              <div className="group flex flex-col gap-3">
                <div className="flex items-start gap-10">
                  <div className="w-12 pt-4 text-right">
                    <span className="text-[11px] font-mono text-[#adc6ff] font-black animate-pulse">[*]</span>
                  </div>
                  <div className="flex-1 bg-[#0c0e12] rounded border border-[#adc6ff]/30 shadow-[0_0_40px_rgba(173,198,255,0.08)] ring-1 ring-[#adc6ff]/10">
                    <div className="bg-[#1a1c20] px-4 py-2 flex justify-between items-center border-b border-white/5">
                      <span className="text-[9px] font-mono text-[#adc6ff] uppercase tracking-[0.3em] font-black">Training Loop Orchestration</span>
                      <span className="material-symbols-outlined text-red-500 text-[22px] cursor-pointer hover:scale-110 transition-all active:scale-95">stop_circle</span>
                    </div>
                    <pre className="p-8 font-mono text-[13px] leading-7 text-[#e2e2e8]">
                      trainer = Trainer(<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;model=model,<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;args=training_args,<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;train_dataset=tokenized_datasets[<span className="text-green-300">"train"</span>],<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;eval_dataset=tokenized_datasets[<span className="text-green-300">"test"</span>],<br/>
                      )<br/>
                      trainer.train()
                    </pre>
                    {/* Living Output Panel */}
                    <div className="bg-[#111317] border-t border-white/5 p-8 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col gap-1">
                          <span className="text-[#8c909f] font-mono text-[10px] uppercase tracking-widest font-bold">Current Snapshot</span>
                          <span className="text-white font-mono text-sm font-black">EPOCH 2/5 • STEP 1,450 / 3,000</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[#adc6ff] text-2xl font-black italic tracking-tighter">48.3%</span>
                          <div className="text-[9px] text-[#424753] font-bold uppercase tracking-widest mt-1">Completion Delta</div>
                        </div>
                      </div>
                      
                      <div className="w-full bg-[#1e2024] rounded-full h-2 overflow-hidden shadow-inner">
                        <div className="bg-[#adc6ff] h-full shadow-[0_0_20px_rgba(173,198,255,0.8)] transition-all duration-1000 ease-in-out relative" style={{ width: "48.3%" }}>
                           <div className="absolute top-0 right-0 bottom-0 w-2 bg-white/40 blur-sm animate-pulse"></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-8 pt-4 border-t border-white/5">
                        {[
                          { label: 'Loss (T)', val: '0.4214', color: 'text-[#FE9800]' },
                          { label: 'LR', val: '2.4e-5', color: 'text-white' },
                          { label: 'Throughput', val: '2.1 it/s', color: 'text-white' },
                          { label: 'T-Minus', val: '02h 44m', color: 'text-[#adc6ff]' },
                        ].map((stat, i) => (
                          <div key={i} className="flex flex-col">
                            <span className="text-[9px] text-[#424753] uppercase font-black tracking-[0.2em] mb-1.5">{stat.label}</span>
                            <span className={`text-base font-black font-mono tracking-tighter ${stat.color}`}>{stat.val}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 pt-4 border-t border-white/5 font-mono text-[11px] text-[#8c909f]/40 space-y-1">
                         <div>[LOG] Layer projection normalization complete at step 1440...</div>
                         <div>[LOG] Optimizer gradient clipping active | scaling factor: 1.2</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Utility Panel */}
            <aside className="w-80 bg-[#1a1c20] border-l border-white/5 flex flex-col shrink-0">
               <div className="h-10 border-b border-white/5 flex items-center px-4 justify-between bg-[#111317]/50">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8c909f]">Inspector</span>
                  <span className="material-symbols-outlined text-[16px] text-[#424753]">more_horiz</span>
               </div>
               
               <div className="flex-1 overflow-y-auto custom-scrollbar">
                  {/* Resource Gauges */}
                  <div className="p-6 space-y-8 border-b border-white/5">
                     <div>
                        <div className="flex justify-between items-end mb-3">
                           <span className="text-[10px] font-black uppercase tracking-widest text-[#8c909f]">Compute Utilization</span>
                           <span className="text-xl font-mono font-black text-[#FE9800]">88%</span>
                        </div>
                        <div className="h-1 bg-[#111317] rounded-full overflow-hidden mb-3">
                           <div className="bg-[#FE9800] h-full shadow-[0_0_10px_rgba(254,152,0,0.5)]" style={{ width: "88%" }}></div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-[10px] font-mono text-[#424753] font-bold">
                           <div className="flex flex-col">
                              <span>TEMP</span>
                              <span className="text-white font-medium">64°C</span>
                           </div>
                           <div className="flex flex-col text-right">
                              <span>FAN</span>
                              <span className="text-white font-medium">4,200 RPM</span>
                           </div>
                        </div>
                     </div>

                     <div>
                        <div className="flex justify-between items-end mb-3">
                           <span className="text-[10px] font-black uppercase tracking-widest text-[#8c909f]">vRAM Saturation</span>
                           <span className="text-xl font-mono font-black text-[#adc6ff]">70.4<span className="text-xs ml-0.5 opacity-50 uppercase">GB</span></span>
                        </div>
                        <div className="h-1 bg-[#111317] rounded-full overflow-hidden mb-3">
                           <div className="bg-[#adc6ff] h-full shadow-[0_0_10px_rgba(173,198,255,0.5)]" style={{ width: "84%" }}></div>
                        </div>
                        <div className="text-[10px] font-mono text-[#424753] text-right font-black">CAPACITY: 80.0 GB</div>
                     </div>
                  </div>

                  {/* Kernel Info */}
                  <div className="p-6 space-y-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#8c909f] block mb-4">Kernel Meta-Data</span>
                    {[
                      { l: 'INSTANCE', v: 'ml.p4d.24xlarge' },
                      { l: 'ZONE', v: 'aws-us-east-1a' },
                      { l: 'K-VERSION', v: '3.10.12 (STABLE)' },
                      { l: 'UPTIME', v: '04:12:05' },
                    ].map((row, i) => (
                      <div key={i} className="flex justify-between items-center group">
                        <span className="text-[10px] font-black text-[#424753] uppercase tracking-widest group-hover:text-[#8c909f] transition-colors">{row.l}</span>
                        <span className="text-[11px] font-mono text-white font-medium bg-white/5 px-2 py-0.5 rounded-sm">{row.v}</span>
                      </div>
                    ))}
                  </div>

                  {/* Variable Inspector Placeholder */}
                  <div className="p-6 mt-4 border-t border-white/5">
                     <div className="flex items-center gap-2 mb-4">
                        <span className="material-symbols-outlined text-[18px] text-[#8c909f]">list_alt</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#8c909f]">Variables (12)</span>
                     </div>
                     <div className="space-y-2 opacity-30">
                        <div className="h-6 bg-white/5 rounded-sm w-full"></div>
                        <div className="h-6 bg-white/5 rounded-sm w-4/5"></div>
                        <div className="h-6 bg-white/5 rounded-sm w-3/4"></div>
                     </div>
                  </div>
               </div>
            </aside>
          </div>

          {/* Console / Terminal Interface */}
          <div className="h-64 bg-[#0c0e12] border-t border-white/10 flex flex-col z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
            <div className="h-10 bg-[#111317] flex items-center px-4 justify-between border-b border-white/5">
              <div className="flex gap-8 h-full items-center">
                <div className="h-full flex items-center px-2 relative text-[#adc6ff] font-black text-[10px] uppercase tracking-widest cursor-pointer">
                   Terminal
                   <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#adc6ff]"></div>
                </div>
                <div className="h-full flex items-center px-2 text-[#8c909f] font-black text-[10px] uppercase tracking-widest cursor-pointer hover:text-white transition-colors">
                   Stream Output
                </div>
                <div className="h-full flex items-center px-2 text-[#8c909f] font-black text-[10px] uppercase tracking-widest cursor-pointer hover:text-white transition-colors">
                   Debug Console
                </div>
                <div className="h-full flex items-center px-2 text-red-500/70 font-black text-[10px] uppercase tracking-widest cursor-pointer hover:text-red-400 transition-colors">
                   Problems (2)
                </div>
              </div>
              <div className="flex gap-4 text-[#8c909f]">
                <span className="material-symbols-outlined text-[18px] cursor-pointer hover:text-white transition-all">add</span>
                <span className="material-symbols-outlined text-[18px] cursor-pointer hover:text-white transition-all">splitscreen</span>
                <span className="material-symbols-outlined text-[18px] cursor-pointer hover:text-white transition-all">keyboard_arrow_down</span>
                <span className="material-symbols-outlined text-[18px] cursor-pointer hover:text-white transition-all">close</span>
              </div>
            </div>
            <div className="flex-1 p-6 font-mono text-[12px] overflow-y-auto custom-scrollbar space-y-3">
              <div className="text-[#8c909f]/60 font-light italic mb-4 border-b border-white/5 pb-2">Precision Terminal v2.0.4 | Connecting to internal secure subnet... 10.128.0.42</div>
              <div className="flex gap-3">
                <span className="text-[#adc6ff] font-black">architect@precision-node:</span>
                <span className="text-green-500/80">~/projects/gpt-x-finetune</span>
                <span className="text-white font-black">$</span>
                <span className="text-white/90">nvidia-smi --query-gpu=utilization.gpu --format=csv</span>
              </div>
              <div className="text-[#8c909f]/80 pl-6 border-l border-white/10 ml-2">
                utilization.gpu [%], memory.used [MiB]<br/>
                88 %, 72140 MiB
              </div>
              <div className="flex gap-3 mt-6 items-center">
                <span className="text-[#adc6ff] font-black">architect@precision-node:</span>
                <span className="text-green-500/80">~/projects/gpt-x-finetune</span>
                <span className="text-white font-black">$</span>
                <span className="w-1.5 h-4 bg-[#adc6ff] animate-pulse"></span>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Footer System Status Bar */}
      <footer className="bg-[#0c0e12] border-t border-white/10 fixed bottom-0 left-0 w-full flex justify-between items-center px-4 z-50 h-7">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-[#adc6ff] font-mono text-[10px] font-black tracking-tighter">
             <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
             LIVE COMPUTE CONNECTED
          </div>
          <div className="hidden md:flex items-center gap-6 text-[#424753] font-mono text-[9px] font-bold uppercase tracking-widest">
            <span>Kernel: Idle</span>
            <span>Uptime: 04:12:05</span>
            <span>Region: us-east-1</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-[#8c909f] hover:text-white transition-colors cursor-pointer font-bold text-[9px] uppercase tracking-widest">
             <span className="material-symbols-outlined text-[14px]">bug_report</span>
             Report Issue
          </div>
          <div className="px-2 py-0.5 bg-[#adc6ff]/5 border border-[#adc6ff]/20 rounded-sm text-[#adc6ff] text-[9px] font-black tracking-widest uppercase">
             PRECISION FABRIC ENGINE v2.4
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0c0e12;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1a1c20;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #424753;
        }
      `}</style>
    </div>
  );
}

