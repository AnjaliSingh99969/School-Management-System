const express = require('express');
const cors = require('cors');
const data = require('./assets/school_data.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'School Management System API is running', status: 'ok' });
});

// Main school info
app.get('/api/school', (req, res) => {
  res.json(data.school);
});

// Summary metrics
app.get('/api/summary', (req, res) => {
  res.json(data.summary);
});

// Teachers list
app.get('/api/teachers', (req, res) => {
  res.json(data.teachers);
});

// Students list
app.get('/api/students', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50; // default 50 students per page for frontend performance
  const search = req.query.search ? req.query.search.toLowerCase() : '';

  const grade = req.query.grade;
  const house = req.query.house;
  const status = req.query.status;

  let students = data.students;

  if (search) {
    students = students.filter(s =>
      s.first_name.toLowerCase().includes(search) ||
      s.last_name.toLowerCase().includes(search) ||
      (s.admission_number && s.admission_number.toLowerCase().includes(search)) ||
      (s.grade_level && s.grade_level.toLowerCase().includes(search))
    );
  }

  if (grade && grade !== 'All') {
    students = students.filter(s => (s.class === grade || s.grade_level === grade));
  }

  if (house && house !== 'All') {
    students = students.filter(s => s.house === house);
  }

  if (status && status !== 'All') {
    students = students.filter(s => s.status === status);
  }

  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const results = {};

  if (endIndex < students.length) {
    results.next = {
      page: page + 1,
      limit: limit
    };
  }

  if (startIndex > 0) {
    results.previous = {
      page: page - 1,
      limit: limit
    };
  }

  results.total = students.length;
  results.totalPages = Math.ceil(students.length / limit);
  results.results = students.slice(startIndex, endIndex);

  res.json(results);
});

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Teacher Dashboard Data
app.get('/api/teacher/dashboard/:teacherId', async (req, res) => {
  const teacherId = parseInt(req.params.teacherId) || 1; // Default to 1 if not provided
  try {
    const teacher = await prisma.teacher.findUnique({
      where: { id: teacherId }
    });
    
    // Generate some mock attendance data if none exists in db for simplicity
    const attendance = [
      { name: 'Mon', present: 30, absent: 2 },
      { name: 'Tue', present: 28, absent: 4 },
      { name: 'Wed', present: 31, absent: 1 },
      { name: 'Thu', present: 29, absent: 3 },
      { name: 'Fri', present: 32, absent: 0 },
    ];

    const performanceRate = 92; // Mocked score

    const bestLessons = await prisma.lesson.findMany({
      where: { teacherId: teacherId, isBest: true },
      take: 3
    });

    // If no lessons, mock some
    const finalLessons = bestLessons.length > 0 ? bestLessons : [
      { id: 1, title: 'Introduction to React', rating: 4.8, date: new Date() },
      { id: 2, title: 'Advanced State Management', rating: 4.9, date: new Date() },
      { id: 3, title: 'Building REST APIs', rating: 4.7, date: new Date() }
    ];

    res.json({
      teacherName: teacher ? teacher.fullName : 'Sarah Jenkins',
      attendance,
      performanceRate,
      bestLessons: finalLessons
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Teacher Materials
app.get('/api/teacher/materials/:teacherId', async (req, res) => {
  const teacherId = parseInt(req.params.teacherId) || 1;
  try {
    const materials = await prisma.material.findMany({
      where: { teacherId: teacherId }
    });

    const books = materials.filter(m => m.type === 'Book');
    const notes = materials.filter(m => m.type === 'Note');
    const syllabus = materials.filter(m => m.type === 'Syllabus');

    // Mock if empty
    res.json({
      books: books.length > 0 ? books : [{ id: 1, title: 'Clean Code', description: 'A Handbook of Agile Software Craftsmanship' }],
      notes: notes.length > 0 ? notes : [{ id: 1, title: 'React Hooks Cheatsheet', description: 'Quick reference for useEffect and useState', link: '#' }],
      syllabus: syllabus.length > 0 ? syllabus : [{ id: 1, title: 'Fall 2026 Semester', description: 'Full course outline' }]
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Student Dashboard
app.get('/api/student/dashboard/:id', async (req, res) => {
  const studentId = parseInt(req.params.id) || 1;
  try {
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      include: {
        progress: true,
        exams: { orderBy: { date: 'asc' } },
        studentTutors: { include: { tutor: true } },
        attendances: { orderBy: { date: 'desc' } }
      }
    });

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    // Performance from DB
    const performance = {
      score: student.progress ? student.progress.performance : 68
    };

    // Assignments count from DB
    const assignmentsCount = student.progress ? student.progress.assignments : 0;

    // Build attendance chart data grouped by day
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const attendanceMap = {};
    dayNames.forEach(d => { attendanceMap[d] = { name: d, Maths: 0, Science: 0, English: 0 }; });

    // Count present records per day per subject
    const dayCounts = {};
    dayNames.forEach(d => { dayCounts[d] = { Maths: 0, Science: 0, English: 0 }; });

    student.attendances.forEach(a => {
      const dayName = dayNames[new Date(a.date).getDay()];
      if (a.status === 'Present' && dayCounts[dayName] && dayCounts[dayName][a.subject] !== undefined) {
        dayCounts[dayName][a.subject] += 1;
      }
    });

    // Convert counts to percentage-like values (scale to 100)
    const maxCount = Math.max(1, ...Object.values(dayCounts).flatMap(d => Object.values(d)));
    const attendance = dayNames.map(d => ({
      name: d,
      Maths: Math.round((dayCounts[d].Maths / Math.max(1, maxCount)) * 100),
      Science: Math.round((dayCounts[d].Science / Math.max(1, maxCount)) * 100),
      English: Math.round((dayCounts[d].English / Math.max(1, maxCount)) * 100),
    }));

    // Exams from DB
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const exams = student.exams.map(e => ({
      id: e.id,
      date: `${new Date(e.date).getDate()} ${months[new Date(e.date).getMonth()]}`,
      time: `${e.startTime} - ${e.endTime}`,
      title: e.title,
    }));

    // Tutors from DB
    const tutors = student.studentTutors.map(st => ({
      id: st.tutor.id,
      name: st.tutor.name,
      subject: st.tutor.subject,
      avatar: st.tutor.avatar || 'https://i.pravatar.cc/150?img=1',
    }));

    res.json({
      studentName: student.fullName.split(' ')[0],
      studentFullName: student.fullName,
      studentClass: student.class,
      studentSection: student.section,
      performance,
      assignmentsCount,
      attendance,
      exams,
      tutors
    });

  } catch (error) {
    console.error("Student Dashboard error:", error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Dummy Login Endpoint
app.post('/api/login', async (req, res) => {
  const { role, username, password } = req.body;

  if (!role || !username || !password) {
    return res.status(400).json({ error: 'Role, username, and password are required' });
  }

  let userDetails = {
    role: role,
    name: username,
    id: role === 'Admin' ? 'ADM-001' : role === 'Teacher' ? 'TCH-001' : 'STU-001',
    avatar: role === 'Admin' ? 'https://i.pravatar.cc/150?img=11' :
      role === 'Teacher' ? 'https://i.pravatar.cc/150?img=33' :
        'https://i.pravatar.cc/150?img=12'
  };

  // For students, look up the real DB id
  if (role === 'Student') {
    try {
      const student = await prisma.student.findFirst({
        where: { fullName: { contains: username, mode: 'insensitive' } }
      });
      if (student) {
        userDetails.id = student.id;
        userDetails.name = student.fullName;
        userDetails.avatar = 'https://i.pravatar.cc/150?img=12';
      } else {
        // If no match, use first student in DB
        const firstStudent = await prisma.student.findFirst({ orderBy: { id: 'asc' } });
        if (firstStudent) {
          userDetails.id = firstStudent.id;
          userDetails.name = firstStudent.fullName;
        }
      }
    } catch (err) {
      console.error('Student lookup error:', err);
    }
  }

  // For teachers, look up real DB id
  if (role === 'Teacher') {
    try {
      const teacher = await prisma.teacher.findFirst({
        where: { fullName: { contains: username, mode: 'insensitive' } }
      });
      if (teacher) {
        userDetails.id = `TCH-${String(teacher.id).padStart(3, '0')}`;
        userDetails.name = teacher.fullName;
      }
    } catch (err) {
      console.error('Teacher lookup error:', err);
    }
  }

  res.json({
    success: true,
    message: 'Login successful',
    user: userDetails
  });
});

// --- Assignment Endpoints ---

// Get all assignments for a student
app.get('/api/student/:id/assignments', async (req, res) => {
  try {
    const studentId = parseInt(req.params.id);
    const assignments = await prisma.assignment.findMany({
      where: { studentId },
      orderBy: { dueDate: 'asc' }
    });
    res.json(assignments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
});

// Submit an assignment
app.post('/api/student/:id/assignments/:assignmentId/submit', async (req, res) => {
  try {
    const studentId = parseInt(req.params.id);
    const assignmentId = parseInt(req.params.assignmentId);
    
    // In a real app we'd process a file upload here (e.g. using multer)
    // For now we'll simulate it by updating the assignment record
    
    const updated = await prisma.assignment.updateMany({
      where: { 
        id: assignmentId,
        studentId: studentId 
      },
      data: {
        status: 'Submitted',
        fileUrl: req.body.fileUrl || 'https://example.com/dummy-submission.pdf'
      }
    });

    if (updated.count === 0) {
      return res.status(404).json({ error: 'Assignment not found or not belonging to student' });
    }

    res.json({ success: true, message: 'Assignment submitted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to submit assignment' });
  }
});

// Start the server
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
