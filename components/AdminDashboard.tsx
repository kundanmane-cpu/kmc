
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Trash2, Calendar, Instagram, User, Search, RefreshCcw } from 'lucide-react';

interface Submission extends AuditFormData {
  id: number;
  timestamp: string;
  status: string;
}

import { AuditFormData } from '../types';

const AdminDashboard: React.FC = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const loadSubmissions = () => {
    const data = JSON.parse(localStorage.getItem('thrivex_submissions') || '[]');
    setSubmissions(data);
  };

  useEffect(() => {
    loadSubmissions();
    window.addEventListener('storage_update', loadSubmissions);
    return () => window.removeEventListener('storage_update', loadSubmissions);
  }, []);

  const deleteSubmission = (id: number) => {
    const updated = submissions.filter(s => s.id !== id);
    localStorage.setItem('thrivex_submissions', JSON.stringify(updated));
    setSubmissions(updated);
  };

  const clearAll = () => {
    if (confirm('Are you sure you want to wipe all submission data?')) {
      localStorage.removeItem('thrivex_submissions');
      setSubmissions([]);
    }
  };

  const filteredSubmissions = submissions.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.instagramHandle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-24 bg-slate-950 border-t border-white/5" id="dashboard">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 rounded-lg bg-purple-600/20 text-purple-400">
                <Database className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold font-heading text-white">Submissions Hub</h2>
            </div>
            <p className="text-slate-400">Real-time leads generated through the Audit Form.</p>
          </div>

          <div className="flex items-center space-x-4 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search leads..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>
            <button 
              onClick={clearAll}
              className="p-2.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all"
              title="Clear All Data"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button 
              onClick={loadSubmissions}
              className="p-2.5 rounded-xl bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 transition-all"
            >
              <RefreshCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {filteredSubmissions.length === 0 ? (
          <div className="glass rounded-[32px] p-20 text-center border-dashed border-2 border-white/5">
            <Database className="w-16 h-16 text-slate-700 mx-auto mb-6 opacity-20" />
            <h3 className="text-xl font-bold text-slate-500">No submissions found</h3>
            <p className="text-slate-600 mt-2">New leads will appear here automatically.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredSubmissions.map((sub) => (
                <motion.div
                  key={sub.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass p-6 rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4">
                    <button 
                      onClick={() => deleteSubmission(sub.id)}
                      className="text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                      {sub.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">{sub.name}</h4>
                      <div className="flex items-center space-x-2 text-purple-400 text-sm font-medium">
                        <Instagram className="w-3 h-3" />
                        <span>{sub.instagramHandle}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1 font-bold">Niche</span>
                      <span className="text-slate-200">{sub.niche}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-[10px] uppercase tracking-widest text-slate-500 block mb-1 font-bold">90-Day Goal</span>
                      <p className="text-slate-400 italic line-clamp-3">"{sub.goal}"</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{sub.timestamp}</span>
                    </div>
                    <div className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                      Active Lead
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <div className="px-6 py-3 rounded-full glass border border-white/10 flex items-center space-x-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-white leading-none">{submissions.length}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Total Leads</div>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400 leading-none">
                {submissions.filter(s => s.status === 'pending').length}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">To Audit</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
