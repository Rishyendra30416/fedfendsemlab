let nextId = 4;
const courses = [
  { id: 1, code: "DBMS101", title: "Database Management Systems" },
  { id: 2, code: "FEDF201", title: "Front-End Development Framework" },
  { id: 3, code: "DMO150", title: "Data Mining & Optimization" }
];

export function listCourses() {
  return [...courses];
}

export function addCourse(course) {
  const c = { id: nextId++, ...course };
  courses.push(c);
  return c;
}

export function removeCourse(id) {
  const idx = courses.findIndex(c => c.id === id);
  if (idx >= 0) courses.splice(idx, 1);
}