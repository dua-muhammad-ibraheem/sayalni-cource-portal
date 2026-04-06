import React, { useState } from 'react';

const Courses = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  const coursesData = [
    { id: 1, name: 'Web Development', desc: 'Learn HTML, CSS, JavaScript, React and Node.js', duration: '6 Months', status: 'Open' },
    { id: 2, name: 'Mobile App Development', desc: 'Build iOS and Android apps with React Native', duration: '6 Months', status: 'Open' },
    { id: 3, name: 'Python Programming', desc: 'Master Python for data science and automation', duration: '4 Months', status: 'Closed' },
    { id: 4, name: 'Graphic Design', desc: 'Adobe Photoshop, Illustrator, and UI/UX fundamentals', duration: '3 Months', status: 'Open' },
    { id: 5, name: 'Digital Marketing', desc: 'SEO, Social Media Marketing, Google Ads', duration: '3 Months', status: 'Closed' },
    { id: 6, name: 'Data Science', desc: 'Statistics, ML, Python, and data visualization', duration: '6 Months', status: 'Open' },
  ];

  const handleApplyClick = (courseName) => {
    setSelectedCourse(courseName);
    setIsModalOpen(true);
  };

  const redirectToLogin = () => {
    window.location.href = '/login'; 
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-10 relative font-sans">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-[#0057a8] mb-4 uppercase tracking-tight">Available Courses</h1>
        <p className="text-gray-500 font-bold text-lg italic">Explore our courses and start your tech journey</p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {coursesData.map((course) => (
          <div key={course.id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0057a8] text-2xl">📖</div>
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${course.status === 'Open' ? 'bg-green-500 text-white' : 'bg-gray-400 text-white'}`}>
                {course.status}
              </span>
            </div>
            <h3 className="text-2xl font-black text-gray-800 mb-3">{course.name}</h3>
            <p className="text-gray-500 font-medium text-sm mb-6 flex-grow leading-relaxed">{course.desc}</p>
            <div className="flex items-center gap-2 text-gray-400 font-bold text-xs mb-8">
              <span>🕒</span> <span>{course.duration}</span>
            </div>
            <button 
              disabled={course.status === 'Closed'}
              onClick={() => handleApplyClick(course.name)}
              className={`w-full py-4 rounded-2xl font-black text-sm uppercase transition-all ${course.status === 'Open' ? 'bg-[#0057a8] text-white hover:bg-[#004a8f]' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
            >
              {course.status === 'Open' ? 'Apply Now' : 'Admissions Closed'}
            </button>
          </div>
        ))}
      </div>

      {/* --- PROFESSIONAL MODAL WITH CROSS ICON --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[1000] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-10 shadow-2xl text-center relative animate-in zoom-in duration-300">
            
            {/* Close Icon (Cross Nishan) */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-8 text-gray-300 hover:text-gray-600 text-2xl font-bold transition-colors"
            >
              ✕
            </button>

            <div className="w-20 h-20 bg-blue-50 text-[#0057a8] rounded-full flex items-center justify-center text-3xl mx-auto mb-6 mt-2">
              🔑
            </div>
            
            <h2 className="text-xl font-black text-gray-900 mb-3 uppercase tracking-tight">Authentication Required</h2>
            <p className="text-gray-500 font-medium text-sm mb-8 leading-relaxed px-2">
              Please login to your account to enroll in the <span className="text-[#0057a8] font-bold">"{selectedCourse}"</span> program.
            </p>
            
            <button 
              onClick={redirectToLogin}
              className="w-full py-5 bg-[#0057a8] text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#004a8f] shadow-lg shadow-blue-100 transition-all active:scale-95"
            >
              Login to Continue
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-gray-100 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
        <div>🎓 SMIT Connect Portal</div>
        <p>© 2026 Saylani Mass IT Training. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Courses;