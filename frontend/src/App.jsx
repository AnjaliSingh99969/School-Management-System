import { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { StudentCourses, StudentMaterial, StudentLectures, StudentTestExams, StudentReportCard, StudentAssignments, StudentAnalytics, StudentNoticeboard, StudentSettings } from './StudentPages';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <MainApp user={user} onLogout={handleLogout} />
  );
}

function MainApp({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState(user.role === 'Student' ? 'student-dashboard' : user.role === 'Teacher' ? 'teacher-dashboard' : 'dashboard');
  const [schoolData, setSchoolData] = useState(null);
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [schoolRes, summaryRes] = await Promise.all([
          fetch('http://localhost:5000/api/school'),
          fetch('http://localhost:5000/api/summary')
        ]);
        const school = await schoolRes.json();
        const summary = await summaryRes.json();
        setSchoolData(school);
        setSummaryData(summary);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo mb-8">
          <div className="logo-icon">E</div>
          <h2>Anjali School Center</h2>
        </div>

        <nav className="nav-links">
          {user.role === 'Student' ? (
            <>
              <a className={`nav-link ${activeTab === 'student-dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('student-dashboard')}>
                <span>📊</span> Overview
              </a>
              <a className={`nav-link ${activeTab === 'courses' ? 'active' : ''}`} onClick={() => setActiveTab('courses')}>
                <span>📖</span> Courses
              </a>
              <a className={`nav-link ${activeTab === 'student-material' ? 'active' : ''}`} onClick={() => setActiveTab('student-material')}>
                <span>📚</span> Material
              </a>
              <a className={`nav-link ${activeTab === 'lectures' ? 'active' : ''}`} onClick={() => setActiveTab('lectures')}>
                <span>🎥</span> Lectures
              </a>
              <a className={`nav-link ${activeTab === 'test-exams' ? 'active' : ''}`} onClick={() => setActiveTab('test-exams')}>
                <span>📝</span> Test & Exams
              </a>
              <a className={`nav-link ${activeTab === 'report-card' ? 'active' : ''}`} onClick={() => setActiveTab('report-card')}>
                <span>📋</span> Report Card
              </a>
              <a className={`nav-link ${activeTab === 'assignments' ? 'active' : ''}`} onClick={() => setActiveTab('assignments')}>
                <span>✏️</span> Assignments
              </a>
              <a className={`nav-link ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
                <span>📈</span> Analytics
              </a>
              <a className={`nav-link ${activeTab === 'noticeboard' ? 'active' : ''}`} onClick={() => setActiveTab('noticeboard')}>
                <span>📌</span> Noticeboard
              </a>
            </>
          ) : user.role === 'Teacher' ? (
            <>
              <a className={`nav-link ${activeTab === 'teacher-dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('teacher-dashboard')}>
                <span>📊</span> Dashboard
              </a>
              <a className={`nav-link ${activeTab === 'lessons' ? 'active' : ''}`} onClick={() => setActiveTab('lessons')}>
                <span>📝</span> Lessons
              </a>
              <a className={`nav-link ${activeTab === 'schedule' ? 'active' : ''}`} onClick={() => setActiveTab('schedule')}>
                <span>📅</span> Schedule
              </a>
              <a className={`nav-link ${activeTab === 'material' ? 'active' : ''}`} onClick={() => setActiveTab('material')}>
                <span>📚</span> Material
              </a>
              <a className={`nav-link ${activeTab === 'forum' ? 'active' : ''}`} onClick={() => setActiveTab('forum')}>
                <span>💬</span> Forum
              </a>
              <a className={`nav-link ${activeTab === 'assessments' ? 'active' : ''}`} onClick={() => setActiveTab('assessments')}>
                <span>✅</span> Assessments
              </a>
              <a className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
                <span>⚙️</span> Settings
              </a>
            </>
          ) : (
            <>
              <a
                className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                <span>📊</span> Dashboard
              </a>
              <a
                className={`nav-link ${activeTab === 'teachers' ? 'active' : ''}`}
                onClick={() => setActiveTab('teachers')}
              >
                <span>👩‍🏫</span> Teachers Directory
              </a>
              <a
                className={`nav-link ${activeTab === 'students' ? 'active' : ''}`}
                onClick={() => setActiveTab('students')}
              >
                <span>🎓</span> Students Database
              </a>
            </>
          )}
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {user.role === 'Student' && (
            <a className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
              <span>⚙️</span> Settings
            </a>
          )}
          <button className="logout-btn" onClick={onLogout}>
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <div className="top-bar">
          <div>
            <h1>{activeTab.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</h1>
            <p className="text-secondary">
              {activeTab === 'dashboard' && 'Overview and core metrics'}
              {activeTab === 'teachers' && 'Manage your teaching staff'}
              {activeTab === 'students' && 'Search and manage student records'}
              {activeTab === 'teacher-dashboard' && 'Your personal teaching dashboard'}
              {activeTab === 'material' && 'Manage your reference books, notes, and syllabus'}
              {activeTab === 'student-dashboard' && 'Your personalized learning overview'}
              {activeTab === 'courses' && 'Your enrolled courses and syllabus'}
              {activeTab === 'student-material' && 'Reference books, notes, and sample papers'}
              {activeTab === 'lectures' && 'Your scheduled and recorded lectures'}
              {activeTab === 'test-exams' && 'Upcoming exams and past results'}
              {activeTab === 'report-card' && 'Your academic performance report'}
              {activeTab === 'assignments' && 'Track and submit your assignments'}
              {activeTab === 'analytics' && 'Your academic analytics and trends'}
              {activeTab === 'noticeboard' && 'School notices and announcements'}
              {activeTab === 'settings' && 'Manage your account preferences'}
            </p>
          </div>
          <div className="user-profile">
            <div style={{ textAlign: 'right' }}>
              <h3 style={{ fontSize: '1rem', margin: 0 }}>{user.name}</h3>
              <p style={{ fontSize: '0.8rem', margin: 0 }}>{user.role}</p>
            </div>
            <img
              src={user.avatar}
              alt="Profile"
              className="avatar"
            />
          </div>
        </div>

        {loading ? (
          <div className="loader"></div>
        ) : (
          <>
            {activeTab === 'dashboard' && <Dashboard summary={summaryData} school={schoolData} />}
            {activeTab === 'teachers' && <Teachers />}
            {activeTab === 'students' && <Students />}
            {activeTab === 'teacher-dashboard' && <TeacherDashboard user={user} />}
            {activeTab === 'material' && <TeacherMaterials user={user} />}
            {activeTab === 'student-dashboard' && <StudentDashboard user={user} />}
            {activeTab === 'courses' && <StudentCourses user={user} />}
            {activeTab === 'student-material' && <StudentMaterial />}
            {activeTab === 'lectures' && <StudentLectures />}
            {activeTab === 'test-exams' && <StudentTestExams />}
            {activeTab === 'report-card' && <StudentReportCard user={user} />}
            {activeTab === 'assignments' && <StudentAssignments />}
            {activeTab === 'analytics' && <StudentAnalytics />}
            {activeTab === 'noticeboard' && <StudentNoticeboard />}
            {activeTab === 'settings' && <StudentSettings user={user} />}
            {['lessons', 'schedule', 'forum', 'assessments'].includes(activeTab) && (
              <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>🚧</div>
                <h2>Coming Soon</h2>
                <p className="text-secondary">This feature is currently under development.</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

function Dashboard({ summary, school }) {
  if (!summary || !school) return null;

  return (
    <div>
      <div className="metrics-grid">
        <div className="glass-card">
          <div className="metric-label">Total Students</div>
          <div className="metric-value">{summary.total_students}</div>
          <div className="metric-icon">🎓</div>
        </div>
        <div className="glass-card">
          <div className="metric-label">Total Teachers</div>
          <div className="metric-value">{summary.total_teachers}</div>
          <div className="metric-icon">👩‍🏫</div>
        </div>
        <div className="glass-card">
          <div className="metric-label">Classes</div>
          <div className="metric-value">{school.classes}</div>
          <div className="metric-icon">📚</div>
        </div>
        <div className="glass-card">
          <div className="metric-label">Established</div>
          <div className="metric-value">{school.established}</div>
          <div className="metric-icon">🏫</div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '32px' }}>
        <h2 className="mb-4">Institution Information</h2>
        <div style={{ display: 'flex', gap: '40px' }}>
          <div>
            <p className="mb-2"><strong>Name:</strong> {school.name}</p>
            <p className="mb-2"><strong>Location:</strong> {school.location}</p>
            <p className="mb-2"><strong>Affiliation:</strong> {school.affiliation}</p>
          </div>
          <div>
            <p className="mb-2"><strong>Last Updated:</strong> {new Date(summary.generated_at).toLocaleDateString()}</p>
            <p className="mb-2"><strong>Status:</strong> <span className="status-badge status-active">Active</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewType, setViewType] = useState('Staff');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [classFilter, setClassFilter] = useState('All');
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/teachers')
      .then(res => res.json())
      .then(data => {
        setTeachers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loader"></div>;

  const filteredTeachers = teachers.filter(teacher => {
    if (teacher.type !== viewType) return false;
    if (viewType === 'Staff') {
      const subjectMatch = subjectFilter === 'All' || (teacher.subjects_taught && teacher.subjects_taught.includes(subjectFilter));
      const classMatch = classFilter === 'All' || teacher.class_assigned === classFilter;
      return subjectMatch && classMatch;
    }
    return true;
  });

  const uniqueSubjects = ['All', ...new Set(teachers.filter(t => t.type === 'Staff').flatMap(t => t.subjects_taught || []))];
  const uniqueClasses = ['All', ...new Set(teachers.filter(t => t.type === 'Staff').map(t => t.class_assigned).filter(Boolean))];

  return (
    <div>
      <div className="filters-container mb-6 glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button 
            className={`page-btn ${viewType === 'Staff' ? 'active' : ''}`} 
            onClick={() => { setViewType('Staff'); setSubjectFilter('All'); setClassFilter('All'); }}
          >
            Staff
          </button>
          <button 
            className={`page-btn ${viewType === 'Management' ? 'active' : ''}`} 
            onClick={() => setViewType('Management')}
          >
            Management
          </button>
        </div>

        {viewType === 'Staff' && (
          <div style={{ display: 'flex', gap: '16px' }}>
            <select
              className="login-input"
              style={{ flex: 1 }}
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
            >
              {uniqueSubjects.map(sub => <option key={sub} value={sub}>{sub}</option>)}
            </select>
            <select
              className="login-input"
              style={{ flex: 1 }}
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
            >
              {uniqueClasses.map(cls => <option key={cls} value={cls}>{cls}</option>)}
            </select>
          </div>
        )}
      </div>

      <div className="data-grid">
        {filteredTeachers.map(teacher => (
          <div key={teacher.id} className="glass-card profile-card" style={{ cursor: 'pointer' }} onClick={() => setSelectedTeacher(teacher)}>
            <img src={teacher.profile_photo} alt={teacher.name} className="profile-avatar" />
            <div className="profile-name">{teacher.name}</div>
            <div className="profile-role">{teacher.department} • {teacher.designation}</div>

            <span className={`status-badge ${teacher.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
              {teacher.status}
            </span>

            <div className="profile-meta">
              <div className="meta-item">
                <span className="meta-value">{teacher.experience_years}y</span>
                <span className="meta-label">Experience</span>
              </div>
              <div className="meta-item">
                <span className="meta-value">{teacher.qualification.split(' ')[0]}</span>
                <span className="meta-label">Degree</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedTeacher && (
        <div className="modal-overlay" onClick={() => setSelectedTeacher(null)}>
          <div className="glass-panel modal-content" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <img src={selectedTeacher.profile_photo} alt={selectedTeacher.name} className="profile-avatar" style={{ margin: 0, width: '80px', height: '80px' }} />
                <div>
                  <h2 style={{ margin: 0 }}>{selectedTeacher.name}</h2>
                  <p className="profile-role" style={{ margin: 0 }}>{selectedTeacher.designation}</p>
                </div>
              </div>
              <button className="close-btn" onClick={() => setSelectedTeacher(null)}>✕</button>
            </div>
            
            <div className="modal-body" style={{ maxHeight: '60vh', overflowY: 'auto', paddingRight: '10px' }}>
              <div className="mb-6">
                <h3>Introduction</h3>
                <p>{selectedTeacher.intro}</p>
              </div>

              {selectedTeacher.type === 'Management' && selectedTeacher.responsibilities && (
                <div className="mb-6">
                  <h3>Key Responsibilities</h3>
                  <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                    {selectedTeacher.responsibilities.map((resp, i) => <li key={i} className="mb-2">{resp}</li>)}
                  </ul>
                </div>
              )}

              {selectedTeacher.type === 'Staff' && selectedTeacher.syllabus && selectedTeacher.syllabus.length > 0 && (
                <div className="mb-6">
                  <h3>Class-wise Syllabus</h3>
                  {selectedTeacher.syllabus.map((syl, i) => (
                    <div key={i} className="mb-4 p-4 glass-card" style={{ padding: '16px', marginTop: '12px' }}>
                      <h4 className="mb-2" style={{ fontSize: '1.1rem', color: 'var(--accent-hover)' }}>{syl.subject}</h4>
                      <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)' }}>
                        {syl.topics.map((topic, j) => <li key={j} className="mb-1">{topic}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Students() {
  const [data, setData] = useState({ results: [], totalPages: 1 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [grade, setGrade] = useState('All');
  const [house, setHouse] = useState('All');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Debounce basic implementation
    const timer = setTimeout(() => {
      fetch(`http://localhost:5000/api/students?page=${page}&limit=20&search=${search}&grade=${grade}&house=${house}&status=${status}`)
        .then(res => res.json())
        .then(resData => {
          setData(resData);
          setLoading(false);
        });
    }, 300);
    return () => clearTimeout(timer);
  }, [page, search, grade, house, status]);

  return (
    <div>
      <div className="filters-container mb-6 glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="flex justify-between items-center">
          <input
            type="text"
            placeholder="Search students by name, ID, or grade..."
            className="search-bar"
            style={{ maxWidth: '100%', flex: 1, marginRight: '20px' }}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <div className="text-secondary" style={{ whiteSpace: 'nowrap' }}>
            Showing results for page {page} of {data.totalPages}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <select
            className="login-input"
            style={{ flex: 1 }}
            value={grade}
            onChange={(e) => { setGrade(e.target.value); setPage(1); }}
          >
            <option value="All">All Grades</option>
            <option value="Nursery">Nursery</option>
            <option value="KG">Kindergarten</option>
            <option value="1st">1st Grade</option>
            <option value="2nd">2nd Grade</option>
            <option value="3rd">3rd Grade</option>
            <option value="4th">4th Grade</option>
            <option value="5th">5th Grade</option>
            <option value="6th">6th Grade</option>
            <option value="7th">7th Grade</option>
            <option value="8th">8th Grade</option>
            <option value="9th">9th Grade</option>
            <option value="10th">10th Grade</option>
            <option value="11th">11th Grade</option>
            <option value="12th">12th Grade</option>
          </select>

          <select
            className="login-input"
            style={{ flex: 1 }}
            value={house}
            onChange={(e) => { setHouse(e.target.value); setPage(1); }}
          >
            <option value="All">All Houses</option>
            <option value="Red House">Red House</option>
            <option value="Blue House">Blue House</option>
            <option value="Green House">Green House</option>
            <option value="Yellow House">Yellow House</option>
          </select>

          <select
            className="login-input"
            style={{ flex: 1 }}
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Transferred">Transferred</option>
            <option value="Graduated">Graduated</option>
          </select>
        </div>
      </div>

      <div className="glass-panel table-container">
        {loading ? (
          <div className="loader"></div>
        ) : data.results.length === 0 ? (
          <div className="empty-state">No students found matching your criteria.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Profile</th>
                <th>Admission No.</th>
                <th>Name</th>
                <th>Grade</th>
                <th>House</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.results.map(student => (
                <tr key={student.id} className="student-row">
                  <td>
                    <img
                      src={student.profile_photo}
                      alt={student.name}
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                  </td>
                  <td>{student.admission_number || `STU${student.id.toString().padStart(4, '0')}`}</td>
                  <td>
                    <div><strong>{student.first_name} {student.last_name}</strong></div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{student.email || `${student.first_name.toLowerCase()}@student.edu`}</div>
                  </td>
                  <td>{student.class_section || student.class}</td>
                  <td>{student.house || 'N/A'}</td>
                  <td>
                    <span className={`status-badge ${student.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                      {student.status || 'Active'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {data.totalPages > 1 && (
        <div className="pagination">
          <button
            className="page-btn"
            disabled={page === 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
          >
            Previous
          </button>

          {[...Array(Math.min(5, data.totalPages))].map((_, i) => {
            // Show pages around current
            let pageNum = page - 2 + i;
            if (pageNum < 1) pageNum += Math.abs(page - 3) + 1; // shift forward
            if (pageNum > data.totalPages) return null;

            return (
              <button
                key={pageNum}
                className={`page-btn ${page === pageNum ? 'active' : ''}`}
                onClick={() => setPage(pageNum)}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            className="page-btn"
            disabled={page === data.totalPages}
            onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

function Login({ onLogin }) {
  const [role, setRole] = useState('Admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both ID and password');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ role, username, password }),
      });

      const data = await res.json();
      if (data.success) {
        onLogin(data.user);
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection to server failed. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-glass-card">
        <div className="login-header">
          <div className="login-logo-icon">E</div>
          <h2>Welcome Back</h2>
          <p>Login to EduSphere Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="role-selector">
            <div
              className={`role-option ${role === 'Admin' ? 'selected' : ''}`}
              onClick={() => setRole('Admin')}
            >
              <div className="role-icon">🛡️</div>
              <span>Admin</span>
            </div>
            <div
              className={`role-option ${role === 'Teacher' ? 'selected' : ''}`}
              onClick={() => setRole('Teacher')}
            >
              <div className="role-icon">👩‍🏫</div>
              <span>Teacher</span>
            </div>
            <div
              className={`role-option ${role === 'Student' ? 'selected' : ''}`}
              onClick={() => setRole('Student')}
            >
              <div className="role-icon">🎓</div>
              <span>Student</span>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label>User ID / Email</label>
            <input
              type="text"
              className="login-input"
              placeholder={`Enter your ${role} ID`}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="login-input"
              placeholder="Enter any password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Authenticating...' : `Login as ${role}`}
          </button>
        </form>
      </div>
    </div>
  );
}

function TeacherDashboard({ user }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Assuming backend takes integer ID, parsing from TCH-001 format
    const teacherId = user?.id?.includes('-') ? parseInt(user.id.split('-')[1]) : 1;
    fetch(`http://localhost:5000/api/teacher/dashboard/${teacherId || 1}`)
      .then(res => res.json())
      .then(resData => {
        setData(resData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch teacher data:", err);
        setLoading(false);
      });
  }, [user]);

  if (loading) return <div className="loader"></div>;
  if (!data) return <div className="empty-state">No dashboard data available.</div>;

  return (
    <div>
      <div className="mb-6">
        <h2 style={{ fontSize: '2rem', color: 'var(--text-1)' }}>Hello Teacher {data.teacherName} 👋</h2>
        <p className="text-secondary">Welcome back to your dashboard. Here's your overview for today.</p>
      </div>

      <div className="metrics-grid mb-6">
        <div className="glass-card">
          <div className="metric-label">Performance Rate</div>
          <div className="metric-value" style={{ color: 'var(--accent)' }}>{data.performanceRate}%</div>
          <div className="metric-icon">⭐</div>
        </div>
        <div className="glass-card">
          <div className="metric-label">Total Lessons (Best)</div>
          <div className="metric-value">{data.bestLessons?.length || 0}</div>
          <div className="metric-icon">📚</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>
        {/* Graph Section */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 className="mb-4">Attendance Overview</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer>
              <LineChart data={data.attendance} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--glass-bg)', border: '1px solid var(--border)' }}
                  itemStyle={{ color: 'var(--text-1)' }}
                />
                <Line type="monotone" dataKey="present" stroke="var(--accent)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Best Lessons Section */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 className="mb-4">Best Lessons</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {data.bestLessons?.map((lesson, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--accent)' }}>
                <h4 style={{ margin: '0 0 8px 0' }}>{lesson.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <span>{new Date(lesson.date).toLocaleDateString()}</span>
                  <span style={{ color: '#fbbf24', fontWeight: 'bold' }}>★ {lesson.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TeacherMaterials({ user }) {
  const [data, setData] = useState({ books: [], notes: [], syllabus: [] });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('books');

  useEffect(() => {
    const teacherId = user?.id?.includes('-') ? parseInt(user.id.split('-')[1]) : 1;
    fetch(`http://localhost:5000/api/teacher/materials/${teacherId || 1}`)
      .then(res => res.json())
      .then(resData => {
        setData(resData);
        setLoading(false);
      });
  }, [user]);

  if (loading) return <div className="loader"></div>;

  return (
    <div>
      <div className="filters-container mb-6 glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button 
            className={`page-btn ${activeTab === 'books' ? 'active' : ''}`} 
            onClick={() => setActiveTab('books')}
          >
            📚 Reference Books
          </button>
          <button 
            className={`page-btn ${activeTab === 'notes' ? 'active' : ''}`} 
            onClick={() => setActiveTab('notes')}
          >
            📝 Notes
          </button>
          <button 
            className={`page-btn ${activeTab === 'syllabus' ? 'active' : ''}`} 
            onClick={() => setActiveTab('syllabus')}
          >
            📋 Syllabus
          </button>
        </div>
      </div>

      <div className="data-grid glass-panel" style={{ padding: '24px', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {data[activeTab]?.map((item, idx) => (
          <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginTop: 0, marginBottom: '8px', color: 'var(--text-1)' }}>{item.title}</h3>
            <p className="text-secondary" style={{ flexGrow: 1, marginBottom: '16px', lineHeight: '1.5' }}>
              {item.description}
            </p>
            {item.link && (
              <a href={item.link} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 'bold' }}>
                Open Resource →
              </a>
            )}
          </div>
        ))}

        {(!data[activeTab] || data[activeTab].length === 0) && (
          <div className="text-secondary" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
            No {activeTab} available right now.
          </div>
        )}
      </div>
    </div>
  );
}

function StudentDashboard({ user }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [calendarDate, setCalendarDate] = useState(new Date());

  useEffect(() => {
    const studentId = typeof user?.id === 'number' ? user.id : 1;
    fetch(`http://localhost:5000/api/student/dashboard/${studentId}`)
      .then(res => res.json())
      .then(resData => {
        setData(resData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch student data:", err);
        setLoading(false);
      });
  }, [user]);

  const calendarData = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return { year, month, firstDay, daysInMonth, today, monthName: monthNames[month] };
  }, [calendarDate]);

  const changeMonth = (delta) => {
    const d = new Date(calendarDate);
    d.setMonth(d.getMonth() + delta);
    setCalendarDate(d);
  };

  if (loading) return <div className="loader"></div>;
  if (!data) return <div className="empty-state">No dashboard data available.</div>;

  const perfScore = data.performance?.score || 68;
  const displayName = user.name ? user.name.split('@')[0] : data.studentName;

  return (
    <div className="student-dashboard">
      {/* Top Row: Welcome + Right Sidebar */}
      <div className="sd-top-row">
        {/* Welcome Card */}
        <div className="sd-welcome-card">
          <div className="sd-welcome-content">
            <h2 className="sd-welcome-title">Hello {displayName}</h2>
            <p className="sd-welcome-text" style={{ fontStyle: 'italic', fontSize: '1.05rem', lineHeight: '1.6' }}>
              "Education is the passport to the future, for tomorrow belongs to those who prepare for it today."
            </p>
            <p className="sd-welcome-text" style={{ marginTop: '12px' }}>
              Have a great day of learning ahead!
            </p>
          </div>
          <div className="sd-welcome-illustration" style={{ background: 'transparent', padding: 0 }}>
            <img src="/studying.png" alt="Studying" style={{ width: '180px', height: '180px', objectFit: 'contain' }} />
          </div>
        </div>

        {/* Right Sidebar: Calendar + Tests */}
        <div className="sd-right-panel">
          <div className="sd-section-card">
            <div className="sd-section-header">
              <h3>Upcoming Sessions</h3>
              <span className="sd-see-all">See all</span>
            </div>
            {/* Calendar */}
            <div className="sd-calendar">
              <div className="sd-calendar-nav">
                <button onClick={() => changeMonth(-1)} className="sd-cal-btn">‹</button>
                <span className="sd-cal-month">{calendarData.monthName}</span>
                <span className="sd-cal-year">{calendarData.year}</span>
                <button onClick={() => changeMonth(1)} className="sd-cal-btn">›</button>
              </div>
              <div className="sd-calendar-grid">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                  <div key={d} className="sd-cal-header">{d}</div>
                ))}
                {Array.from({ length: calendarData.firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="sd-cal-day empty"></div>
                ))}
                {Array.from({ length: calendarData.daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const isToday =
                    day === calendarData.today.getDate() &&
                    calendarData.month === calendarData.today.getMonth() &&
                    calendarData.year === calendarData.today.getFullYear();
                  const isWeekend = new Date(calendarData.year, calendarData.month, day).getDay() === 0 ||
                    new Date(calendarData.year, calendarData.month, day).getDay() === 6;
                  return (
                    <div
                      key={day}
                      className={`sd-cal-day ${isToday ? 'today' : ''} ${isWeekend ? 'weekend' : ''}`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>
            {/* Tests & Exams */}
            <div className="sd-exams-section">
              <h4 className="sd-exams-title">Tests & Exams</h4>
              {data.exams?.map((exam, idx) => (
                <div key={idx} className={`sd-exam-item ${idx === 0 ? 'highlighted' : ''}`}>
                  <div className="sd-exam-icon">📅</div>
                  <div className="sd-exam-date">{exam.date}</div>
                  <div className="sd-exam-time">🕐 {exam.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: My Progress, Assignments, Recent Sessions */}
      <div className="sd-cards-row">
        <div className="sd-info-card">
          <h4>My Progress</h4>
          <div className="sd-card-illust">🏆</div>
          <p className="sd-card-sub">Track your academic journey</p>
        </div>
        <div className="sd-info-card">
          <h4>Assignments</h4>
          <div className="sd-card-illust">📋</div>
          <p className="sd-card-sub">{data.assignmentsCount || 0} completed</p>
        </div>
        <div className="sd-info-card">
          <h4>Recent Sessions</h4>
          <div className="sd-card-illust">🖥️</div>
          <p className="sd-card-sub">Review your latest classes</p>
        </div>
      </div>

      {/* Bottom Row: Performance, Attendance, Tutors */}
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 260px', gap: '20px', minHeight: '320px' }}>
        {/* Performance Donut */}
        <div className="sd-section-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
          <h4 style={{ color: '#b89a5a', fontWeight: 600, marginBottom: '16px' }}>Performance</h4>
          <div style={{ position: 'relative', width: '140px', height: '140px' }}>
            <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(180, 160, 120, 0.15)" strokeWidth="12" />
              <circle cx="60" cy="60" r="50" fill="none" stroke="#b89a5a" strokeWidth="12" strokeDasharray={`${perfScore * 3.14} ${(100 - perfScore) * 3.14}`} strokeDashoffset="78.5" strokeLinecap="round" style={{ transition: 'stroke-dasharray 1s ease' }} />
            </svg>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '1.8rem', fontWeight: 700, color: '#b89a5a' }}>{perfScore}%</div>
          </div>
        </div>

        {/* Attendance Bar Chart */}
        <div className="sd-section-card" style={{ minHeight: '300px', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h4 style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 600 }}>Attendance</h4>
            <span className="sd-see-all">View all</span>
          </div>
          <div className="sd-legend">
            <span className="sd-legend-item"><span className="sd-dot" style={{ background: '#b89a5a' }}></span>Maths</span>
            <span className="sd-legend-item"><span className="sd-dot" style={{ background: '#8b7340' }}></span>Science</span>
            <span className="sd-legend-item"><span className="sd-dot" style={{ background: '#d4c49a' }}></span>English</span>
          </div>
          <BarChart width={400} height={200} data={data.attendance} barGap={1} barSize={8}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(180, 160, 120, 0.1)" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#8b7a5e', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#8b7a5e', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
            <Tooltip contentStyle={{ background: '#3a3428', border: '1px solid rgba(180, 160, 120, 0.3)', borderRadius: '8px', color: '#f5f0e8' }} itemStyle={{ color: '#f5f0e8' }} />
            <Bar dataKey="Maths" fill="#b89a5a" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Science" fill="#8b7340" radius={[4, 4, 0, 0]} />
            <Bar dataKey="English" fill="#d4c49a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </div>

        {/* Your Tutor */}
        <div className="sd-section-card" style={{ minHeight: '300px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h4 style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 600 }}>Your Tutor</h4>
            <span className="sd-see-all">View all</span>
          </div>
          <div className="sd-tutor-list">
            {data.tutors?.map((tutor, idx) => (
              <div key={idx} className="sd-tutor-item">
                <img src={tutor.avatar} alt={tutor.name} className="sd-tutor-avatar" />
                <div>
                  <div className="sd-tutor-name">{tutor.name}</div>
                  <div className="sd-tutor-subject">{tutor.subject}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
