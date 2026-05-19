import { MessageSquare, FileText, BrainCircuit, Home, LogOut, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  const navItems = [
    { icon: MessageSquare, label: "Chat", active: true },
    { icon: FileText, label: "Documents", active: false },
    { icon: BrainCircuit, label: "AI Memory", active: false },
  ];

  return (
    <aside className="h-full w-[280px] bg-brand-bg border-r border-white/5 p-8 flex-col flex relative z-20">
      <button 
        onClick={onClose}
        className="md:hidden absolute top-8 right-6 p-2 text-zinc-500 hover:text-white transition-colors"
      >
        <X size={20} />
      </button>

      <div className="mb-12">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-emerald to-brand-cyan rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <Image
              src="/logo.png"
              alt="OmniRAG AI"
              width={44}
              height={44}
              className="relative rounded-xl border border-white/10"
            />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">
              OmniRAG AI
            </h1>
            <p className="text-brand-emerald text-[10px] font-bold uppercase tracking-widest">
              Premium Research
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-2">
        <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-4 px-2">Workspace</div>
        {navItems.map((item, i) => (
          <div 
            key={i} 
            onClick={() => {
              if (onClose) onClose();
            }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 cursor-pointer group ${
              item.active 
                ? "bg-gradient-to-r from-brand-emerald/10 to-brand-cyan/5 border border-brand-emerald/20 text-brand-emerald shadow-lg shadow-brand-emerald/5" 
                : "text-zinc-500 hover:text-white hover:bg-white/5"
            }`}
          >
            <item.icon size={20} className={item.active ? "text-brand-emerald" : "group-hover:text-brand-cyan transition-colors"} />
            <span className="text-sm font-semibold">{item.label}</span>
          </div>
        ))}

      
      </nav>

      <div className="mt-auto space-y-6">
        <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-400/5 transition-all group">
          <LogOut size={20} />
          <span className="text-sm font-semibold">Exit Workspace</span>
        </Link>
        
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
          <p className="text-[10px] leading-relaxed text-zinc-500 font-medium">
            Powered by <br />
            <span className="text-zinc-300">FastAPI + Llama 3 + ChromaDB</span>
          </p>
        </div>
      </div>
    </aside>
  );
}