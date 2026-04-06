import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const StudentDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('courses');
  // Updated leaveData to include name
  const [leaveData, setLeaveData] = useState({ reason: '', startDate: '', endDate: '' });
  const [leavesList, setLeavesList] = useState([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [statusModal, setStatusModal] = useState({ show: false, message: '', isError: false });

  const [applyData, setApplyData] = useState({
    fatherName: '', phone: '', qualification: ''
  });

  const dummyUser = { full_name: "Dua Khan", roll_number: "SMIT-1001", id: 'user_01' };
  const currentUser = user || dummyUser;

  useEffect(() => {
    const fetchLeaves = async () => {
      const { data, error } = await supabase
        .from('leaves')
        .select('*')
        .eq('user_id', currentUser.id)
        .order('created_at', { ascending: false });
      if (!error && data) setLeavesList(data);
    };
    fetchLeaves();
  }, [currentUser.id]);

  const courses = [
    { id: 1, name: 'Web Development', desc: 'Learn HTML, CSS, JavaScript, React and Node.js', duration: '6 Months', status: 'Open' },
    { id: 2, name: 'Mobile App Development', desc: 'Build iOS and Android apps with React Native', duration: '6 Months', status: 'Open' },
    { id: 3, name: 'Python Programming', desc: 'Master Python for data science and automation', duration: '4 Months', status: 'Closed' },
    { id: 4, name: 'Graphic Design', desc: 'Adobe Photoshop, Illustrator, and UI/UX fundamentals', duration: '3 Months', status: 'Open' },
    { id: 5, name: 'Digital Marketing', desc: 'SEO, Social Media Marketing, Google Ads', duration: '3 Months', status: 'Closed' },
    { id: 6, name: 'Data Science', desc: 'Statistics, ML, Python, and data visualization', duration: '6 Months', status: 'Open' },
  ];

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase
      .from('applications') 
      .insert([{
          full_name: currentUser.full_name, 
          roll_no: currentUser.roll_number,
          father_name: applyData.fatherName,
          phone: applyData.phone,
          qualification: applyData.qualification,
          course_name: selectedCourse?.name,
          user_id: currentUser.id,
          status: 'pending'
      }]);

    if (error) {
      setStatusModal({ show: true, message: "Error: " + error.message, isError: true });
    } else {
      setIsModalOpen(false);
      setStatusModal({ show: true, message: "Application Submitted Successfully!", isError: false });
    }
  };

  // Updated Leave Submit Function
  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    const { data: newLeave, error } = await supabase
      .from('leaves')
      .insert([{ 
        student_name: currentUser.full_name, // Save student name here
        reason: leaveData.reason, 
        start_date: leaveData.startDate, 
        end_date: leaveData.endDate, 
        status: 'Pending',
        user_id: currentUser.id 
      }])
      .select();
    
    if (error) {
      setStatusModal({ show: true, message: "Leave submission failed!", isError: true });
    } else if (newLeave) {
      setLeavesList(prev => [newLeave[0], ...prev]);
      setStatusModal({ show: true, message: "Leave Request Sent!", isError: false });
      setLeaveData({ reason: '', startDate: '', endDate: '' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8 font-sans">
      
      {statusModal.show && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-[2.5rem] max-w-sm w-full text-center shadow-2xl border-2 border-slate-50">
            <h3 className={`text-2xl font-black mb-2 ${statusModal.isError ? 'text-red-600' : 'text-emerald-600'}`}>
              {statusModal.isError ? 'System Alert' : 'Success'}
            </h3>
            <p className="text-slate-500 mb-8 font-medium">{statusModal.message}</p>
            <button 
              onClick={() => setStatusModal({ show: false, message: '', isError: false })}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[#0057a8] transition-all"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      <div className="max-w-[1400px] mx-auto bg-white p-6 md:p-10 rounded-[2.5rem] shadow-2xl border border-slate-100">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12 border-b border-slate-100 pb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Student Portal</h1>
            <p className="text-[#0057a8] font-bold text-xs uppercase px-3 py-1 bg-blue-50 rounded-lg inline-block mt-2">
               {currentUser.full_name} | {currentUser.roll_number}
            </p>
          </div>
          <nav className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-full border border-slate-200">
            <button onClick={() => setActiveTab('courses')} className={`px-8 py-3 rounded-full font-black text-[11px] uppercase transition-all ${activeTab === 'courses' ? 'bg-[#0057a8] text-white shadow-md' : 'text-slate-400'}`}>Courses</button>
            <button onClick={() => setActiveTab('leaves')} className={`px-8 py-3 rounded-full font-black text-[11px] uppercase transition-all ${activeTab === 'leaves' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400'}`}>Leaves</button>
            <button onClick={onLogout} className="px-5 text-[11px] font-black text-red-500 uppercase">Logout</button>
          </nav>
        </header>

        <main>
          {activeTab === 'courses' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map(course => (
                <div key={course.id} className="bg-white p-7 rounded-[2.5rem] border-2 border-slate-50 hover:border-blue-100 shadow-sm transition-all group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-3xl p-3 bg-slate-50 rounded-2xl group-hover:bg-[#0057a8] group-hover:text-white transition-colors text-slate-300">📖</div>
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${course.status === 'Open' ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-white'}`}>{course.status}</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-800 mb-2">{course.name}</h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-2">{course.desc}</p>
                  <p className="text-slate-400 text-xs font-bold mb-8 italic">🕒 Duration: {course.duration}</p>
                  <button onClick={() => {setSelectedCourse(course); setIsModalOpen(true);}} disabled={course.status === 'Closed'} className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${course.status === 'Open' ? 'bg-[#0057a8] text-white hover:bg-emerald-600' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
                    {course.status === 'Open' ? 'Apply Now' : 'Closed'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'leaves' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5 bg-blue-50/30 p-8 rounded-[3rem] border-2 border-blue-100/50 shadow-inner">
                <h3 className="text-xl font-black text-slate-900 mb-8 tracking-tighter">Request Leave</h3>
                <form className="space-y-5" onSubmit={handleLeaveSubmit}>
                  {/* Added Name Input */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Student Name</label>
                    <input 
                      type="text" 
                      disabled 
                      className="w-full p-5 bg-slate-100 border-2 border-blue-50 rounded-2xl text-sm font-bold text-slate-500 cursor-not-allowed" 
                      value={currentUser.full_name} 
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Reason</label>
                    <input type="text" required placeholder="Reason for leave" className="w-full p-5 bg-white border-2 border-blue-50 rounded-2xl text-sm outline-none focus:border-[#0057a8]" value={leaveData.reason} onChange={(e) => setLeaveData({...leaveData, reason: e.target.value})} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input type="date" required className="w-full p-5 bg-white border-2 border-blue-50 rounded-2xl text-sm outline-none" value={leaveData.startDate} onChange={(e) => setLeaveData({...leaveData, startDate: e.target.value})} />
                    <input type="date" required className="w-full p-5 bg-white border-2 border-blue-50 rounded-2xl text-sm outline-none" value={leaveData.endDate} onChange={(e) => setLeaveData({...leaveData, endDate: e.target.value})} />
                  </div>
                  <button type="submit" className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-emerald-600 transition-all">Submit Request</button>
                </form>
              </div>
              
              <div className="lg:col-span-7 bg-white p-8 rounded-[3rem] border-2 border-slate-50 shadow-sm overflow-hidden">
                <h3 className="text-xl font-black text-slate-900 mb-8 tracking-tighter">History ({leavesList.length})</h3>
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                  {leavesList.map(item => (
                    <div key={item.id} className="p-6 border-2 border-blue-50 rounded-[1.8rem] flex justify-between items-center bg-white shadow-sm">
                      <div><p className="font-black text-slate-800 text-lg">{item.reason}</p><p className="text-[11px] text-blue-500 font-bold uppercase mt-1">📅 {item.start_date} - {item.end_date}</p></div>
                      <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase ${item.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[3.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-[#0057a8] p-8 text-white flex justify-between items-center">
              <h2 className="text-xl font-black uppercase tracking-tighter">Apply: {selectedCourse?.name}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-xl hover:opacity-50 transition-all">✕</button>
            </div>
            <form className="p-10 space-y-5" onSubmit={handleApplySubmit}>
              <div className="flex gap-4 mb-2">
                <div className="flex-1 p-5 bg-slate-100 rounded-2xl border-2 border-slate-200">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Student Name</p>
                  <p className="text-sm font-black text-slate-600">{currentUser.full_name}</p>
                </div>
                <div className="flex-1 p-5 bg-slate-100 rounded-2xl border-2 border-slate-200">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Roll Number</p>
                  <p className="text-sm font-black text-slate-600">{currentUser.roll_number}</p>
                </div>
              </div>

              <input type="text" required value={applyData.fatherName} onChange={(e) => setApplyData({...applyData, fatherName: e.target.value})} placeholder="Father's Name" className="w-full p-5 border-2 border-slate-100 rounded-2xl text-sm outline-none focus:border-emerald-400 transition-all" />
              <input type="tel" required value={applyData.phone} onChange={(e) => setApplyData({...applyData, phone: e.target.value})} placeholder="Phone (e.g. 03001234567)" className="w-full p-5 border-2 border-slate-100 rounded-2xl text-sm outline-none focus:border-emerald-400 transition-all" />
              
              <select required value={applyData.qualification} onChange={(e) => setApplyData({...applyData, qualification: e.target.value})} className="w-full p-5 border-2 border-slate-100 rounded-2xl text-sm bg-white outline-none focus:border-emerald-400">
                <option value="">Last Qualification</option>
                <option value="Matric">Matric</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Graduate">Graduate</option>
              </select>

              <button type="submit" className="w-full py-5 bg-emerald-500 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl hover:bg-[#0057a8] transition-all transform active:scale-95">
                Confirm Application
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;