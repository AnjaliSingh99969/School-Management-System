const path = require('path')
const fs = require('fs')
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  // Clear existing data in correct order (respect foreign keys)
  await prisma.studentTutor.deleteMany()
  await prisma.tutor.deleteMany()
  await prisma.exam.deleteMany()
  await prisma.studentAttendance.deleteMany()
  await prisma.studentProgress.deleteMany()
  await prisma.fee.deleteMany()
  await prisma.material.deleteMany()
  await prisma.lesson.deleteMany()
  await prisma.attendance.deleteMany()
  await prisma.teacher.deleteMany()
  await prisma.student.deleteMany()

  const dataPath = path.join(__dirname, '..', 'assets', 'school_data.json')
  const raw = fs.readFileSync(dataPath, 'utf-8')
  const parsed = JSON.parse(raw)

  const teachersJson = parsed.teachers || []
  const studentsJson = parsed.students || []

  // Seed teachers
  const teachers = teachersJson.map((t) => ({
    fullName: t.name,
    subject: Array.isArray(t.subjects_taught) && t.subjects_taught.length > 0 ? t.subjects_taught[0] : t.department || 'Unknown',
    classesTaught: t.class_assigned || 'N/A',
  }))
  await prisma.teacher.createMany({ data: teachers })

  // Seed students
  const students = studentsJson.map((s) => ({
    fullName: s.name || `${s.first_name} ${s.last_name}`,
    class: s.class || s.grade_level || 'Unknown',
    section: s.section || 'A',
    house: s.house || 'Blue House',
    status: s.status || 'Active',
  }))
  await prisma.student.createMany({ data: students })

  // Get created students
  const createdStudents = await prisma.student.findMany({ orderBy: { id: 'asc' } })

  // Seed StudentProgress for each student
  const progressData = createdStudents.map((s) => ({
    studentId: s.id,
    performance: Math.floor(Math.random() * 40) + 55, // 55-95
    assignments: Math.floor(Math.random() * 20) + 5,   // 5-25
  }))
  await prisma.studentProgress.createMany({ data: progressData })

  // Seed StudentAttendance for each student (last 7 days)
  const subjects = ['Maths', 'Science', 'English']
  const statuses = ['Present', 'Present', 'Present', 'Present', 'Absent'] // 80% present chance
  const attendanceData = []
  for (const student of createdStudents) {
    for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
      const date = new Date()
      date.setDate(date.getDate() - dayOffset)
      date.setHours(0, 0, 0, 0)
      for (const subject of subjects) {
        attendanceData.push({
          studentId: student.id,
          date: date,
          status: statuses[Math.floor(Math.random() * statuses.length)],
          subject: subject,
        })
      }
    }
  }
  // Insert in chunks to avoid hitting limits
  for (let i = 0; i < attendanceData.length; i += 500) {
    const chunk = attendanceData.slice(i, i + 500)
    await prisma.studentAttendance.createMany({ data: chunk })
  }

  // Seed Exams for each student
  const examTemplates = [
    { title: 'Mathematics Mid-Term', startTime: '12.00pm', endTime: '1.30pm' },
    { title: 'Science Practical', startTime: '10.00am', endTime: '12.30pm' },
    { title: 'English Literature', startTime: '2.00pm', endTime: '4.00pm' },
  ]
  const examData = []
  for (const student of createdStudents) {
    for (let i = 0; i < examTemplates.length; i++) {
      const examDate = new Date()
      examDate.setDate(examDate.getDate() + 7 + i * 10) // future exams
      examData.push({
        studentId: student.id,
        title: examTemplates[i].title,
        date: examDate,
        startTime: examTemplates[i].startTime,
        endTime: examTemplates[i].endTime,
      })
    }
  }
  for (let i = 0; i < examData.length; i += 500) {
    const chunk = examData.slice(i, i + 500)
    await prisma.exam.createMany({ data: chunk })
  }

  // Seed Tutors
  const tutors = await Promise.all([
    prisma.tutor.create({ data: { name: 'Jenny Wilson', subject: 'English', avatar: 'https://i.pravatar.cc/150?img=47' } }),
    prisma.tutor.create({ data: { name: 'Ronald Richards', subject: 'Social Science', avatar: 'https://i.pravatar.cc/150?img=59' } }),
    prisma.tutor.create({ data: { name: 'Brooklyn Simmons', subject: 'Maths', avatar: 'https://i.pravatar.cc/150?img=68' } }),
  ])

  // Link tutors to students
  const tutorLinkData = []
  for (const student of createdStudents) {
    for (const tutor of tutors) {
      tutorLinkData.push({
        studentId: student.id,
        tutorId: tutor.id,
      })
    }
  }
  for (let i = 0; i < tutorLinkData.length; i += 500) {
    const chunk = tutorLinkData.slice(i, i + 500)
    await prisma.studentTutor.createMany({ data: chunk })
  }

  console.log(`Seeded ${students.length} students, ${teachers.length} teachers.`)
  console.log('Class 6 Students seeded with attendance, progress, exams, and tutors');

  // 6. Seed Assignments for all active students
  const today = new Date();
  
  for (const student of createdStudents) { // Changed 'students' to 'createdStudents' to use IDs from DB
    if (student.status === 'Active') {
      await prisma.assignment.createMany({
        data: [
          {
            studentId: student.id,
            title: 'Algebra Worksheet',
            subject: 'Mathematics',
            dueDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2),
            status: 'Pending',
            priority: 'High',
            score: null,
            fileUrl: null
          },
          {
            studentId: student.id,
            title: 'Physics Lab Report',
            subject: 'Science',
            dueDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5),
            status: 'Pending',
            priority: 'Medium',
            score: null,
            fileUrl: null
          },
          {
            studentId: student.id,
            title: 'Essay on Climate Change',
            subject: 'English',
            dueDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 3),
            status: 'Submitted',
            priority: 'High',
            score: null,
            fileUrl: 'https://example.com/essay.pdf'
          },
          {
            studentId: student.id,
            title: 'History Quiz',
            subject: 'Social Science',
            dueDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 10),
            status: 'Graded',
            priority: 'Medium',
            score: '18/20',
            fileUrl: 'https://example.com/quiz.pdf'
          }
        ]
      });
    }
  }
  console.log('Assignments seeded for active students');
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
