import React, { useState } from "react";
import "./App.css";

function App() {
  const events = [
    { date: "2025-10-10", title: "Team Meeting", description: "Discuss project progress" },
    { date: "2025-10-16", title: "Hackathon", description: "24-hour coding challenge" },
    { date: "2025-10-20", title: "Presentation", description: "Final project demo" },
  ];

  const [selectedDate, setSelectedDate] = useState(null);
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleDateClick = (day) => {
    const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(date);
  };

  const eventsForDate = events.filter((e) => e.date === selectedDate);

  return (
    <div className="container">
      <h2>📅 Calendar - {today.toLocaleString("default", { month: "long" })} {year}</h2>

      <div className="calendar">
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const hasEvent = events.some((e) => e.date === date);
          return (
            <div
              key={day}
              onClick={() => handleDateClick(day)}
              className={`day ${selectedDate === date ? "selected" : hasEvent ? "event" : ""}`}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="events">
        {selectedDate ? (
          eventsForDate.length > 0 ? (
            <>
              <h3>Events on {selectedDate}</h3>
              {eventsForDate.map((e, idx) => (
                <div key={idx} className="event-card">
                  <strong>{e.title}</strong>
                  <p>{e.description}</p>
                </div>
              ))}
            </>
          ) : (
            <p>No events on {selectedDate}</p>
          )
        ) : (
          <p>Click a date to see events</p>
        )}
      </div>
    </div>
  );
}

export default App;
