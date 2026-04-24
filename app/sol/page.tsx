import Link from "next/link";
import { Briefcase, MapPin, Phone, Mail, FileText, Route, TrendingDown, Package } from "lucide-react";
import { SolLogo } from "../components/logos";

export default function SolHome() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 text-white rounded-lg flex items-center justify-center overflow-hidden">
              <SolLogo className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">SOL</h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Business Consulting</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="/sol" className="text-indigo-700">Home</Link>
            <Link href="#services" className="hover:text-indigo-700 transition">Services</Link>
            <Link href="#contact" className="hover:text-indigo-700 transition">Contact</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-slate-900 text-slate-50 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight leading-tight">
              Strategic Solutions for Modern Business
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-10">
              Expert consulting focusing on sustainable growth, operational efficiency, and market expansion. Directed by Ramakrishna RP.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#services" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-lg font-semibold transition-all">
                Our Services
              </a>
              <a href="#contact" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2">
                <Mail className="w-5 h-5" /> Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 max-w-7xl mx-auto px-6 w-full">
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Modes of Consulting</h3>
          <p className="text-slate-600 max-w-2xl">Tailored business advisory to help you navigate complex challenges and seize new opportunities.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: Route, name: "End-to-End Logistics Strategy", desc: "Network optimization, robust distribution planning, and warehouse setup across international geographies." },
            { icon: TrendingDown, name: "Operational Optimization", desc: "Lean Six Sigma driven cost analysis, shrinkage prevention, and continuous process improvements." },
            { icon: Package, name: "E-Commerce & 3PL Fulfillment", desc: "First/last-mile efficiency, sortation hub management, and cold chain temperature-controlled logistics." },
          ].map((cat, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                <cat.icon className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">{cat.name}</h4>
              <p className="text-slate-500">{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Principal Consultant Profile */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
          <div className="sticky top-24">
            <div className="text-sm font-bold text-indigo-600 tracking-widest uppercase mb-2">Leadership</div>
            <h2 className="text-4xl font-black text-slate-900 mb-4">Ramakrishna RP</h2>
            <h3 className="text-xl text-slate-600 mb-6">Principal Consultant & Supply Chain Leader</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              A seasoned logistics professional with over 20+ years of hands-on leadership experience across e-commerce transportation, express logistics, freight forwarding, and multi-location warehouse operations exceeding 1.5 lakh SQMT.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full">Lean Six Sigma Green Belt</span>
              <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full">M.Com (Foreign Trade)</span>
              <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full">IIT Delhi Certification</span>
            </div>
          </div>
          
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">Career Highlights</h3>
            
            <div className="relative pl-8 before:absolute before:inset-y-0 before:left-2 before:w-[2px] before:bg-indigo-100">
              <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm" />
              <h4 className="text-lg font-bold text-slate-900">Sr Manager - Logistics & Supply Chain</h4>
              <p className="text-sm text-indigo-600 font-bold mb-2">Flipkart • Oct 2015 - Feb 2025 (9+ Years)</p>
              <p className="text-sm text-slate-600">Led day-to-day operations of high-capacity fulfillment centers, sortation hubs, and first/last mile operations. Directed technology system implementations including ERP/WMS systems.</p>
            </div>

            <div className="relative pl-8 before:absolute before:inset-y-0 before:left-2 before:w-[2px] before:bg-indigo-100">
              <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-slate-300 border-4 border-white shadow-sm" />
              <h4 className="text-lg font-bold text-slate-900">Chief Operating Officer</h4>
              <p className="text-sm text-slate-500 font-bold mb-2">Bulk Distributors Limited • 2025</p>
              <p className="text-sm text-slate-600">Provided strategic direction for multi-location warehouse operations spanning 150,000+ SQMT. Reported directly to MD/CEO.</p>
            </div>

            <div className="relative pl-8 before:absolute before:inset-y-0 before:left-2 before:w-[2px] before:bg-indigo-100">
              <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-slate-300 border-4 border-white shadow-sm" />
              <h4 className="text-lg font-bold text-slate-900">Head of Operations & Supply Chain</h4>
              <p className="text-sm text-slate-500 font-bold mb-2">Gati, BlueDart (DHL), Reliance Retail, Redington</p>
              <p className="text-sm text-slate-600">Extensive background heading regional and international distribution networks across West Africa, Asia, and India, with direct P&L ownership.</p>
            </div>
            
            <div className="relative pl-8">
               <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-slate-300 border-4 border-white shadow-sm" />
               <h4 className="text-lg font-bold text-slate-900">Honors & Awards</h4>
               <p className="text-sm text-slate-600 mt-2">
                 🏆 Best Performer for Supply Chain Management (2013) <br/>
                 🏆 Best Performance Award - South Zone
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* About / Methodology */}
      <section className="bg-indigo-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-indigo-100 space-y-6">
                <div className="flex items-start gap-4">
                   <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold shrink-0">1</div>
                   <div>
                     <h4 className="font-bold text-slate-900">Discovery & Analysis</h4>
                     <p className="text-slate-600 text-sm mt-1">We begin by understanding your core business model and identifying bottlenecks.</p>
                   </div>
                </div>
                <div className="flex items-start gap-4">
                   <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold shrink-0">2</div>
                   <div>
                     <h4 className="font-bold text-slate-900">Strategic Roadmapping</h4>
                     <p className="text-slate-600 text-sm mt-1">Developing a comprehensive, actionable plan tailored to your specific organizational goals.</p>
                   </div>
                </div>
                <div className="flex items-start gap-4">
                   <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold shrink-0">3</div>
                   <div>
                     <h4 className="font-bold text-slate-900">Implementation Support</h4>
                     <p className="text-slate-600 text-sm mt-1">Guiding your team through the execution phase to ensure sustainable results.</p>
                   </div>
                </div>
             </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Methodology</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              At SOL Business Consulting LLP, under the direction of Ramakrishna RP, we believe that every business challenge requires a bespoke approach. We don&apos;t just offer generic advice; we partner with you to engineer solutions.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Whether you are looking to enter new markets, optimize your operational efficiency, or restructure your organizational framework, our step-by-step consulting methodology ensures clarity, accountability, and measurable success.
            </p>
          </div>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Start the Conversation</h2>
          <p className="text-slate-600 mb-8">Ready to elevate your business? Reach out for an initial consultation.</p>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Full Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="John Doe" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Company</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Acme Corp" />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-sm font-medium text-slate-700">Email Address</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="john@example.com" />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-sm font-medium text-slate-700">Describe Your Challenge</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="We are looking to..." />
            </div>
            <div className="sm:col-span-2 mt-2">
              <button type="button" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-slate-950 text-slate-400 py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-indigo-600 text-white rounded flex items-center justify-center overflow-hidden">
                <SolLogo className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-white">SOL Consulting</h2>
            </div>
            <p className="max-w-md mb-8">
              SOL Business Consulting LLP.<br />
              Director: Ramakrishna RP
            </p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 shrink-0 text-indigo-500" />
                <span>
                  St No 1, H No: 30-647/6/62<br />
                  Shivagouri Enclave, Suryanagar Road<br />
                  Safilguda, Medchal-Malkajgiri Dist<br />
                  Pin 500056, India
                </span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-indigo-500" />
                <div>
                  <p>+91 9701043337</p>
                  <p>+91 7416746043</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-500" />
                <a href="mailto:Solbusinessconsulting@gmail.com" className="hover:text-indigo-400 transition">Solbusinessconsulting@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
