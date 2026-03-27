import React, { useState } from "react";
import API from "./api";

function Interview() {
  const [department, setDepartment] = useState("Technical");
  const [question, setQuestion] = useState("");
  const [suggestions, setSuggestions] = useState([]);   // ← comes from backend
  const [answer, setAnswer] = useState("");
  const [selectedChip, setSelectedChip] = useState(null);
  const [history, setHistory] = useState([]);

  // ── Start interview ───────────────────────────────────────────────────────
  const startInterview = async () => {
    try {
      const res = await API.post("/start", { department });
      setQuestion(res.data.question);
      setSuggestions(res.data.suggestions || []);
      setHistory([]);
      setAnswer("");
      setSelectedChip(null);
    } catch (err) {
      console.error("Error starting interview:", err);
      alert("Failed to start interview. Is the backend running?");
    }
  };

  // ── Next question ─────────────────────────────────────────────────────────
  const nextQuestion = async () => {
    try {
      const newHistory = [...history, { question, answer }];
      setHistory(newHistory);

      const res = await API.post("/next", {
        department,
        history: newHistory.map((h) => h.question),
      });

      setQuestion(res.data.question);
      setSuggestions(res.data.suggestions || []);
      setAnswer("");
      setSelectedChip(null);
    } catch (err) {
      console.error("Error fetching next question:", err);
      alert("Failed to fetch next question. Check backend connection.");
    }
  };

  // ── Chip click: fill textarea + mark selected ─────────────────────────────
  const handleChipClick = (suggestion) => {
    setAnswer(suggestion);
    setSelectedChip(suggestion);
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🎙️ AI Interview System</h2>

      {/* Department selector */}
      <div style={styles.card}>
        <label style={styles.label}>Select Department</label>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          style={styles.select}
        >
          <option>Technical</option>
          <option>HR</option>
          <option>Management</option>
        </select>
        <button onClick={startInterview} style={styles.primaryBtn}>
          Start Interview
        </button>
      </div>

      {/* Question + suggestions + answer */}
      {question && (
        <div style={styles.card}>

          {/* Question bubble */}
          <div style={styles.questionBubble}>
            <span style={styles.botLabel}>Interviewer</span>
            <p style={styles.questionText}>{question}</p>
          </div>

          {/* Quick-reply chips — powered by backend suggestions */}
          {suggestions.length > 0 && (
            <div style={styles.chipsWrapper}>
              <span style={styles.chipsLabel}>Quick Replies</span>
              <div style={styles.chipsRow}>
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleChipClick(s)}
                    style={{
                      ...styles.chip,
                      ...(selectedChip === s ? styles.chipSelected : {}),
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Answer textarea — locked when a chip is selected */}
          <div style={{ position: "relative" }}>
            <textarea
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
              }}
              readOnly={!!selectedChip}          // 🔒 locked if chip chosen
              rows={3}
              placeholder="Type your answer or pick a quick reply above…"
              style={{
                ...styles.textarea,
                ...(selectedChip ? styles.textareaLocked : {}),
              }}
            />
            {/* Clear button — only shown when a chip is selected */}
            {selectedChip && (
              <button
                onClick={() => { setAnswer(""); setSelectedChip(null); }}
                style={styles.clearBtn}
                title="Clear selection"
              >
                ✕ Clear
              </button>
            )}
          </div>

          <button
            onClick={nextQuestion}
            disabled={!answer.trim()}
            style={{
              ...styles.primaryBtn,
              marginTop: "12px",
              opacity: answer.trim() ? 1 : 0.5,
              cursor: answer.trim() ? "pointer" : "not-allowed",
            }}
          >
            Next Question →
          </button>
        </div>
      )}

      {/* Answer history */}
      {history.length > 0 && (
        <div style={styles.card}>
          <h4 style={{ margin: "0 0 12px", color: "#374151" }}>
            📋 Answer History
          </h4>
          {history.map((h, idx) => (
            <div key={idx} style={styles.historyItem}>
              <p style={styles.historyQ}>Q{idx + 1}: {h.question}</p>
              <p style={styles.historyA}>✏️ {h.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = {
  container: {
    maxWidth: "640px",
    margin: "30px auto",
    fontFamily: "'Segoe UI', Arial, sans-serif",
    padding: "0 16px",
  },
  heading: {
    textAlign: "center",
    color: "#111827",
    marginBottom: "20px",
    fontSize: "22px",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "16px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  label: {
    display: "block",
    marginBottom: "6px",
    fontWeight: "600",
    color: "#374151",
    fontSize: "14px",
  },
  select: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    marginBottom: "12px",
    outline: "none",
    background: "#f9fafb",
  },
  primaryBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#075E54",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
  },
  questionBubble: {
    background: "#DCF8C6",
    borderRadius: "12px 12px 12px 0",
    padding: "12px 16px",
    marginBottom: "16px",
  },
  botLabel: {
    fontSize: "11px",
    fontWeight: "700",
    color: "#075E54",
    display: "block",
    marginBottom: "4px",
  },
  questionText: {
    margin: 0,
    fontSize: "15px",
    color: "#111827",
    lineHeight: "1.5",
  },
  chipsWrapper: {
    marginBottom: "14px",
  },
  chipsLabel: {
    fontSize: "11px",
    fontWeight: "600",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    display: "block",
    marginBottom: "8px",
  },
  chipsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },
  chip: {
    padding: "8px 14px",
    borderRadius: "20px",
    border: "1.5px solid #075E54",
    background: "#fff",
    color: "#075E54",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.15s ease",
  },
  chipSelected: {
    background: "#075E54",
    color: "#fff",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1.5px solid #d1d5db",
    fontSize: "14px",
    resize: "vertical",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
    color: "#111827",
    lineHeight: "1.5",
    background: "#f9fafb",
  },
  textareaLocked: {
    background: "#f0fdf4",
    color: "#065f46",
    border: "1.5px solid #075E54",
    cursor: "not-allowed",
  },
  clearBtn: {
    position: "absolute",
    top: "8px",
    right: "8px",
    padding: "4px 10px",
    borderRadius: "12px",
    border: "1px solid #dc2626",
    background: "#fff",
    color: "#dc2626",
    fontSize: "11px",
    fontWeight: "600",
    cursor: "pointer",
  },
  historyItem: {
    borderLeft: "3px solid #075E54",
    paddingLeft: "12px",
    marginBottom: "12px",
  },
  historyQ: {
    margin: "0 0 4px",
    fontWeight: "600",
    fontSize: "13px",
    color: "#374151",
  },
  historyA: {
    margin: 0,
    fontSize: "13px",
    color: "#6b7280",
  },
};

export default Interview;