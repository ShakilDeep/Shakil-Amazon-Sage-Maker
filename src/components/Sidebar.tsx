"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: 'home', label: 'Dashboard', path: '/' },
  { icon: 'biotech', label: 'Experiments', path: '/experiments' },
  { icon: 'table_chart', label: 'Data Wrangler', path: '/data-wrangler' },
  { icon: 'code', label: 'Studio IDE', path: '/studio' },
  { icon: 'deployed_code', label: 'Models Registry', path: '/endpoints' },
  { icon: 'account_tree', label: 'ML Pipelines', path: '/pipelines' },
  { icon: 'monitoring', label: 'System Monitor', path: '/monitoring' },
  { icon: 'admin_panel_settings', label: 'Admin & Cost', path: '/admin' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col items-center py-4 z-40 bg-[#111317] border-r border-[#424753]/15 w-16 group hover:w-64 transition-all duration-300 ease-in-out shadow-2xl overflow-hidden pt-12">
      <div className="flex flex-col gap-2 w-full items-center mt-6">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.path}
              href={item.path}
              className={`group/item relative flex items-center h-12 w-full transition-all duration-200 ease-in-out
                ${isActive ? 'text-[#adc6ff] bg-[#1e2024] border-l-2 border-[#adc6ff]' : 'text-[#8c909f] hover:bg-[#282a2e] hover:text-[#e2e2e8]'}`}
            >
              <div className="min-w-[64px] flex justify-center">
                <span 
                  className="material-symbols-outlined text-[22px]"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
              </div>
              <span className={`text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                {item.label}
              </span>
              
              {!isActive && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-[#1a1c20] text-white text-[10px] font-bold uppercase tracking-widest rounded border border-white/10 opacity-0 group-hover/item:group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none group-hover:hidden">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto flex flex-col gap-2 w-full items-center mb-6">
        <Link 
          href="/settings"
          className="flex items-center h-12 w-full text-[#8c909f] hover:bg-[#282a2e] hover:text-white transition-all duration-200"
        >
          <div className="min-w-[64px] flex justify-center">
            <span className="material-symbols-outlined text-[22px]">settings</span>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Settings</span>
        </Link>
        <Link 
          href="/help"
          className="flex items-center h-12 w-full text-[#8c909f] hover:bg-[#282a2e] hover:text-white transition-all duration-200"
        >
          <div className="min-w-[64px] flex justify-center">
            <span className="material-symbols-outlined text-[22px]">help</span>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Help</span>
        </Link>
      </div>
    </aside>
  );
}
