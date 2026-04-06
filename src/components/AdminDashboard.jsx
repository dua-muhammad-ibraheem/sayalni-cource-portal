import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Users, BookOpen, FileText, LogOut, Edit2, X, Eye, ShieldCheck } from 'lucide-react';

const AdminDashboard = ({ onLogout }) => {
  const [activeView, setActiveView] = useState('students');
  const [dataList, setDataList] = useState([]);
  
  // Modals visibility state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  
  // Form and selection data states
  const [editingCourse, setEditingCourse] = useState({ id: null, course_name: '', status: '' });
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [newAdmin, setNewAdmin] = useState({ name: '', username: '', password: '' });

  // Fetch Logic
  useEffect(() => {
    const getData = async () => {
      try {
        let tableName = activeView === 'students' ? 'students_master' : activeView;
        let selectQuery = activeView === 'students' ? 'Name, roll_number, cnic, course_name' : '*';

        const { data, error } = await supabase.from(tableName).select(selectQuery);
        if (!error) setDataList(data || []);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    getData();
  }, [activeView]);

  // Handlers
  const handleAddAdmin = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('admins').insert([
      { full_name: newAdmin.name, username: newAdmin.username, password: newAdmin.password }
    ]);
    if (!error) {
      alert("New Admin Added!");
      setIsAdminModalOpen(false);
      setNewAdmin({ name: '', username: '', password: '' });
    }
  };

  const handleLeaveAction = async (id, newStatus) => {
    const { error } = await supabase.from('leaves').update({ status: newStatus }).eq('id', id);
    if (!error) {
      setDataList(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
      setSelectedLeave(null);
    }
  };

  const handleEditClick = (course) => {
    setEditingCourse({ id: course.id, course_name: course.course_name, status: course.status });
    setIsEditModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-700">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-2 font-bold text-slate-800">
          <div className="w-8 h-8 border-2 border-blue-600 rounded-lg flex items-center justify-center">
             <ShieldCheck size={18} className="text-blue-600" />
          </div>
          <span className="text-lg text-slate-900">Admin Panel</span>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => setIsAdminModalOpen(true)} className="flex items-center gap-2 text-[13px] font-bold text-slate-600 hover:text-blue-600 transition-colors">
            <ShieldCheck size={16} /> Add Admin
          </button>
          <button onClick={onLogout} className="flex items-center gap-2 text-[13px] font-bold text-slate-600 hover:text-red-600 transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        {/* Stats Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center"><Users size={24}/></div>
            <div><p className="text-slate-400 text-[11px] font-medium">Total Students</p><h3 className="text-2xl font-bold">5</h3></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center"><BookOpen size={24}/></div>
            <div><p className="text-slate-400 text-[11px] font-medium">Active Courses</p><h3 className="text-2xl font-bold">4</h3></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center"><FileText size={24}/></div>
            <div><p className="text-slate-400 text-[11px] font-medium">Pending Leaves</p><h3 className="text-2xl font-bold">3</h3></div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-2 mb-8">
          {['students', 'courses', 'leaves'].map(tab => (
            <button key={tab} onClick={() => setActiveView(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium flex items-center gap-2 border transition-all ${
                activeView === tab ? 'bg-white border-slate-200 text-slate-800 shadow-sm' : 'border-transparent text-slate-400 hover:bg-slate-100'
              }`}>
              {tab === 'students' && <Users size={16}/>}
              {tab === 'courses' && <BookOpen size={16}/>}
              {tab === 'leaves' && <FileText size={16}/>}
              <span className="capitalize">{tab}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-800 capitalize">{activeView} Management</h2>
            {activeView === 'students' && <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-transform active:scale-95"><FileText size={16}/> Upload Excel</button>}
          </div>
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">CNIC / ID</th>
                <th className="px-6 py-4">Course / Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dataList.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-800">{item.Name || item.course_name || item.student_name}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-medium">{item.cnic || item.roll_number || '---'}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">{item.course_name || item.status || 'Active'}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {activeView === 'leaves' && <button onClick={() => setSelectedLeave(item)} className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Eye size={18} /></button>}
                      {activeView === 'courses' && <button onClick={() => handleEditClick(item)} className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Edit2 size={18} /></button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* --- MODALS SECTION --- */}
      
      {/* Add Admin Modal */}
      {isAdminModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
          <form onSubmit={handleAddAdmin} className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 space-y-6 border border-slate-100">
            <div className="flex justify-between items-center"><h3 className="font-bold text-lg text-slate-800 uppercase tracking-tighter">Add New Admin</h3><X className="cursor-pointer text-slate-400 hover:text-slate-600" onClick={() => setIsAdminModalOpen(false)} /></div>
            <div className="space-y-4">
              <input required type="text" placeholder="Full Name" value={newAdmin.name} onChange={(e) => setNewAdmin({...newAdmin, name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl outline-none focus:border-blue-500 font-medium transition-all" />
              <input required type="text" placeholder="Username" value={newAdmin.username} onChange={(e) => setNewAdmin({...newAdmin, username: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl outline-none focus:border-blue-500 font-medium transition-all" />
              <input required type="password" placeholder="Password" value={newAdmin.password} onChange={(e) => setNewAdmin({...newAdmin, password: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl outline-none focus:border-blue-500 font-medium transition-all" />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 transition-transform active:scale-95">Add Admin Account</button>
          </form>
        </div>
      )}

      {/* Leave Details Modal */}
      {selectedLeave && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-8 space-y-4 shadow-xl border border-slate-100">
            <div className="flex justify-between border-b pb-4"><h3 className="font-bold text-slate-800 uppercase tracking-tight">Leave Application</h3><X className="cursor-pointer text-slate-400 hover:text-slate-600" onClick={() => setSelectedLeave(null)}/></div>
            <div className="text-sm space-y-3 py-2">
              <p className="flex justify-between font-medium"><span>Student:</span> <span className="text-slate-900">{selectedLeave.student_name || selectedLeave.Name}</span></p>
              <p className="flex justify-between font-medium"><span>Reason:</span> <span className="text-slate-900">{selectedLeave.reason || 'Medical / Personal'}</span></p>
            </div>
            <div className="flex gap-2 pt-4">
              <button onClick={() => handleLeaveAction(selectedLeave.id, 'approved')} className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-emerald-100 active:scale-95 transition-transform">Approve</button>
              <button onClick={() => handleLeaveAction(selectedLeave.id, 'rejected')} className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-red-100 active:scale-95 transition-transform">Reject</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Course Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-8 space-y-6 shadow-xl border border-slate-100">
             <div className="flex justify-between border-b pb-4"><h3 className="font-bold text-slate-800 uppercase tracking-tight">Edit Course Details</h3><X className="cursor-pointer text-slate-400 hover:text-slate-600" onClick={() => setIsEditModalOpen(false)}/></div>
             <div className="space-y-2">
               <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">Course Name</label>
               <input type="text" value={editingCourse.course_name} onChange={(e) => setEditingCourse({...editingCourse, course_name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl font-bold outline-none focus:border-blue-500" />
             </div>
             <button onClick={() => setIsEditModalOpen(false)} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold uppercase tracking-widest shadow-lg shadow-blue-100 active:scale-95 transition-transform">Save Changes</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;