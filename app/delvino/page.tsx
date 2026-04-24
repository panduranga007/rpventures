import Link from "next/link";
import { Wheat, Leaf, Coffee, Globe, MapPin, Phone, Mail, Menu } from "lucide-react";
import { DelvinoLogo } from "../components/logos";

export default function DelvinoHome() {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-stone-900 text-white rounded-lg flex items-center justify-center overflow-hidden">
              <DelvinoLogo className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-neutral-900 leading-tight">DELVINO</h1>
              <p className="text-xs text-neutral-500 font-medium tracking-wider">IMPORTS & EXPORTS PVT LTD</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            <Link href="/delvino" className="text-amber-700 font-bold">Home</Link>
            <Link href="#products" className="hover:text-amber-700 transition">Products</Link>
            <Link href="#contact" className="hover:text-amber-700 transition">Contact Us</Link>
          </nav>
          <div className="md:hidden">
            <button className="text-neutral-500 hover:text-neutral-900">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-stone-950 text-stone-50 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
            Premium Agricultural & <br /> FMCG Trading
          </h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-stone-300 mb-10">
            Bulk distribution of the finest India-origin spices, millets, fruits, nuts, and edible oils to the global market.
          </p>
          <a href="#products" className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-full font-semibold transition-all">
            Explore Our Products
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-neutral-900 mb-4">Our Product Categories</h3>
          <p className="text-neutral-600">Sourcing the best quality products from India</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Wheat, name: "Millets & Grains", desc: "All types of millets in bulk" },
            { icon: Leaf, name: "Spices", desc: "Authentic Indian spices" },
            { icon: Coffee, name: "Fruits & Nuts", desc: "Premium dry fruits and nuts" },
            { icon: Globe, name: "FMCG & Edible Oils", desc: "Processed foods and oils" },
          ].map((cat, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-amber-50 text-amber-700 rounded-xl flex items-center justify-center mb-6">
                <cat.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-2">{cat.name}</h4>
              <p className="text-neutral-500">{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-stone-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-6">About Delvino</h2>
            <p className="text-neutral-600 mb-4 leading-relaxed">
              Founded by Ramakrishna RP, a seasoned Global Supply Chain & Logistics Leader with over two decades of experience spanning e-commerce, express logistics, and multi-national fulfillment operations.
            </p>
            <p className="text-neutral-600 mb-4 leading-relaxed max-w-lg">
              Drawing on a rich background driving operational excellence at industry-leading companies such as Flipkart, DHL, Reliance Retail, and Redington across Asia and Africa, Delvino Imports & Exports Pvt Ltd is built on an unshakeable foundation of trust, quality precision, and global reach.
            </p>
            <p className="text-neutral-600 leading-relaxed max-w-lg">
              We specialize in connecting the rich agricultural heritage of India with the global market, handling bulk distributions of spices, millets, fruits, nuts, essential FMCG goods, and edible oils with an unwavering commitment to freshness and reliability.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-4">🌍</div>
              <span className="font-bold text-neutral-900">Global Reach</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-4">⭐</div>
              <span className="font-bold text-neutral-900">Premium Quality</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-4">📈</div>
              <span className="font-bold text-neutral-900">Optimized Ops</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-4">📦</div>
              <span className="font-bold text-neutral-900">Bulk Trading</span>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section className="py-24 bg-white border-t border-neutral-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 mb-4">Request a Quote</h2>
          <p className="text-neutral-600 mb-8">Interested in bulk orders? Fill out the form below and our team will get back to you promptly.</p>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="space-y-1">
              <label className="text-sm font-medium text-neutral-700">Full Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="John Doe" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-neutral-700">Company Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="Acme Corp" />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-sm font-medium text-neutral-700">Email Address</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="john@example.com" />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-sm font-medium text-neutral-700">Product Interest & Quantity</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="I am interested in..." />
            </div>
            <div className="sm:col-span-2 mt-2">
              <button type="button" className="w-full bg-stone-900 hover:bg-stone-800 text-white font-bold py-4 rounded-xl transition-colors">
                Submit Inquiry
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-neutral-950 text-neutral-400 py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-stone-800 text-white rounded flex items-center justify-center overflow-hidden">
                <DelvinoLogo className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-white">DELVINO</h2>
            </div>
            <p className="max-w-md mb-8">
              Delvino Imports and Exports Pvt Ltd.<br />
              Director: Ramakrishna RP
            </p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 shrink-0 text-amber-600" />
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
            <h3 className="text-xl font-bold text-white mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-600" />
                <div>
                  <p>+91 9701043337</p>
                  <p>+91 7416746043</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-600" />
                <a href="mailto:delvinoindia@gmail.com" className="hover:text-amber-500 transition">delvinoindia@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
