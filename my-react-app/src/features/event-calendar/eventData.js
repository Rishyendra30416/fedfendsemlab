let nextEventId = 4;
const events = [
  { id: 1, date: "2025-12-01", title: "Semester Start" },
  { id: 2, date: "2025-12-10", title: "Assignment Deadline" },
  { id: 3, date: "2025-12-20", title: "Holiday Party" }
];

export function listEvents() {
  return [...events];
}

export function addEvent(ev) {
  const e = { id: nextEventId++, ...ev };
  events.push(e);
  return e;
}

export function removeEvent(id) {
  const idx = events.findIndex(e => e.id === id);
  if (idx >= 0) events.splice(idx, 1);
}