import Link from "next/link";
import { ArrowRight, LogOut } from "lucide-react";
import { logoutAction } from "./actions/auth";
import { DelvinoLogo, SolLogo } from "./components/logos";

export default function Home() {
  return (
    <div className="h-screen w-full flex flex-col md:flex-row overflow-hidden font-sans">
      
      {/* Central Director Badge (Absolute Center) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white p-5 rounded-3xl shadow-2xl border-4 border-white hidden md:flex flex-col items-center justify-center max-w-xs text-center transform hover:scale-105 transition-transform group">
        <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-3 shadow-[0_0_15px_rgba(0,0,0,0.2)] relative">
          R
          {/* Logout button appears on hover */}
          <form action={logoutAction} className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-[60]">
            <button type="submit" className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-red-600 transition-colors cursor-pointer disabled:opacity-50" title="Log Out">
              <LogOut className="w-4 h-4 ml-1" />
            </button>
          </form>
        </div>
        <div className="w-full">
          <h1 className="text-lg font-black whitespace-nowrap text-slate-900">Ramakrishna RP</h1>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2 border-b border-slate-100 pb-2">Director Hub</p>
          <p className="text-[11px] text-slate-600 font-medium leading-tight">20+ Years Global Supply Chain<br/>Ex-Flipkart, DHL, Reliance</p>
          
          <div className="mt-4 pt-4 border-t border-slate-100 w-full flex justify-center">
            <a href="/sol/letterhead" className="w-full justify-center text-xs bg-slate-900 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors">
               Create PDF Proposal
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Title (Shows only on mobile) */}
      <div className="md:hidden flex flex-col items-center bg-slate-900 text-white p-6 text-center z-10 shadow-md relative">
         <form action={logoutAction} className="absolute top-4 right-4 z-50">
            <button type="submit" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer" title="Log Out">
              <LogOut className="w-5 h-5 ml-1" />
            </button>
         </form>
         <h1 className="text-xl font-black">Ramakrishna RP</h1>
         <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Director Hub</p>
         <p className="text-xs text-slate-300 mb-4">20+ Years Global Supply Chain | Ex-Flipkart, DHL, Reliance</p>
         
         <a href="/sol/letterhead" className="text-xs bg-white text-slate-900 px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors">
            Create PDF Proposal
         </a>
      </div>

      {/* Delvino Side */}
      <div className="relative w-full md:w-1/2 h-[50vh] md:h-screen bg-stone-950 group transition-all duration-700 ease-in-out md:hover:w-[60%] flex items-center justify-center overflow-hidden">
        {/* Background Image/Pattern */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 bg-stone-950/80 group-hover:bg-stone-900/60 transition-colors duration-500" />
        
        <div className="relative z-10 flex flex-col items-center text-center p-8 max-w-lg">
          <div className="w-16 h-16 bg-amber-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-amber-900/50 transform group-hover:-translate-y-2 transition-transform duration-500">
            <DelvinoLogo className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold bg-white/20 text-white px-3 py-1 rounded-full uppercase tracking-widest mb-4">Trading & Distribution</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-2">Delvino</h2>
          <h3 className="text-lg text-amber-200 font-medium mb-4">Imports & Exports Pvt Ltd</h3>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-8 md:opacity-0 md:translate-y-4 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 transform">
            Bulk distribution of premium Indian Agri-products, Spices, Millets, and Edible Oils to global markets.
          </p>
          <a href="/delvino" className="flex items-center gap-2 bg-white text-stone-900 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-amber-50 hover:scale-105 transition-all w-fit cursor-pointer">
            Enter Delvino <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* SOL Side */}
      <div className="relative w-full md:w-1/2 h-[50vh] md:h-screen bg-indigo-950 group transition-all duration-700 ease-in-out md:hover:w-[60%] flex items-center justify-center overflow-hidden">
        {/* Background Image/Pattern */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 bg-indigo-950/80 group-hover:bg-indigo-900/60 transition-colors duration-500" />
        
        <div className="relative z-10 flex flex-col items-center text-center p-8 max-w-lg">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-900/50 transform group-hover:-translate-y-2 transition-transform duration-500">
            <SolLogo className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold bg-white/20 text-white px-3 py-1 rounded-full uppercase tracking-widest mb-4">Business Advisory</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-2">SOL</h2>
          <h3 className="text-lg text-indigo-200 font-medium mb-4">Business Consulting LLP</h3>
          <p className="text-indigo-50/90 text-sm md:text-base leading-relaxed mb-8 md:opacity-0 md:translate-y-4 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 transform">
            Strategic proposals and client advisory solutions for sustainable growth and operational efficiency.
          </p>
          <a href="/sol" className="flex items-center gap-2 bg-white text-indigo-900 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-50 hover:scale-105 transition-all w-fit cursor-pointer">
            Enter SOL <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

    </div>
  );
}
