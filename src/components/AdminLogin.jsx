import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { ShieldCheck, Lock, User } from 'lucide-react';

const AdminLogin = ({ onLoginSuccess }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .eq('username', credentials.username)
      .eq('password', credentials.password)
      .single();

    if (error || !data) {
      setError('Invalid Admin Credentials');
    } else {
      onLoginSuccess(data);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 font-sans">
      <div className="bg-white w-full max-w-md p-10 rounded-[3rem] shadow-[0_20px_50px_rgba(0,87,168,0.1)] border-2 border-slate-50 text-center relative overflow-hidden">
        
        <div className="absolute top-0 left-0 w-full h-2 bg-[#0057a8]"></div>

        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-[#0057a8] rounded-[2rem] mb-6 shadow-inner">
          <ShieldCheck size={40} />
        </div>
        
        <h2 className="text-3xl font-black text-slate-800 mb-2 uppercase tracking-tighter">Admin Panel</h2>
        <p className="text-slate-400 text-[11px] mb-10 font-bold uppercase tracking-[0.2em]">Secure Authority Access</p>
        
        <form onSubmit={handleLogin} className="space-y-6 text-left">
          {/* Username Field with your placeholder */}
          <div className="relative group">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-5 mb-2 block tracking-widest">Administrator ID</label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#0057a8] transition-colors">
                <User size={18} />
              </span>
              <input 
                type="text" 
                required 
                placeholder="anam-rasheed" 
                className="w-full pl-14 p-5 bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] outline-none focus:border-[#0057a8] focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all font-bold text-slate-700 placeholder:text-slate-300 placeholder:font-medium"
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              />
            </div>
          </div>

          {/* Password Field with your placeholder */}
          <div className="relative group">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-5 mb-2 block tracking-widest">Access Key</label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#0057a8] transition-colors">
                <Lock size={18} />
              </span>
              <input 
                type="password" 
                required 
                placeholder="anam0123@" 
                className="w-full pl-14 p-5 bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] outline-none focus:border-[#0057a8] focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all font-bold text-slate-700 placeholder:text-slate-300"
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-lg animate-pulse">
              <p className="text-red-600 text-[11px] font-black text-center uppercase tracking-tighter">{error}</p>
            </div>
          )}

          <button className="w-full py-5 bg-[#0057a8] text-white rounded-[1.5rem] font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-100 hover:bg-blue-800 hover:shadow-blue-200 active:scale-95 transition-all mt-4 flex items-center justify-center gap-3">
            Authorize & Login
          </button>
        </form>
        
        <p className="mt-8 text-[10px] text-slate-300 font-bold uppercase tracking-widest">
          Authorized Personnel Only
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;