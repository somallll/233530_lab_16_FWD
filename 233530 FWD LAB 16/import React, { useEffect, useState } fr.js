import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  // Fetch feedbacks
  useEffect(() => {
    fetch("http://localhost:5000/feedback")
      .then(res => res.json())
      .then(data => setFeedbacks(data))
      .catch(err => console.log(err));
  }, []);

  // Submit feedback
  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message })
    });

    setName("");
    setMessage("");

    const res = await fetch("http://localhost:5000/feedback");
    const data = await res.json();
    setFeedbacks(data);
  };

  return (
    <div className="container">
      <h2>Student Feedback</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <textarea
          placeholder="Your Feedback"
          value={message}
          onChange={e => setMessage(e.target.value)}
          required
        ></textarea>

        <button type="submit">Submit</button>
      </form>

      <div className="feedback-list">
        {feedbacks.map((fb, index) => (
          <div key={index} className="feedback-item">
            <strong>{fb.name}</strong>
            <p>{fb.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
