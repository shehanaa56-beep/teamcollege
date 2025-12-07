import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import axios from 'axios';
import "./AdminCalendar.css";

const AdminCalendar = () => {
  const [date, setDate] = useState(new Date());
  const [selectedDates, setSelectedDates] = useState(new Set());
  const [notes, setNotes] = useState({});
  const [currentNote, setCurrentNote] = useState("");

  // Load data from MongoDB on component mount
  useEffect(() => {
    fetchCalendarEvents();
  }, []);

  const fetchCalendarEvents = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/calendar-events');
      const events = response.data;
      const dates = new Set();
      const notesObj = {};
      events.forEach(event => {
        const dateStr = new Date(event.date).toDateString();
        dates.add(dateStr);
        notesObj[dateStr] = event.note;
      });
      setSelectedDates(dates);
      setNotes(notesObj);
    } catch (error) {
      console.error('Error fetching calendar events:', error);
    }
  };

  const handleDateChange = (newDate) => {
    if (!selectedDates.has(newDate.toDateString())) {
      setDate(newDate);
    }
  };

  const saveNote = async () => {
    if (date && currentNote.trim()) {
      try {
        const eventData = {
          date: date.toISOString().split('T')[0], // Send date in YYYY-MM-DD format
          note: currentNote
        };
        await axios.post('http://localhost:5000/api/calendar-events', eventData);
        const dateKey = date.toDateString();
        setSelectedDates(prev => new Set([...prev, dateKey]));
        setNotes(prev => ({ ...prev, [dateKey]: currentNote }));
        setCurrentNote("");
        setDate(null); // Clear selection after saving
        alert('Event saved successfully!');
      } catch (error) {
        console.error('Error saving event:', error);
        if (error.response && error.response.data.error === 'Date already marked') {
          alert('This date is already marked.');
        } else {
          alert('Error saving event');
        }
      }
    }
  };

  const tileDisabled = ({ date, view }) => {
    if (view === 'month') {
      return selectedDates.has(date.toDateString());
    }
    return false;
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0f23, #16213e)",
      padding: "2rem",
      color: "#fff"
    }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>
        Scheduling Calendar
      </h1>

      <div style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "2rem",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)"
      }}>
        <Calendar
          onChange={handleDateChange}
          value={date}
          className="custom-calendar"
          tileDisabled={tileDisabled}
          tileClassName={({ date, view }) => {
            if (view === 'month') {
              if (selectedDates.has(date.toDateString())) {
                return 'selected-date';
              }
              if (date.toDateString() === (date ? date.toDateString() : '')) {
                return 'current-selected';
              }
            }
            return null;
          }}
        />

        {date && !selectedDates.has(date.toDateString()) && (
          <div style={{ marginTop: "1rem" }}>
            <p style={{ textAlign: "center" }}>
              <strong>Selected Date:</strong> {date.toDateString()}
            </p>
            <textarea
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
              placeholder="Enter program details for this date..."
              style={{
                width: "100%",
                height: "100px",
                marginTop: "1rem",
                padding: "0.5rem",
                borderRadius: "10px",
                border: "none",
                background: "rgba(255,255,255,0.2)",
                color: "#fff",
                resize: "vertical"
              }}
            />
            <button
              onClick={saveNote}
              style={{
                display: "block",
                margin: "1rem auto",
                padding: "0.5rem 1rem",
                borderRadius: "10px",
                border: "none",
                background: "#4CAF50",
                color: "#fff",
                cursor: "pointer"
              }}
            >
              Save Note
            </button>
          </div>
        )}

        {selectedDates.size > 0 && (
          <div className="note-section">
            <h3>Saved Notes:</h3>
            <ul>
              {Array.from(selectedDates).map(dateKey => (
                <li key={dateKey}>
                  <strong>{dateKey}:</strong> {notes[dateKey]}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCalendar;
