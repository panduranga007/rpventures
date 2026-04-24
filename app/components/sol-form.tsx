'use client';

import { useState } from "react";

export function SolForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [challenge, setChallenge] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Consulting Inquiry from ${name} (${company})`);
    const body = encodeURIComponent(`Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\nChallenge Description:\n${challenge}`);
    window.location.href = `mailto:solbusinessconsulting@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">Full Name</label>
        <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="John Doe" />
      </div>
      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700">Company</label>
        <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Acme Corp" />
      </div>
      <div className="space-y-1 sm:col-span-2">
        <label className="text-sm font-medium text-slate-700">Email Address</label>
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="john@example.com" />
      </div>
      <div className="space-y-1 sm:col-span-2">
        <label className="text-sm font-medium text-slate-700">Describe Your Challenge</label>
        <textarea required rows={4} value={challenge} onChange={(e) => setChallenge(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="We are looking to..." />
      </div>
      <div className="sm:col-span-2 mt-2">
        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors cursor-pointer">
          Send Message via Email
        </button>
      </div>
    </form>
  );
}
