const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'assets', 'school_data.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

data.teachers = data.teachers.map(teacher => {
  const isManagement = ['Principal', 'Vice Principal', 'Head of Department'].includes(teacher.designation);
  teacher.type = isManagement ? 'Management' : 'Staff';
  
  if (isManagement) {
    teacher.intro = `${teacher.name} is a highly experienced ${teacher.designation} in the ${teacher.department} department with ${teacher.experience_years} years of experience.`;
    teacher.responsibilities = [
      "Oversee departmental/school operations",
      "Mentor and guide teaching staff",
      "Curriculum planning and assessment evaluation",
      "Parent-teacher coordination"
    ];
  } else {
    teacher.intro = `Meet ${teacher.name}, an enthusiastic ${teacher.designation} specializing in ${teacher.subjects_taught ? teacher.subjects_taught.join(', ') : teacher.department}. They bring ${teacher.experience_years} years of teaching experience.`;
    teacher.syllabus = teacher.subjects_taught ? teacher.subjects_taught.map(sub => ({
      subject: sub,
      topics: [
        `Introduction to ${sub}`,
        `Core concepts of ${sub}`,
        `Advanced applications of ${sub}`,
        `Practical exercises and assessments`
      ]
    })) : [];
  }
  return teacher;
});

fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
console.log('Successfully updated school_data.json');
