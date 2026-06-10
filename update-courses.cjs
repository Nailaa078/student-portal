const fs = require('fs');

// Read the file and remove BOM if present
let content = fs.readFileSync('src/Data/StudentsData.json', 'utf8');
content = content.replace(/^\uFEFF/, '');

const data = JSON.parse(content);

// Add registeredStudents array to each course
data.courses.forEach(course => {
  if (!course.registeredStudents) {
    course.registeredStudents = [];
  }
});

fs.writeFileSync('src/Data/StudentsData.json', JSON.stringify(data, null, 2));
console.log('Updated all courses with registeredStudents array');