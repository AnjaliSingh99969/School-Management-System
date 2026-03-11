import { useState } from 'react';

// ── Courses Page ──
export function StudentCourses({ user }) {
  const [selectedSubject, setSelectedSubject] = useState(null);

  const subjects = [
    {
      name: 'Mathematics', icon: '📐', teacher: 'Brooklyn Simmons', progress: 72,
      color: '#b89a5a',
      syllabus: [
        { unit: 'Unit 1: Number Systems', topics: ['Real Numbers', 'Irrational Numbers', 'Decimal Expansions', 'Laws of Exponents'] },
        { unit: 'Unit 2: Algebra', topics: ['Polynomials', 'Remainder Theorem', 'Factorization', 'Linear Equations in Two Variables'] },
        { unit: 'Unit 3: Geometry', topics: ['Lines and Angles', 'Triangles', 'Quadrilaterals', 'Circles', 'Constructions'] },
        { unit: 'Unit 4: Mensuration', topics: ['Area of Triangles', 'Surface Area & Volume', 'Heron\'s Formula'] },
        { unit: 'Unit 5: Statistics & Probability', topics: ['Collection of Data', 'Bar Graphs', 'Histograms', 'Probability'] },
      ]
    },
    {
      name: 'Science', icon: '🔬', teacher: 'Ronald Richards', progress: 65,
      color: '#8b7340',
      syllabus: [
        { unit: 'Unit 1: Matter', topics: ['Matter in Our Surroundings', 'Is Matter Around Us Pure?', 'Atoms and Molecules', 'Structure of Atom'] },
        { unit: 'Unit 2: Living World', topics: ['Cell — Basic Unit of Life', 'Tissues', 'Diversity in Living Organisms', 'Why Do We Fall Ill?'] },
        { unit: 'Unit 3: Motion & Force', topics: ['Motion', 'Force and Laws of Motion', 'Gravitation', 'Work and Energy'] },
        { unit: 'Unit 4: Environment', topics: ['Natural Resources', 'Improvement in Food Resources'] },
      ]
    },
    {
      name: 'English', icon: '📖', teacher: 'Jenny Wilson', progress: 80,
      color: '#d4c49a',
      syllabus: [
        { unit: 'Unit 1: Prose', topics: ['The Fun They Had', 'The Sound of Music', 'The Little Girl', 'A Truly Beautiful Mind'] },
        { unit: 'Unit 2: Poetry', topics: ['The Road Not Taken', 'Wind', 'Rain on the Roof', 'The Lake Isle of Innisfree'] },
        { unit: 'Unit 3: Grammar', topics: ['Tenses', 'Modals', 'Subject-Verb Agreement', 'Reported Speech', 'Active-Passive Voice'] },
        { unit: 'Unit 4: Writing', topics: ['Letter Writing', 'Essay Writing', 'Story Writing', 'Notice & Message Writing'] },
      ]
    },
    {
      name: 'Social Science', icon: '🌍', teacher: 'Dr. Sarah Jenkins', progress: 58,
      color: '#a08050',
      syllabus: [
        { unit: 'Unit 1: History', topics: ['The French Revolution', 'Socialism in Europe', 'Nazism and the Rise of Hitler', 'Forest Society and Colonialism'] },
        { unit: 'Unit 2: Geography', topics: ['India — Size and Location', 'Physical Features of India', 'Drainage', 'Climate', 'Natural Vegetation'] },
        { unit: 'Unit 3: Civics', topics: ['What is Democracy?', 'Constitutional Design', 'Electoral Politics', 'Working of Institutions'] },
        { unit: 'Unit 4: Economics', topics: ['The Story of Village Palampur', 'People as Resource', 'Poverty as a Challenge', 'Food Security in India'] },
      ]
    },
    {
      name: 'Hindi', icon: '🇮🇳', teacher: 'Mrs. Priya Sharma', progress: 70,
      color: '#c4a060',
      syllabus: [
        { unit: 'Unit 1: गद्य खंड', topics: ['दो बैलों की कथा', 'ल्हासा की ओर', 'उपभोक्तावाद की संस्कृति', 'साँवले सपनों की याद'] },
        { unit: 'Unit 2: काव्य खंड', topics: ['सखियाँ एवं सबद', 'वाख', 'रसखान के सवैये', 'कबीर की साखियाँ'] },
        { unit: 'Unit 3: व्याकरण', topics: ['वर्ण विचार', 'शब्द विचार', 'वाक्य विचार', 'अलंकार', 'छंद'] },
      ]
    },
    {
      name: 'Computer Science', icon: '💻', teacher: 'Mr. Raj Kumar', progress: 85,
      color: '#9a8a60',
      syllabus: [
        { unit: 'Unit 1: Fundamentals', topics: ['Introduction to Computers', 'Number Systems', 'Boolean Logic', 'Computer Memory'] },
        { unit: 'Unit 2: Programming', topics: ['Introduction to Python', 'Variables & Data Types', 'Control Structures', 'Functions', 'Lists & Tuples'] },
        { unit: 'Unit 3: Web Tech', topics: ['HTML Basics', 'CSS Styling', 'Introduction to JavaScript', 'Building Web Pages'] },
        { unit: 'Unit 4: Cyber Safety', topics: ['Internet Safety', 'Cyber Crime', 'Digital Footprint', 'Intellectual Property'] },
      ]
    },
  ];

  if (selectedSubject) {
    const subj = subjects.find(s => s.name === selectedSubject);
    return (
      <div>
        <button className="sd-back-btn" onClick={() => setSelectedSubject(null)}>← Back to Courses</button>
        <div className="sd-section-card" style={{ marginTop: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <span style={{ fontSize: '40px' }}>{subj.icon}</span>
            <div>
              <h2 style={{ margin: 0, color: subj.color }}>{subj.name} — Syllabus</h2>
              <p className="text-secondary" style={{ margin: 0 }}>Teacher: {subj.teacher}</p>
            </div>
          </div>
          {subj.syllabus.map((unit, idx) => (
            <div key={idx} className="sd-syllabus-unit">
              <h4 style={{ color: subj.color, marginBottom: '8px' }}>{unit.unit}</h4>
              <ul className="sd-syllabus-topics">
                {unit.topics.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="sd-page-grid">
        {subjects.map((subj, idx) => (
          <div key={idx} className="sd-course-card" onClick={() => setSelectedSubject(subj.name)}>
            <div className="sd-course-icon">{subj.icon}</div>
            <h3 style={{ color: subj.color }}>{subj.name}</h3>
            <p className="text-secondary" style={{ fontSize: '0.85rem' }}>Teacher: {subj.teacher}</p>
            <div className="sd-progress-bar">
              <div className="sd-progress-fill" style={{ width: `${subj.progress}%`, background: subj.color }}></div>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{subj.progress}% completed</p>
            <button className="sd-view-btn" style={{ borderColor: subj.color, color: subj.color }}>View Syllabus →</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Material Page ──
export function StudentMaterial() {
  const [tab, setTab] = useState('books');
  const [selectedSubject, setSelectedSubject] = useState(null);

  const books = [
    { title: 'R.D. Sharma Mathematics', subject: 'Maths', link: 'https://www.google.com/search?q=RD+Sharma+Mathematics+Class+9', desc: 'Comprehensive textbook for CBSE Mathematics' },
    { title: 'H.C. Verma Concepts of Physics', subject: 'Science', link: 'https://www.google.com/search?q=HC+Verma+Concepts+of+Physics', desc: 'In-depth physics concepts and problems' },
    { title: 'Wren & Martin English Grammar', subject: 'English', link: 'https://www.google.com/search?q=Wren+and+Martin+English+Grammar', desc: 'Classic English grammar reference' },
    { title: 'S.Chand Science', subject: 'Science', link: 'https://www.google.com/search?q=S+Chand+Science+Class+9', desc: 'Popular science textbook with experiments' },
    { title: 'R.S. Aggarwal Maths', subject: 'Maths', link: 'https://www.google.com/search?q=RS+Aggarwal+Maths+Class+9', desc: 'Extra practice questions and solved examples' },
    { title: 'NCERT Social Science', subject: 'Social Science', link: 'https://www.google.com/search?q=NCERT+Social+Science+Class+9', desc: 'Official NCERT textbook for Social Studies' },
  ];

  const subjectsForNotes = ['Mathematics', 'Science', 'English', 'Social Science', 'Hindi', 'Computer Science'];

  const notesData = {
    'Mathematics': [
      { title: 'Number Systems — Complete Notes', content: 'Real numbers include rational and irrational numbers.\n\n• Natural Numbers (N): 1, 2, 3…\n• Whole Numbers (W): 0, 1, 2, 3…\n• Integers (Z): …-2, -1, 0, 1, 2…\n• Rational Numbers (Q): p/q where q ≠ 0\n• Irrational Numbers: √2, π, e\n\nEvery real number is represented by a unique point on the number line.\n\nDecimal Expansion:\n- Terminating: 1/4 = 0.25\n- Non-terminating repeating: 1/3 = 0.333...\n- Non-terminating non-repeating: √2 = 1.41421...' },
      { title: 'Polynomials — Key Formulas', content: 'Algebraic Identities:\n\n• (a+b)² = a² + 2ab + b²\n• (a-b)² = a² - 2ab + b²\n• a² - b² = (a+b)(a-b)\n• (a+b+c)² = a² + b² + c² + 2ab + 2bc + 2ca\n• a³ + b³ = (a+b)(a² - ab + b²)\n• a³ - b³ = (a-b)(a² + ab + b²)\n\nRemainder Theorem: If p(x) is divided by (x-a), remainder = p(a).\nFactor Theorem: (x-a) is a factor of p(x) if p(a) = 0.' },
      { title: 'Geometry — Lines & Angles', content: 'Types of Angles:\n• Acute: 0° < θ < 90°\n• Right: θ = 90°\n• Obtuse: 90° < θ < 180°\n• Straight: θ = 180°\n\nProperties:\n• Vertically opposite angles are equal\n• Sum of angles on a straight line = 180°\n• Exterior angle = sum of opposite interior angles\n• Sum of angles of a triangle = 180°' },
    ],
    'Science': [
      { title: 'Matter in Our Surroundings', content: 'States of Matter:\n\n1. Solid: Fixed shape, fixed volume, particles tightly packed\n2. Liquid: No fixed shape, fixed volume, particles less tightly packed\n3. Gas: No fixed shape, no fixed volume, particles move freely\n\nChanges of State:\n• Melting: Solid → Liquid (absorbs heat)\n• Boiling: Liquid → Gas (absorbs heat)\n• Condensation: Gas → Liquid (releases heat)\n• Freezing: Liquid → Solid (releases heat)\n• Sublimation: Solid → Gas directly' },
      { title: 'Atoms and Molecules', content: 'Dalton\'s Atomic Theory:\n• All matter is made of atoms\n• Atoms are indivisible\n• Atoms of same element are identical\n\nAtomic Mass Unit (amu): 1/12 of mass of C-12 atom\n\nMole Concept:\n• 1 mole = 6.022 × 10²³ particles (Avogadro\'s Number)\n• Molar mass = mass of 1 mole of substance\n• Number of moles = Given mass / Molar mass' },
    ],
    'English': [
      { title: 'Tenses — Complete Guide', content: 'Present Tense:\n• Simple Present: I write\n• Present Continuous: I am writing\n• Present Perfect: I have written\n• Present Perfect Continuous: I have been writing\n\nPast Tense:\n• Simple Past: I wrote\n• Past Continuous: I was writing\n• Past Perfect: I had written\n• Past Perfect Continuous: I had been writing\n\nFuture Tense:\n• Simple Future: I will write\n• Future Continuous: I will be writing\n• Future Perfect: I will have written' },
      { title: 'Letter Writing Format', content: 'Formal Letter Format:\n\n1. Sender\'s Address (top left)\n2. Date\n3. Receiver\'s Address\n4. Subject line\n5. Salutation: Dear Sir/Madam\n6. Body (3 paragraphs):\n   - Introduction: Purpose of writing\n   - Details: Main content\n   - Conclusion: Action expected\n7. Closing: Yours faithfully\n8. Signature & Name' },
    ],
    'Social Science': [
      { title: 'The French Revolution', content: 'Key Events:\n\n1789: Storming of the Bastille\n1791: New Constitution — Constitutional Monarchy\n1792: France becomes a Republic\n1793-94: Reign of Terror under Robespierre\n1799: Napoleon becomes Emperor\n\nImportant Concepts:\n• Estates System: Clergy, Nobility, Common People\n• Declaration of Rights of Man and Citizen\n• Abolition of slavery in French colonies\n• Women\'s role in the Revolution' },
    ],
    'Hindi': [
      { title: 'दो बैलों की कथा — सारांश', content: 'लेखक: प्रेमचंद\n\nयह कहानी हीरा और मोती नामक दो बैलों की है जो गहरे मित्र हैं।\n\nमुख्य बिंदु:\n• झूरी के बैल हीरा और मोती की मित्रता\n• गया के यहाँ भेजे जाने पर उनका विरोध\n• कांजीहौस से भागने की कोशिश\n• अंत में झूरी के पास वापसी\n\nसंदेश: स्वतंत्रता सबका जन्मसिद्ध अधिकार है।' },
    ],
    'Computer Science': [
      { title: 'Python Basics', content: 'Data Types:\n• int: 10, -5\n• float: 3.14, -2.5\n• str: "Hello", \'World\'\n• bool: True, False\n• list: [1, 2, 3]\n• tuple: (1, 2, 3)\n• dict: {"key": "value"}\n\nControl Structures:\n• if-elif-else\n• for loop\n• while loop\n\nFunctions:\ndef greet(name):\n    return f"Hello, {name}!"' },
    ],
  };

  const samplePapers = [
    { title: 'Mathematics — Mid-Term Paper 2025', subject: 'Maths', link: 'https://www.google.com/search?q=CBSE+Class+9+Maths+Sample+Paper', marks: 80, duration: '3 hours' },
    { title: 'Science — Annual Exam Paper 2025', subject: 'Science', link: 'https://www.google.com/search?q=CBSE+Class+9+Science+Sample+Paper', marks: 80, duration: '3 hours' },
    { title: 'English — Term 1 Paper 2025', subject: 'English', link: 'https://www.google.com/search?q=CBSE+Class+9+English+Sample+Paper', marks: 80, duration: '3 hours' },
    { title: 'Social Science — Pre-Board Paper', subject: 'SST', link: 'https://www.google.com/search?q=CBSE+Class+9+Social+Science+Sample+Paper', marks: 80, duration: '3 hours' },
    { title: 'Hindi — Unit Test Paper', subject: 'Hindi', link: 'https://www.google.com/search?q=CBSE+Class+9+Hindi+Sample+Paper', marks: 40, duration: '1.5 hours' },
    { title: 'Computer Science — Practical Paper', subject: 'CS', link: 'https://www.google.com/search?q=CBSE+Class+9+Computer+Science+Sample+Paper', marks: 50, duration: '2 hours' },
  ];

  return (
    <div>
      <div className="sd-tab-bar">
        <button className={`sd-tab ${tab === 'books' ? 'active' : ''}`} onClick={() => { setTab('books'); setSelectedSubject(null); }}>📚 Reference Books</button>
        <button className={`sd-tab ${tab === 'notes' ? 'active' : ''}`} onClick={() => { setTab('notes'); setSelectedSubject(null); }}>📝 Notes</button>
        <button className={`sd-tab ${tab === 'papers' ? 'active' : ''}`} onClick={() => { setTab('papers'); setSelectedSubject(null); }}>📄 Sample Papers</button>
      </div>

      {tab === 'books' && (
        <div className="sd-page-grid">
          {books.map((b, i) => (
            <div key={i} className="sd-material-card">
              <div className="sd-material-badge">{b.subject}</div>
              <h3>{b.title}</h3>
              <p className="text-secondary">{b.desc}</p>
              <a href={b.link} target="_blank" rel="noreferrer" className="sd-link-btn">Open Book →</a>
            </div>
          ))}
        </div>
      )}

      {tab === 'notes' && !selectedSubject && (
        <div className="sd-page-grid">
          {subjectsForNotes.map((s, i) => (
            <div key={i} className="sd-course-card" onClick={() => setSelectedSubject(s)}>
              <div className="sd-course-icon">{['📐', '🔬', '📖', '🌍', '🇮🇳', '💻'][i]}</div>
              <h3>{s}</h3>
              <p className="text-secondary" style={{ fontSize: '0.85rem' }}>{(notesData[s] || []).length} notes available</p>
              <button className="sd-view-btn">View Notes →</button>
            </div>
          ))}
        </div>
      )}

      {tab === 'notes' && selectedSubject && (
        <div>
          <button className="sd-back-btn" onClick={() => setSelectedSubject(null)}>← Back to Subjects</button>
          <h3 style={{ margin: '16px 0', color: '#b89a5a' }}>{selectedSubject} — Notes</h3>
          {(notesData[selectedSubject] || []).map((note, i) => (
            <div key={i} className="sd-note-card">
              <h4>{note.title}</h4>
              <pre className="sd-note-content">{note.content}</pre>
            </div>
          ))}
          {(!notesData[selectedSubject] || notesData[selectedSubject].length === 0) && (
            <div className="sd-empty">No notes available for this subject yet.</div>
          )}
        </div>
      )}

      {tab === 'papers' && (
        <div className="sd-page-grid">
          {samplePapers.map((p, i) => (
            <div key={i} className="sd-material-card">
              <div className="sd-material-badge">{p.subject}</div>
              <h3>{p.title}</h3>
              <div style={{ display: 'flex', gap: '16px', margin: '8px 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <span>📊 Marks: {p.marks}</span>
                <span>⏱️ {p.duration}</span>
              </div>
              <a href={p.link} target="_blank" rel="noreferrer" className="sd-link-btn">Download Paper →</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Lectures Page ──
export function StudentLectures() {
  const lectures = [
    { title: 'Number Systems — Intro to Real Numbers', subject: 'Mathematics', date: 'Mar 10, 2026', duration: '45 min', status: 'Completed', video: '#' },
    { title: 'Atoms & Molecules — Atomic Theory', subject: 'Science', date: 'Mar 10, 2026', duration: '50 min', status: 'Completed', video: '#' },
    { title: 'The French Revolution — Overview', subject: 'Social Science', date: 'Mar 9, 2026', duration: '40 min', status: 'Completed', video: '#' },
    { title: 'Polynomials — Factoring Techniques', subject: 'Mathematics', date: 'Mar 11, 2026', duration: '45 min', status: 'Live Now', video: '#' },
    { title: 'Motion — Speed & Velocity', subject: 'Science', date: 'Mar 12, 2026', duration: '50 min', status: 'Upcoming', video: '#' },
    { title: 'Tenses — Past Perfect', subject: 'English', date: 'Mar 12, 2026', duration: '35 min', status: 'Upcoming', video: '#' },
    { title: 'Python — Control Structures', subject: 'Computer Science', date: 'Mar 13, 2026', duration: '55 min', status: 'Upcoming', video: '#' },
    { title: 'India — Physical Features', subject: 'Social Science', date: 'Mar 14, 2026', duration: '40 min', status: 'Upcoming', video: '#' },
  ];

  return (
    <div>
      {lectures.map((l, i) => (
        <div key={i} className="sd-lecture-row">
          <div className="sd-lecture-icon">{l.status === 'Live Now' ? '🔴' : l.status === 'Completed' ? '✅' : '📅'}</div>
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: 0 }}>{l.title}</h4>
            <p className="text-secondary" style={{ margin: 0, fontSize: '0.85rem' }}>{l.subject} • {l.date} • {l.duration}</p>
          </div>
          <span className={`sd-status-pill ${l.status === 'Live Now' ? 'live' : l.status === 'Completed' ? 'done' : 'upcoming'}`}>{l.status}</span>
          <a href={l.video} className="sd-view-btn" style={{ marginLeft: '12px' }}>{l.status === 'Completed' ? 'Replay' : l.status === 'Live Now' ? 'Join' : 'Remind'}</a>
        </div>
      ))}
    </div>
  );
}

// ── Test & Exams Page ──
export function StudentTestExams() {
  const exams = [
    { title: 'Mathematics Mid-Term', date: 'Mar 18, 2026', time: '10:00 AM - 1:00 PM', marks: 80, status: 'Upcoming', score: null },
    { title: 'Science Practical', date: 'Mar 22, 2026', time: '9:00 AM - 11:30 AM', marks: 30, status: 'Upcoming', score: null },
    { title: 'English Literature', date: 'Mar 25, 2026', time: '2:00 PM - 4:00 PM', marks: 80, status: 'Upcoming', score: null },
    { title: 'Hindi Unit Test', date: 'Feb 28, 2026', time: '10:00 AM - 11:30 AM', marks: 40, status: 'Completed', score: 32 },
    { title: 'Mathematics Unit Test', date: 'Feb 20, 2026', time: '10:00 AM - 12:00 PM', marks: 50, status: 'Completed', score: 41 },
    { title: 'Computer Science Practical', date: 'Feb 15, 2026', time: '9:00 AM - 10:30 AM', marks: 50, status: 'Completed', score: 45 },
    { title: 'Social Science Quiz', date: 'Feb 10, 2026', time: '2:00 PM - 2:45 PM', marks: 20, status: 'Completed', score: 16 },
  ];

  return (
    <div>
      <h3 style={{ color: '#b89a5a', marginBottom: '16px' }}>📅 Upcoming Exams</h3>
      {exams.filter(e => e.status === 'Upcoming').map((e, i) => (
        <div key={i} className="sd-exam-row">
          <div className="sd-exam-row-icon">📝</div>
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: 0 }}>{e.title}</h4>
            <p className="text-secondary" style={{ margin: 0, fontSize: '0.85rem' }}>{e.date} • {e.time} • Total: {e.marks} marks</p>
          </div>
          <span className="sd-status-pill upcoming">Upcoming</span>
        </div>
      ))}
      <h3 style={{ color: '#b89a5a', margin: '24px 0 16px' }}>✅ Past Results</h3>
      {exams.filter(e => e.status === 'Completed').map((e, i) => (
        <div key={i} className="sd-exam-row">
          <div className="sd-exam-row-icon">📊</div>
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: 0 }}>{e.title}</h4>
            <p className="text-secondary" style={{ margin: 0, fontSize: '0.85rem' }}>{e.date} • {e.time}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: e.score / e.marks >= 0.7 ? '#10b981' : e.score / e.marks >= 0.5 ? '#b89a5a' : '#ef4444' }}>{e.score}/{e.marks}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{Math.round(e.score / e.marks * 100)}%</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Report Card Page ──
export function StudentReportCard({ user }) {
  const subjects = [
    { name: 'Mathematics', midterm: 38, annual: 65, practical: null, total: null, max: 100, grade: '' },
    { name: 'Science', midterm: 32, annual: 58, practical: 25, total: null, max: 100, grade: '' },
    { name: 'English', midterm: 35, annual: 62, practical: null, total: null, max: 100, grade: '' },
    { name: 'Social Science', midterm: 28, annual: 55, practical: null, total: null, max: 100, grade: '' },
    { name: 'Hindi', midterm: 34, annual: 60, practical: null, total: null, max: 100, grade: '' },
    { name: 'Computer Science', midterm: 40, annual: 70, practical: 28, total: null, max: 100, grade: '' },
  ];

  subjects.forEach(s => {
    const t = s.midterm + s.annual + (s.practical || 0);
    const mx = s.practical !== null ? 150 : 100;
    const pct = (t / mx) * 100;
    s.total = t;
    s.max = mx;
    s.grade = pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B+' : pct >= 60 ? 'B' : pct >= 50 ? 'C' : pct >= 33 ? 'D' : 'F';
  });

  const grandTotal = subjects.reduce((a, s) => a + s.total, 0);
  const grandMax = subjects.reduce((a, s) => a + s.max, 0);
  const pct = Math.round((grandTotal / grandMax) * 100);

  return (
    <div>
      <div className="sd-section-card" style={{ marginBottom: '20px', textAlign: 'center' }}>
        <h2 style={{ color: '#b89a5a' }}>📋 Report Card — Academic Year 2025-26</h2>
        <p className="text-secondary">Student: {user.name} • Overall: {pct}% • Grade: {pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B+' : pct >= 60 ? 'B' : pct >= 50 ? 'C' : 'D'}</p>
      </div>
      <div className="sd-section-card">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '12px', borderBottom: '1px solid rgba(184,154,90,0.2)', color: '#b89a5a' }}>Subject</th>
              <th style={{ padding: '12px', borderBottom: '1px solid rgba(184,154,90,0.2)', color: '#b89a5a' }}>Mid-Term</th>
              <th style={{ padding: '12px', borderBottom: '1px solid rgba(184,154,90,0.2)', color: '#b89a5a' }}>Annual</th>
              <th style={{ padding: '12px', borderBottom: '1px solid rgba(184,154,90,0.2)', color: '#b89a5a' }}>Practical</th>
              <th style={{ padding: '12px', borderBottom: '1px solid rgba(184,154,90,0.2)', color: '#b89a5a' }}>Total</th>
              <th style={{ padding: '12px', borderBottom: '1px solid rgba(184,154,90,0.2)', color: '#b89a5a' }}>Grade</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((s, i) => (
              <tr key={i}>
                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{s.name}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>{s.midterm}/40</td>
                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>{s.annual}/80</td>
                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>{s.practical !== null ? `${s.practical}/30` : '—'}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', fontWeight: 600 }}>{s.total}/{s.max}</td>
                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', fontWeight: 700, color: s.grade === 'A+' || s.grade === 'A' ? '#10b981' : s.grade === 'B+' || s.grade === 'B' ? '#b89a5a' : '#ef4444' }}>{s.grade}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="4" style={{ padding: '12px', fontWeight: 700, color: '#b89a5a' }}>Grand Total</td>
              <td style={{ padding: '12px', textAlign: 'center', fontWeight: 700, color: '#b89a5a' }}>{grandTotal}/{grandMax}</td>
              <td style={{ padding: '12px', textAlign: 'center', fontWeight: 700, color: '#b89a5a' }}>{pct}%</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

// ── Assignments Page ──
export function StudentAssignments({ user }) {
  const [filter, setFilter] = useState('all');
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadingId, setUploadingId] = useState(null);

  const fetchAssignments = () => {
    setLoading(true);
    fetch(`/api/student/${user.id}/assignments`)
      .then(res => res.json())
      .then(data => {
        setAssignments(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch assignments", err);
        setLoading(false);
      });
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (user?.id) fetchAssignments();
  }, [user]);

  const handleFileUpload = (e, assignmentId) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingId(assignmentId);
    
    // Simulate upload delay
    setTimeout(() => {
      fetch(`/api/student/${user.id}/assignments/${assignmentId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileUrl: `https://example.com/uploads/${file.name}` })
      })
      .then(res => res.json())
      .then(() => {
        setUploadingId(null);
        fetchAssignments(); // Refresh list after submit
      })
      .catch(err => {
        console.error("Failed to submit assignment", err);
        setUploadingId(null);
      });
    }, 800);
  };

  if (loading) return <div className="loader" style={{ textAlign: 'center', margin: '40px 0', color: '#b89a5a' }}>Loading assignments...</div>;

  const filtered = filter === 'all' ? assignments : assignments.filter(a => a.status.toLowerCase() === filter);

  return (
    <div>
      <div className="sd-tab-bar">
        <button className={`sd-tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All ({assignments.length})</button>
        <button className={`sd-tab ${filter === 'pending' ? 'active' : ''}`} onClick={() => setFilter('pending')}>Pending ({assignments.filter(a => a.status === 'Pending').length})</button>
        <button className={`sd-tab ${filter === 'submitted' ? 'active' : ''}`} onClick={() => setFilter('submitted')}>Submitted ({assignments.filter(a => a.status === 'Submitted').length})</button>
        <button className={`sd-tab ${filter === 'graded' ? 'active' : ''}`} onClick={() => setFilter('graded')}>Graded ({assignments.filter(a => a.status === 'Graded').length})</button>
      </div>
      {filtered.length === 0 && (
        <div className="sd-empty">No assignments found for this filter.</div>
      )}
      {filtered.map((a, i) => (
        <div key={i} className="sd-lecture-row" style={{ alignItems: 'flex-start' }}>
          <div className="sd-lecture-icon" style={{ marginTop: '0' }}>{a.status === 'Pending' ? '⏳' : a.status === 'Submitted' ? '📤' : '✅'}</div>
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 4px 0' }}>{a.title}</h4>
            <p className="text-secondary" style={{ margin: '0 0 12px 0', fontSize: '0.85rem' }}>
              {a.subject} • Due: {new Date(a.dueDate).toLocaleDateString()} • Priority: {a.priority}
            </p>
            
            {a.status === 'Pending' && (
              <div className="sd-upload-area">
                <label className="sd-file-upload">
                  <input type="file" onChange={(e) => handleFileUpload(e, a.id)} disabled={uploadingId === a.id} />
                  <span>{uploadingId === a.id ? 'Uploading...' : '📎 Attach File & Submit'}</span>
                </label>
              </div>
            )}
            
            {a.status !== 'Pending' && a.fileUrl && (
              <a href={a.fileUrl} target="_blank" rel="noreferrer" className="text-secondary" style={{ fontSize: '0.85rem', textDecoration: 'underline' }}>
                📎 View Submitted File
              </a>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <span className={`sd-status-pill ${a.status === 'Pending' ? 'upcoming' : a.status === 'Submitted' ? 'live' : 'done'}`}>{a.status}</span>
            {a.score && <div style={{ fontWeight: 700, color: '#10b981', fontSize: '1.1rem' }}>Score: {a.score}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Analytics Page ──
export function StudentAnalytics() {
  const subjectScores = [
    { subject: 'Mathematics', score: 72, trend: '+5%' },
    { subject: 'Science', score: 65, trend: '+3%' },
    { subject: 'English', score: 80, trend: '+8%' },
    { subject: 'Social Science', score: 58, trend: '-2%' },
    { subject: 'Hindi', score: 70, trend: '+4%' },
    { subject: 'Computer Science', score: 85, trend: '+10%' },
  ];

  const stats = [
    { label: 'Overall Rank', value: '#12', icon: '🏆' },
    { label: 'Attendance', value: '89%', icon: '📅' },
    { label: 'Assignments Done', value: '24/30', icon: '📋' },
    { label: 'Avg Score', value: '72%', icon: '📊' },
  ];

  return (
    <div>
      <div className="sd-stats-row">
        {stats.map((s, i) => (
          <div key={i} className="sd-stat-card">
            <div style={{ fontSize: '32px' }}>{s.icon}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#b89a5a' }}>{s.value}</div>
            <div className="text-secondary" style={{ fontSize: '0.85rem' }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div className="sd-section-card" style={{ marginTop: '20px' }}>
        <h3 style={{ color: '#b89a5a', marginBottom: '16px' }}>Subject-wise Performance</h3>
        {subjectScores.map((s, i) => (
          <div key={i} style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span>{s.subject}</span>
              <span style={{ color: s.trend.startsWith('+') ? '#10b981' : '#ef4444', fontWeight: 600 }}>{s.score}% ({s.trend})</span>
            </div>
            <div className="sd-progress-bar" style={{ height: '10px' }}>
              <div className="sd-progress-fill" style={{ width: `${s.score}%`, background: `hsl(${s.score * 1.2}, 60%, 50%)` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Noticeboard Page ──
export function StudentNoticeboard() {
  const notices = [
    { title: 'Annual Sports Day — March 20th', date: 'Mar 11, 2026', category: 'Event', content: 'All students are invited to participate in the Annual Sports Day. Events include 100m dash, relay race, long jump, and tug of war. Registration ends March 15th.', priority: 'important' },
    { title: 'Parent-Teacher Meeting Scheduled', date: 'Mar 10, 2026', category: 'Academic', content: 'PTM will be held on March 22nd from 10 AM to 1 PM. Parents are requested to attend with the student\'s report card and diary.', priority: 'important' },
    { title: 'Science Exhibition — Submit Projects', date: 'Mar 9, 2026', category: 'Academic', content: 'The annual Science Exhibition will take place on April 5th. Students must submit their project proposals by March 25th to their science teacher.' },
    { title: 'Library: New Books Arrived', date: 'Mar 8, 2026', category: 'General', content: 'The school library has received 200+ new books covering fiction, science, and reference materials. Visit the library during free periods.' },
    { title: 'Holiday Notice — Holi Festival', date: 'Mar 7, 2026', category: 'Holiday', content: 'School will remain closed on March 14th on account of Holi. Classes resume on March 15th.' },
    { title: 'Fee Reminder — Last Date March 31st', date: 'Mar 5, 2026', category: 'Admin', content: 'Kindly clear all pending fee dues before the end of March to avoid late fee charges.' },
    { title: 'Coding Competition — Register Now', date: 'Mar 3, 2026', category: 'Event', content: 'Inter-school Coding Competition on April 10th. Register with the CS department. Top 3 winners get certificates and prizes.' },
  ];

  return (
    <div>
      {notices.map((n, i) => (
        <div key={i} className={`sd-notice-card ${n.priority === 'important' ? 'important' : ''}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span className="sd-material-badge">{n.category}</span>
            <span className="text-secondary" style={{ fontSize: '0.8rem' }}>{n.date}</span>
          </div>
          <h4 style={{ margin: '0 0 8px 0' }}>{n.title}</h4>
          <p className="text-secondary" style={{ lineHeight: '1.5', fontSize: '0.9rem' }}>{n.content}</p>
        </div>
      ))}
    </div>
  );
}

// ── Settings Page ──
export function StudentSettings({ user }) {
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState('English');

  return (
    <div>
      <div className="sd-section-card" style={{ marginBottom: '20px' }}>
        <h3 style={{ color: '#b89a5a', marginBottom: '16px' }}>👤 Profile Settings</h3>
        <div className="sd-settings-grid">
          <div className="sd-setting-item"><label>Full Name</label><input className="login-input" defaultValue={user.name} readOnly /></div>
          <div className="sd-setting-item"><label>Role</label><input className="login-input" defaultValue={user.role} readOnly /></div>
          <div className="sd-setting-item"><label>Email</label><input className="login-input" defaultValue={`${user.name.toLowerCase().replace(/\s/g, '.')}@school.edu`} readOnly /></div>
          <div className="sd-setting-item"><label>Student ID</label><input className="login-input" defaultValue={`STU-${String(user.id).padStart(4, '0')}`} readOnly /></div>
        </div>
      </div>
      <div className="sd-section-card" style={{ marginBottom: '20px' }}>
        <h3 style={{ color: '#b89a5a', marginBottom: '16px' }}>🔔 Preferences</h3>
        <div className="sd-toggle-row"><span>Push Notifications</span><label className="sd-toggle"><input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} /><span className="sd-slider"></span></label></div>
        <div className="sd-toggle-row"><span>Email Alerts</span><label className="sd-toggle"><input type="checkbox" checked={emailAlerts} onChange={() => setEmailAlerts(!emailAlerts)} /><span className="sd-slider"></span></label></div>
        <div className="sd-toggle-row"><span>Dark Mode</span><label className="sd-toggle"><input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} /><span className="sd-slider"></span></label></div>
        <div className="sd-toggle-row">
          <span>Language</span>
          <select className="login-input" style={{ width: 'auto' }} value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option>English</option><option>Hindi</option><option>Tamil</option><option>Telugu</option>
          </select>
        </div>
      </div>
      <div className="sd-section-card">
        <h3 style={{ color: '#b89a5a', marginBottom: '16px' }}>🔒 Security</h3>
        <button className="sd-view-btn" style={{ marginRight: '12px' }}>Change Password</button>
        <button className="sd-view-btn">Export My Data</button>
      </div>
    </div>
  );
}
