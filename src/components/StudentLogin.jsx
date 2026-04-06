import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

const StudentLogin = ({ onLoginSuccess }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  const [fullName, setFullName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [cnic, setCnic] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignup) {
        const { data: masterData, error: masterError } = await supabase
          .from('students_master')
          .select('*')
          .eq('roll_number', rollNumber)
          .eq('cnic', cnic)
          .single();

        if (masterError || !masterData) {
          throw new Error("Student record not found in the master list. Please contact administration.");
        }

        const { error: signUpError } = await supabase
          .from('profiles')
          .insert([{ 
            full_name: fullName, 
            roll_number: rollNumber, 
            cnic: cnic, 
            role: 'student',
            password: password 
          }]);

        if (signUpError) throw signUpError;
        
        setFullName('');
        setRollNumber('');
        setCnic('');
        setPassword('');
        
        setShowModal(true);
        setIsSignup(false);
      } else {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('roll_number', rollNumber)
          .eq('password', password)
          .single();

        if (error || !data) throw new Error("Invalid Roll Number or Password!");
        onLoginSuccess(data);
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex-grow flex items-center justify-center py-12 px-4 bg-white relative">
      
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-2xl border-2 border-[#0057a8] animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 font-bold">✓</div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">Success!</h3>
            <p className="text-gray-500 text-sm mb-8 font-medium">Your account has been registered successfully. You can now log in to the portal.</p>
            <button 
              onClick={() => setShowModal(false)}
              className="w-full py-4 bg-[#0057a8] text-white rounded-2xl font-black text-sm shadow-xl active:scale-95 transition-all"
            >
              Continue to Login
            </button>
          </div>
        </div>
      )}

      <div className="bg-white w-full max-w-[480px] rounded-[2.5rem] border-2 border-[#0057a8] shadow-2xl p-10">
        <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 bg-[#0057a8] rounded-2xl flex items-center justify-center text-white text-2xl mb-4 shadow-lg tracking-normal">🎓</div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Student Portal</h2>
            <p className="text-[#0057a8] text-[10px] font-bold uppercase tracking-widest mt-1">Saylani Mass IT Training</p>
        </div>

        <div className="bg-gray-100 p-1.5 rounded-2xl flex mb-8 border border-gray-200/50">
            <button type="button" onClick={() => setIsSignup(false)} className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all ${!isSignup ? 'bg-[#0057a8] text-white shadow-md' : 'text-gray-400'}`}>Login</button>
            <button type="button" onClick={() => setIsSignup(true)} className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all ${isSignup ? 'bg-[#0057a8] text-white shadow-md' : 'text-gray-400'}`}>Sign Up</button>
        </div>

        <form className="space-y-5" onSubmit={handleAuth} autoComplete="off">
            {isSignup && (
                <div className="space-y-1.5">
                    <label className="text-[11px] font-black text-gray-500 uppercase ml-1 tracking-wider">Full Name</label>
                    <input type="text" name="fullName" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Dua Khan" className="w-full px-6 py-3.5 rounded-2xl border border-gray-200 focus:border-[#0057a8] outline-none text-sm font-medium transition-colors" />
                </div>
            )}

            <div className="space-y-1.5">
                <label className="text-[11px] font-black text-gray-500 uppercase ml-1 tracking-wider">Roll Number</label>
                <input type="text" name="rollNumber" required value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} placeholder="SMIT-1001" className="w-full px-6 py-3.5 rounded-2xl border border-gray-200 focus:border-[#0057a8] outline-none text-sm font-medium transition-colors" />
            </div>

            <div className="space-y-1.5">
                <label className="text-[11px] font-black text-gray-500 uppercase ml-1 tracking-wider">Password</label>
                <input type="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="minhal0123@" className="w-full px-6 py-3.5 rounded-2xl border border-gray-200 focus:border-[#0057a8] outline-none text-sm font-medium transition-colors" />
            </div>

            {isSignup && (
                <div className="space-y-1.5">
                    <label className="text-[11px] font-black text-gray-500 uppercase ml-1 tracking-wider">CNIC Number</label>
                    <input type="text" name="cnic" required value={cnic} onChange={(e) => setCnic(e.target.value)} placeholder="XXXXX-XXXXXXX-X" className="w-full px-6 py-3.5 rounded-2xl border border-gray-200 focus:border-[#0057a8] outline-none text-sm font-medium transition-colors" />
                </div>
            )}

            <button disabled={loading} className="w-full py-4 bg-[#0057a8] text-white rounded-2xl font-black text-sm shadow-xl hover:bg-[#004a8f] transition-all mt-6 active:scale-95 disabled:bg-gray-400">
                {loading ? 'Processing...' : (isSignup ? 'Create Account' : 'Login to Dashboard')}
            </button>
        </form>
      </div>
    </div>
  );
};

export default StudentLogin;