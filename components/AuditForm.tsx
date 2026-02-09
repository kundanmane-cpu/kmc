
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Sparkles, Instagram, Target, User, AlertCircle } from 'lucide-react';
import { AuditFormData } from '../types';

// UPDATED: The new /exec URL provided for the Google Sheet
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxzJsciFHawdlOLRWcKY6ezJ5wuy9BO8hFZsih-CavLgIYvmBS1crSROIkKgoLFHKAP/exec';

const AuditForm: React.FC = () => {
  const [formData, setFormData] = useState<AuditFormData>({
    name: '',
    instagramHandle: '',
    niche: '',
    goal: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      // Using URLSearchParams creates a "Simple Request" (application/x-www-form-urlencoded)
      // This is the most reliable way to send data to Google Apps Script as it avoids CORS preflight blocks.
      const searchParams = new URLSearchParams();
      searchParams.append('name', formData.name);
      searchParams.append('instagramHandle', formData.instagramHandle);
      searchParams.append('niche', formData.niche);
      searchParams.append('goal', formData.goal);

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Essential for Google Apps Script redirects
        body: searchParams
      });

      // With no-cors, we can't read the response, but if fetch doesn't throw, 
      // the data has been sent to the Google gateway.
      setLoading(false);
      setSubmitted(true);
    } catch (err) {
      console.error('Submission error:', err);
      setError('Connection interrupted. Please ensure your script is deployed for "Anyone" and try again.');
      setLoading(false);
    }
  };

  const inputFields = [
    { label: 'Full Name', key: 'name', icon: <User className="w-4 h-4" />, placeholder: 'Jane Doe' },
    { label: 'Instagram Handle', key: 'instagramHandle', icon: <Instagram className="w-4 h-4" />, placeholder: '@username' },
    { label: 'Your Niche', key: 'niche', icon: <Target className="w-4 h-4" />, placeholder: 'e.g. SaaS, Fitness' }
  ];

  return (
    <div className="py-24 bg-slate-950 relative overflow-hidden" id="audit">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto glass rounded-[40px] border border-white/10 overflow-hidden flex flex-col md:flex-row shadow-[0_0_100px_rgba(0,0,0,0.5)]">
          <div className="md:w-2/5 p-12 bg-gradient-to-br from-purple-600 via-indigo-700 to-blue-800 text-white flex flex-col justify-between relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
              <div className="absolute rotate-12 scale-150 top-0 left-0">
                <Instagram className="w-64 h-64 text-white" />
              </div>
            </div>
            
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-heading leading-tight">Get a Free <br/>Social Audit</h2>
                <p className="text-purple-100/80 mb-8 text-lg">
                  We'll analyze your profile and sync your results directly to our growth system.
                </p>
                <ul className="space-y-6">
                  {["Bio Optimization", "Hook Analysis", "Growth Roadmap"].map((item, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center space-x-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-green-400/20 text-green-300 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
            
            <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-8">
              <div className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-60">ThriveX Systems</div>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            </div>
          </div>

          <div className="md:w-3/5 p-8 lg:p-16 bg-slate-900/40 backdrop-blur-xl relative">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="h-full flex flex-col items-center justify-center text-center"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 10 }}
                    className="w-24 h-24 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mb-8 border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.2)]"
                  >
                    <CheckCircle2 className="w-12 h-12" />
                  </motion.div>
                  <h3 className="text-4xl font-bold mb-4 font-heading text-white">Sync Complete!</h3>
                  <p className="text-slate-400 text-lg mb-8 max-w-sm">
                    Awesome, {formData.name}! Your request has been transmitted successfully. Our growth team will reach out with your audit soon.
                  </p>
                  <button 
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', instagramHandle: '', niche: '', goal: '' });
                    }}
                    className="px-8 py-4 glass text-purple-400 font-bold rounded-2xl hover:bg-white/5 transition-all border border-purple-500/30"
                  >
                    Submit Another Request
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit} 
                  className="space-y-8"
                >
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center space-x-3"
                    >
                      <AlertCircle className="w-5 h-5" />
                      <span>{error}</span>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {inputFields.slice(0, 2).map((field) => (
                      <div key={field.key} className="relative">
                        <label className={`block text-xs font-bold uppercase tracking-widest mb-3 transition-colors ${focusedField === field.key ? 'text-purple-400' : 'text-slate-500'}`}>
                          {field.label}
                        </label>
                        <div className={`relative transition-all duration-300 ${focusedField === field.key ? 'scale-[1.02]' : ''}`}>
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                            {field.icon}
                          </div>
                          <input 
                            required
                            type="text"
                            onFocus={() => setFocusedField(field.key)}
                            onBlur={() => setFocusedField(null)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-5 py-4 text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all shadow-inner"
                            placeholder={field.placeholder}
                            value={(formData as any)[field.key]}
                            onChange={e => setFormData({...formData, [field.key]: e.target.value})}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="relative">
                    <label className={`block text-xs font-bold uppercase tracking-widest mb-3 transition-colors ${focusedField === 'niche' ? 'text-purple-400' : 'text-slate-500'}`}>
                      Target Niche
                    </label>
                    <div className={`relative transition-all duration-300 ${focusedField === 'niche' ? 'scale-[1.01]' : ''}`}>
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                        <Target className="w-4 h-4" />
                      </div>
                      <input 
                        required
                        type="text"
                        onFocus={() => setFocusedField('niche')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-5 py-4 text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all shadow-inner"
                        placeholder="e.g. Real Estate, Fitness Coach"
                        value={formData.niche}
                        onChange={e => setFormData({...formData, niche: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className={`block text-xs font-bold uppercase tracking-widest mb-3 transition-colors ${focusedField === 'goal' ? 'text-purple-400' : 'text-slate-500'}`}>
                      Main Goal for Next 90 Days
                    </label>
                    <textarea 
                      required
                      rows={4}
                      onFocus={() => setFocusedField('goal')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all resize-none shadow-inner"
                      placeholder="Tell us what you want to achieve..."
                      value={formData.goal}
                      onChange={e => setFormData({...formData, goal: e.target.value})}
                    ></textarea>
                  </div>

                  <motion.button 
                    disabled={loading}
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-5 bg-white text-slate-950 font-bold rounded-2xl hover:bg-purple-100 transition-all flex items-center justify-center space-x-3 disabled:opacity-50 relative overflow-hidden group shadow-2xl"
                  >
                    {loading ? (
                      <div className="w-6 h-6 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span className="relative z-10 text-lg">Secure Free Audit</span>
                        <Send className="w-5 h-5 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </motion.button>
                  <p className="text-center text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mt-4">
                    Encrypted Direct Submission Secure Link
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditForm;
