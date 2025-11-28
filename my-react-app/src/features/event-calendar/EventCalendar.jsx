import React, { useState } from "react";
import { listEvents, addEvent, removeEvent } from "./eventData";

export default function EventCalendar() {
  const [events, setEvents] = useState(listEvents());
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (!title.trim() || !date) return;
    addEvent({ title: title.trim(), date });
    setEvents(listEvents());
    setTitle("");
    setDate("");
  }

  function handleRemove(id) {
    removeEvent(id);
    setEvents(listEvents());
  }

  const grouped = events.reduce((acc, ev) => {
    (acc[ev.date] = acc[ev.date] || []).push(ev);
    return acc;
  }, {});

  return (
    <section>
      <h2>Event Calendar</h2>

      <form onSubmit={handleAdd} className="feature-list">
        <div className="form-row">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Event title" />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <button className="btn" type="submit">Add</button>
        </div>
        <small>Local demo calendar.</small>
      </form>

      <div className="feature-list">
        {Object.keys(grouped).length === 0 ? (
          <p>No events yet.</p>
        ) : (
          Object.keys(grouped).sort().map(d => (
            <div key={d}>
              <h4>{d}</h4>
              <ul>
                {grouped[d].map(ev => (
                  <li key={ev.id}>
                    <span>{ev.title}</span>
                    <button className="btn" onClick={() => handleRemove(ev.id)}>Remove</button>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </section>
  );
}