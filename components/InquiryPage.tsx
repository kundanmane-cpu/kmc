
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Send, 
  CheckCircle2, 
  Instagram, 
  Mail, 
  User, 
  MessageSquare, 
  Sparkles,
  Zap,
  ShieldCheck,
  Phone
} from 'lucide-react';
import { PRICING_PLANS } from '../constants';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxzJsciFHawdlOLRWcKY6ezJ5wuy9BO8hFZsih-CavLgIYvmBS1crSROIkKgoLFHKAP/exec';

interface InquiryPageProps {
  onBack: () => void;
  initialPlan: string | null;
}

const InquiryPage: React.FC<InquiryPageProps> = ({ onBack, initialPlan }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    handle: '',
    plan: initialPlan || PRICING_PLANS[1].name,
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const searchParams = new URLSearchParams();
      searchParams.append('name', formData.name);
      searchParams.append('email', formData.email);
      searchParams.append('phoneNumber', formData.phoneNumber);
      searchParams.append('instagramHandle', formData.handle);
      searchParams.append('niche', `Selected Plan: ${formData.plan}`);
      searchParams.append('goal', formData.message);

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: searchParams
      });

      setSuccess(true);
      
      const existing = JSON.parse(localStorage.getItem('thrivex_submissions') || '[]');
      const newEntry = {
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        instagramHandle: formData.handle,
        niche: `Plan: ${formData.plan}`,
        goal: formData.message,
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
        status: 'pending'
      };
      localStorage.setItem('thrivex_submissions', JSON.stringify([newEntry, ...existing]));
    } catch (err) {
      console.error('Submission error:', err);
      alert('There was an error syncing with our systems. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full"></div>

      <motion.button 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center space-x-2 text-slate-400 hover:text-white transition-colors group z-20"
      >
        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-all">
          <ArrowLeft className="w-5 h-5" />
        </div>
        <span className="font-bold text-sm tracking-widest uppercase">Go Back</span>
      </motion.button>

      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-5 gap-12 items-center relative z-10">
        {/* Left Info Column */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center mb-6 border border-purple-500/20">
              <Zap className="w-6 h-6" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold font-heading mb-6 tracking-tight leading-none">
              Start Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Growth Engine</span>
            </h1>
            <p className="text-slate-400 text-lg">
              Submit your inquiry and our strategy team will reach out within 24 hours to begin your onboarding.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              { icon: <ShieldCheck className="w-5 h-5 text-blue-400" />, text: "Direct communication with founders" },
              { icon: <Sparkles className="w-5 h-5 text-pink-400" />, text: "Custom growth roadmap included" },
              { icon: <Instagram className="w-5 h-5 text-purple-400" />, text: "Organic strategy focused" }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-center space-x-3 text-sm text-slate-300 font-medium"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">{item.icon}</div>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass p-12 rounded-[40px] border border-white/10 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mx-auto mb-8 border border-green-500/30">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold mb-4 font-heading">Mission Received.</h2>
                <p className="text-slate-400 mb-8">
                  Your inquiry has been transmitted to our strategy hub. We'll be in touch soon.
                </p>
                <button 
                  onClick={onBack}
                  className="px-8 py-4 bg-white text-slate-950 font-bold rounded-2xl hover:bg-slate-200 transition-all"
                >
                  Return to Landing
                </button>
              </motion.div>
            ) : (
              <motion.form 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="glass p-8 lg:p-12 rounded-[40px] border border-white/10 space-y-6 shadow-2xl"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input 
                        required
                        type="text"
                        placeholder="Full Name"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-purple-500/50 transition-all text-white"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input 
                        required
                        type="email"
                        placeholder="email@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-purple-500/50 transition-all text-white"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input 
                        required
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-purple-500/50 transition-all text-white"
                        value={formData.phoneNumber}
                        onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">IG Handle</label>
                    <div className="relative">
                      <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input 
                        required
                        type="text"
                        placeholder="@username"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-purple-500/50 transition-all text-white"
                        value={formData.handle}
                        onChange={e => setFormData({...formData, handle: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Select Plan</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 focus:outline-none focus:border-purple-500/50 transition-all text-white appearance-none cursor-pointer"
                    value={formData.plan}
                    onChange={e => setFormData({...formData, plan: e.target.value})}
                  >
                    {PRICING_PLANS.map(p => (
                      <option key={p.name} value={p.name} className="bg-slate-900">{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Tell us about your project</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-5 w-4 h-4 text-slate-500" />
                    <textarea 
                      required
                      rows={4}
                      placeholder="What are your goals for the next 3 months?"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-purple-500/50 transition-all text-white resize-none"
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className="w-full py-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-purple-500/20 flex items-center justify-center space-x-3 group relative overflow-hidden"
                >
                  <span className="relative z-10">{loading ? 'Transmitting...' : 'Send Inquiry'}</span>
                  {!loading && <Send className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />}
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default InquiryPage;
