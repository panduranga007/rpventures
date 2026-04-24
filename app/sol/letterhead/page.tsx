"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Printer } from "lucide-react";
import Link from "next/link";
import { SolLogo } from "../../components/logos";

export default function LetterheadTool() {
  const [content, setContent] = useState(
    "Date: [Date]\n\nTo,\n[Client Name]\n[Client Company]\n\nSubject: Business Proposal\n\nDear [Name],\n\nWe are pleased to submit this proposal for...\n\n\n\n\nSincerely,\nRamakrishna RP\nDirector, SOL Business Consulting"
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Editor Sidebar (Hidden when printing) */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-slate-200 p-6 flex flex-col h-screen sticky top-0 print:hidden shadow-lg z-10">
        <div className="mb-8">
          <Link href="/sol" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center gap-2 mb-4">
            &larr; Back to Website
          </Link>
          <h1 className="text-xl font-bold text-slate-900">Letterhead Generator</h1>
          <p className="text-sm text-slate-500 mt-1">Type your proposal content below and print to PDF.</p>
        </div>
        
        <div className="flex-1 flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">Proposal Content</label>
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1 w-full p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none font-sans text-sm"
            placeholder="Type your letter content here..."
          />
        </div>

        <button 
          onClick={handlePrint}
          className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition"
        >
          <Printer className="w-5 h-5" />
          Print / Save as PDF
        </button>
      </div>

      {/* Preview Area (This gets printed) */}
      <div className="flex-1 p-8 overflow-y-auto print:p-0 print:m-0 bg-slate-100 print:bg-white flex justify-center">
        {/* A4 Size Container */}
        <div className="w-full max-w-[210mm] min-h-[297mm] bg-white shadow-xl print:shadow-none p-[20mm] flex flex-col">
          
          {/* Header */}
          <header className="border-b-2 border-indigo-900 pb-6 mb-8 flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-900 text-white rounded flex items-center justify-center shrink-0 overflow-hidden">
                <SolLogo className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-indigo-900 leading-none tracking-tight">SOL</h1>
                <p className="text-sm text-indigo-700 font-bold uppercase tracking-widest mt-1">Business Consulting LLP</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-lg font-bold text-slate-800">Ramakrishna RP</h2>
              <p className="text-sm text-slate-500">Director</p>
            </div>
          </header>

          {/* Body */}
          <main className="flex-1 text-slate-800 font-serif leading-relaxed whitespace-pre-wrap text-[11pt]">
            {content}
          </main>

          {/* Footer */}
          <footer className="mt-8 pt-4 border-t border-slate-300 text-[9pt] text-slate-500 flex flex-col gap-2">
            <div className="flex items-center gap-4 justify-center text-center">
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> St No 1, H No: 30-647/6/62, Shivagouri Enclave, Safilguda, TS 500056</span>
            </div>
            <div className="flex items-center gap-6 justify-center text-center">
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> +91 9701043337, +91 7416746043</span>
              <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> Solbusinessconsulting@gmail.com</span>
            </div>
          </footer>
          
        </div>
      </div>
      
    </div>
  );
}
