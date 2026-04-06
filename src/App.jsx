import React, { useState } from 'react';
import Courses from './components/Courses';
import StudentDashboard from './components/StudentDashboard';
import StudentLogin from './components/StudentLogin';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

const features = [
  { icon: '📚', title: 'Browse Courses', desc: 'Explore a wide range of IT courses offered by SMIT.' },
  { icon: '📝', title: 'Easy Admissions', desc: 'Apply online with a simple and quick process.' },
  { icon: '👥', title: 'Leave Management', desc: 'Submit and track your leave requests in real-time.' },
  { icon: '🎓', title: 'Student Portal', desc: 'Access your dashboard and manage academic activities.' }
];

const fbPosts = [
  {
    id: 1,
    text: "Alhamdulillah! SMIT has launched new batches for Web and Mobile App Development. Admissions are now open!",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop",
    likes: "1.2k",
    date: "2 hours ago"
  },
  {
    id: 2,
    text: "Registration for the Graphic Design and Video Editing course is closing soon. Apply before the deadline!",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1000&auto=format&fit=crop",
    likes: "850",
    date: "Yesterday"
  }
];

function App() {
  // Login status check from localStorage
  const [loggedInUser, setLoggedInUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Current view state
  const [view, setView] = useState(loggedInUser ? 'student' : 'home');

  const handleLoginSuccess = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setLoggedInUser(userData);
    setView('student');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setLoggedInUser(null);
    setView('home');
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      
      {/* Navbar: Sirf tab dikhega jab view Admin Dashboard NAHI hoga */}
      {view !== 'admin-dashboard' && (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('home')}>
              <span className="text-3xl">🎓</span>
              <span className="text-2xl font-black tracking-tighter text-[#0057a8]">SMIT Connect</span>
            </div>

            <div className="hidden md:flex items-center gap-10">
              <button onClick={() => setView('home')} className={`text-sm font-semibold transition ${view === 'home' ? 'text-[#0057a8]' : 'text-gray-600 hover:text-[#0057a8]'}`}>Home</button>
              <button onClick={() => setView('courses')} className={`text-sm font-semibold transition ${view === 'courses' ? 'text-[#0057a8]' : 'text-gray-600 hover:text-[#0057a8]'}`}>Courses</button>
              
              <button 
                onClick={() => setView(loggedInUser ? 'student' : 'login')} 
                className={`text-sm font-bold transition ${view === 'login' || view === 'student' ? 'text-[#66b032]' : 'text-[#0057a8] hover:opacity-70'}`}
              >
                {loggedInUser ? 'Dashboard' : 'Student Login'}
              </button>
              
              <button 
                onClick={() => setView('admin-login')}
                className="bg-[#0057a8] text-white px-7 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-[#0057a8]/20 hover:opacity-90 transition"
              >
                Admin Login
              </button>
            </div>
          </nav>
        </header>
      )}

      <main className="flex-grow">
        {view === 'home' && (
          <>
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 px-6 flex flex-col items-center justify-center text-center overflow-hidden"
              style={{ background: `radial-gradient(circle at 85% 15%, rgba(0, 87, 168, 0.15) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(0, 87, 168, 0.1) 0%, transparent 45%), white` }}>
              <div className="max-w-4xl mx-auto relative z-10">
                <h1 className="text-6xl md:text-8xl font-black tracking-tight text-gray-900 mb-8 leading-tight">
                  Build your <span className="text-[#0057a8]">future</span> <br/>
                  with <span className="text-[#66b032]">SMIT</span>.
                </h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
                  Premium gateway to Saylani Mass IT Training. Manage admissions, courses, and stay connected.
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <button onClick={() => setView('courses')} className="bg-[#0057a8] text-white px-12 py-4 rounded-full font-bold text-lg shadow-xl shadow-[#0057a8]/25 hover:-translate-y-1 transition-all">Explore Courses</button>
                  <button onClick={() => setView('login')} className="bg-gray-100 text-gray-900 px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all">Student Login</button>
                </div>
              </div>
            </section>

            {/* Facebook Section */}
            <section className="max-w-7xl mx-auto px-6 py-20 bg-slate-50/50 rounded-[3rem] my-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {fbPosts.map(post => (
                  <div key={post.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6">
                    <img src={post.image} className="w-full md:w-48 h-48 object-cover rounded-2xl" alt="Post" />
                    <div className="flex flex-col justify-between py-2">
                      <p className="text-gray-600 text-sm leading-relaxed font-medium">{post.text}</p>
                      <span className="text-xs font-bold text-gray-400">👍 {post.likes} Likes</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((f, i) => (
                  <div key={i} className="p-8 rounded-[2.5rem] bg-white border border-gray-100 shadow-sm">
                    <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-2xl mb-6">{f.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
                    <p className="text-gray-500 text-sm font-medium">{f.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Dynamic Views */}
        {view === 'courses' && <Courses />}
        {view === 'login' && <StudentLogin onLoginSuccess={handleLoginSuccess} />}
        {view === 'student' && <StudentDashboard user={loggedInUser} onLogout={handleLogout} />}
        
        {/* Admin Views */}
        {view === 'admin-login' && <AdminLogin onLoginSuccess={() => setView('admin-dashboard')} />}
        {view === 'admin-dashboard' && <AdminDashboard onLogout={() => setView('home')} />}
      </main>

      {/* Footer: Sirf tab dikhega jab Admin Dashboard NAHI hoga */}
      {view !== 'admin-dashboard' && (
        <footer className="bg-slate-50 py-12 px-6 border-t border-gray-100 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[#0057a8] text-xl">🎓</span>
              <span className="font-bold text-gray-900">SMIT Connect Portal</span>
            </div>
            <p>© 2026 Saylani Mass IT Training. All rights reserved.</p>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;