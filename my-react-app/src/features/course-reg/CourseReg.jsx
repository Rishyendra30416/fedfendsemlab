import React, { useState } from "react";
import { listCourses, addCourse, removeCourse } from "./courseData";

export default function CourseReg() {
  const [courses, setCourses] = useState(listCourses());
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!code.trim() || !title.trim()) return;
    addCourse({ code: code.trim(), title: title.trim() });
    setCourses(listCourses());
    setCode("");
    setTitle("");
  }

  function handleRemove(id) {
    removeCourse(id);
    setCourses(listCourses());
  }

  return (
    <section>
      <h2>Course Registration</h2>
      <form onSubmit={handleAdd} className="feature-list">
        <div className="form-row">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Course code" />
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Course title" />
          <button className="btn" type="submit">Add</button>
        </div>
        <small>Local demo: no backend.</small>
      </form>

      <div className="feature-list">
        <h3>Registered Courses</h3>
        <ul>
          {courses.map(c => (
            <li key={c.id}>
              <span>{c.code} — {c.title}</span>
              <button className="btn" onClick={() => handleRemove(c.id)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}