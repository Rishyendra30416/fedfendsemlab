import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import CourseReg from "./features/course-reg/CourseReg";
import EventCalendar from "./features/event-calendar/EventCalendar";
import "./App.css";

export default function App() {
  return (
    <div id="root">
      <header>
        <h1>Course & Event App</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/course-reg">Course Reg</Link> |{" "}
          <Link to="/event-calendar">Event Calendar</Link>
        </nav>
      </header>

      <main className="card">
        <Routes>
          <Route
            path="/"
            element={<p className="read-the-docs">Select a feature from the nav.</p>}
          />
          <Route path="/course-reg" element={<CourseReg />} />
          <Route path="/event-calendar" element={<EventCalendar />} />
        </Routes>
      </main>
    </div>
  );
}