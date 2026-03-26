import React, { useState } from "react";
import API from "./api";

function Interview() {
  const [department, setDepartment] = useState("Technical");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [history, setHistory] = useState([]);

  // Start interview
  const startInterview = async () => {
    try {
      const res = await API.post("/start", { department });
      setQuestion(res.data.question);
      setHistory([]); // reset history on new interview
      setAnswer("");
    } catch (err) {
      console.error("Error starting interview:", err);
      alert("Failed to start interview. Is the backend running?");
    }
  };

  // Go to next question
  const nextQuestion = async () => {
    try {
      const newHistory = [...history, { question, answer }];
      setHistory(newHistory);

      const res = await API.post("/next", {
        department,
        history: newHistory.map((h) => h.question), // send only questions
      });

      setQuestion(res.data.question);
      setAnswer("");
    } catch (err) {
      console.error("Error fetching next question:", err);
      alert("Failed to fetch next question. Check backend connection.");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "Arial" }}>
      <h2>AI Interview System</h2>

      <label>
        Select Department:{" "}
        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option>Technical</option>
          <option>HR</option>
          <option>Management</option>
        </select>
      </label>

      <div style={{ marginTop: "10px" }}>
        <button onClick={startInterview}>Start Interview</button>
      </div>

      {question && (
        <>
          <h3 style={{ marginTop: "20px" }}>{question}</h3>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={3}
            style={{ width: "100%" }}
          />

          <div style={{ marginTop: "10px" }}>
            <button onClick={nextQuestion}>Next Question</button>
          </div>
        </>
      )}

      {history.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h4>Answer History:</h4>
          <ul>
            {history.map((h, idx) => (
              <li key={idx}>
                <strong>{h.question}</strong>: {h.answer}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Interview;