import React, { useState } from "react";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    datetime: "",
    location: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEvent = { ...form, id: Date.now() };
    setEvents((prev) =>
      [...prev, newEvent].sort((a, b) => new Date(b.datetime) - new Date(a.datetime))
    );

    // clear form
    setForm({ title: "", description: "", datetime: "", location: "" });
  };

  const filteredEvents = events.filter(
    (event) =>
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="event-container">
      <h2>📅 Event Listing</h2>

      <form onSubmit={handleSubmit} className="event-form">
        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Event Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="datetime"
          value={form.datetime}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Event Location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Event</button>
      </form>

      <input
        type="text"
        className="search-box"
        placeholder="Search by title or description..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Date & Time</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <tr key={event.id}>
                <td>{event.title}</td>
                <td>{event.description}</td>
                <td>{new Date(event.datetime).toLocaleString()}</td>
                <td>{event.location}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No events found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}