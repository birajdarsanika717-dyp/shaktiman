/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Calendar, 
  Clock, 
  ChevronRight, 
  Star, 
  MessageSquare, 
  FileText, 
  CreditCard,
  Menu,
  X,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CA, Consultation } from './types';

const Navbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-bottom border-zinc-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900">TaxBuddy<span className="text-emerald-600">.in</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => setActiveTab('home')} className={`text-sm font-medium ${activeTab === 'home' ? 'text-emerald-600' : 'text-zinc-600 hover:text-zinc-900'}`}>Home</button>
            <button onClick={() => setActiveTab('marketplace')} className={`text-sm font-medium ${activeTab === 'marketplace' ? 'text-emerald-600' : 'text-zinc-600 hover:text-zinc-900'}`}>Find a CA</button>
            <button onClick={() => setActiveTab('dashboard')} className={`text-sm font-medium ${activeTab === 'dashboard' ? 'text-emerald-600' : 'text-zinc-600 hover:text-zinc-900'}`}>My Dashboard</button>
            <button className="bg-zinc-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors">Get Started</button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-zinc-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-zinc-100 px-4 py-4 space-y-4"
          >
            <button onClick={() => { setActiveTab('home'); setIsOpen(false); }} className="block w-full text-left text-zinc-600 font-medium">Home</button>
            <button onClick={() => { setActiveTab('marketplace'); setIsOpen(false); }} className="block w-full text-left text-zinc-600 font-medium">Find a CA</button>
            <button onClick={() => { setActiveTab('dashboard'); setIsOpen(false); }} className="block w-full text-left text-zinc-600 font-medium">My Dashboard</button>
            <button className="w-full bg-zinc-900 text-white px-5 py-3 rounded-xl text-sm font-medium">Get Started</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onExplore }: { onExplore: () => void }) => (
  <section className="pt-32 pb-20 px-4">
    <div className="max-w-7xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-6">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Trusted by 10,000+ Indian Taxpayers
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 tracking-tight mb-6 leading-[1.1]">
          Expert CA Advice,<br />
          <span className="text-emerald-600">Without the Premium Price.</span>
        </h1>
        <p className="text-lg text-zinc-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Stop struggling with complex tax laws alone. Connect with verified Chartered Accountants starting at just ₹499. Year-round support for ITR, GST, and Audits.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onExplore}
            className="w-full sm:w-auto bg-emerald-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 group"
          >
            Book a CA Consultation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto bg-white text-zinc-900 border border-zinc-200 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-zinc-50 transition-all">
            View Pricing Plans
          </button>
        </div>
      </motion.div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        {[
          { icon: ShieldCheck, title: "Verified CAs", desc: "Every professional is manually vetted for credentials and experience." },
          { icon: Clock, title: "24/7 Support", desc: "Year-round subscription for all your financial and tax queries." },
          { icon: CreditCard, title: "Fixed Pricing", desc: "No hidden fees. Transparent pricing that fits every pocket." }
        ].map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100"
          >
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
              <feature.icon className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3">{feature.title}</h3>
            <p className="text-zinc-600 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Marketplace = ({ onBook }: { onBook: (ca: CA) => void }) => {
  const [cas, setCas] = useState<CA[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/cas')
      .then(res => res.json())
      .then(data => {
        setCas(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="pt-32 text-center">Loading experts...</div>;

  return (
    <section className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-zinc-900 mb-4">Verified Experts</h2>
        <p className="text-zinc-600">Choose from our panel of top Chartered Accountants across India.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cas.map((ca) => (
          <motion.div 
            key={ca.id}
            whileHover={{ y: -5 }}
            className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all"
          >
            <img src={ca.image} alt={ca.name} className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-zinc-900">{ca.name}</h3>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-semibold">{ca.rating}</span>
                </div>
              </div>
              <p className="text-sm text-zinc-500 mb-4">{ca.specialization}</p>
              <div className="flex items-center gap-4 text-xs text-zinc-400 mb-6">
                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {ca.experience}y Exp</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Verified</span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                <div>
                  <span className="text-xs text-zinc-400 block">Consultation</span>
                  <span className="text-lg font-bold text-zinc-900">₹{ca.price}</span>
                </div>
                <button 
                  onClick={() => onBook(ca)}
                  className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Dashboard = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const userId = 1; // Mock user ID

  useEffect(() => {
    fetch(`/api/consultations/${userId}`)
      .then(res => res.json())
      .then(setConsultations);
  }, []);

  return (
    <section className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm">
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Upcoming Consultations</h2>
            {consultations.length > 0 ? (
              <div className="space-y-4">
                {consultations.map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-4 rounded-2xl bg-zinc-50 border border-zinc-100">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-zinc-900">{c.ca_name}</h4>
                        <p className="text-sm text-zinc-500">{c.specialization} • {c.date}</p>
                      </div>
                    </div>
                    <button className="text-emerald-600 text-sm font-semibold hover:underline">Join Call</button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-zinc-300" />
                </div>
                <p className="text-zinc-500">No upcoming consultations. Book your first one today!</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-zinc-900">Tax Documents</h3>
              </div>
              <p className="text-sm text-zinc-500 mb-6">Upload your Form-16, Bank Statements, or GST records for CA review.</p>
              <button className="w-full py-3 rounded-xl border-2 border-dashed border-zinc-200 text-zinc-400 text-sm font-medium hover:border-emerald-600 hover:text-emerald-600 transition-all">
                + Upload Document
              </button>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-zinc-900">Quick AI Help</h3>
              </div>
              <p className="text-sm text-zinc-500 mb-6">Ask our AI assistant basic tax questions before your CA call.</p>
              <button className="w-full py-3 rounded-xl bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-all">
                Chat with Assistant
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-emerald-900 text-white p-8 rounded-3xl shadow-xl shadow-emerald-900/20 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Pro Subscription</h3>
              <p className="text-emerald-100/80 text-sm mb-6">Year-round tax support & audit protection for your business.</p>
              <div className="text-3xl font-bold mb-8">₹2,999<span className="text-sm font-normal text-emerald-100/60">/year</span></div>
              <button className="w-full bg-white text-emerald-900 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
                Upgrade Now
              </button>
            </div>
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-800/50 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
            <h3 className="font-bold text-zinc-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { label: "ITR-1 Filed", date: "2 days ago", status: "Success" },
                { label: "Document Verified", date: "1 week ago", status: "Verified" }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <div>
                    <div className="font-medium text-zinc-900">{item.label}</div>
                    <div className="text-zinc-400 text-xs">{item.date}</div>
                  </div>
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-md uppercase tracking-wider">{item.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const handleBook = async (ca: CA) => {
    const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const res = await fetch('/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 1, caId: ca.id, date })
    });
    if (res.ok) {
      alert(`Consultation booked with ${ca.name} for ${date}!`);
      setActiveTab('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main>
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onExplore={() => setActiveTab('marketplace')} />
            </motion.div>
          )}

          {activeTab === 'marketplace' && (
            <motion.div
              key="marketplace"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Marketplace onBook={handleBook} />
            </motion.div>
          )}

          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Dashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-zinc-50 border-t border-zinc-100 py-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-zinc-900">TaxBuddy<span className="text-emerald-600">.in</span></span>
            </div>
            <p className="text-zinc-500 max-w-sm mb-6">
              Making professional financial advice accessible to every Indian taxpayer. Verified CAs, transparent pricing, and year-round support.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-10 h-10 bg-white border border-zinc-200 rounded-xl flex items-center justify-center text-zinc-400 hover:text-emerald-600 cursor-pointer transition-colors">
                <Users className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-white border border-zinc-200 rounded-xl flex items-center justify-center text-zinc-400 hover:text-emerald-600 cursor-pointer transition-colors">
                <MessageSquare className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-zinc-900 mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li className="hover:text-emerald-600 cursor-pointer">Income Tax Filing</li>
              <li className="hover:text-emerald-600 cursor-pointer">GST Registration</li>
              <li className="hover:text-emerald-600 cursor-pointer">Corporate Audit</li>
              <li className="hover:text-emerald-600 cursor-pointer">NRI Taxation</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-zinc-900 mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li className="hover:text-emerald-600 cursor-pointer">About Us</li>
              <li className="hover:text-emerald-600 cursor-pointer">Careers</li>
              <li className="hover:text-emerald-600 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-emerald-600 cursor-pointer">Contact</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-400">© 2024 TaxBuddy India. All rights reserved.</p>
          <div className="flex gap-8 text-xs text-zinc-400">
            <span className="hover:text-zinc-600 cursor-pointer">Terms of Service</span>
            <span className="hover:text-zinc-600 cursor-pointer">Cookie Policy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
