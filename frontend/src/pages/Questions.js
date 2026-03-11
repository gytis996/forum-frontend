import { useEffect, useState } from "react";
import { API } from "../api";
import QuestionPage from "./QuestionPage";

export default function Questions() {
  const [questions, setQuestions] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const token = localStorage.getItem("token");

  const load = async () => {
    const url =
      filter === "all"
        ? `${API}/questions`
        : `${API}/questions?filter=${filter}`;
    const res = await fetch(url);
    const data = await res.json();
    setQuestions(data);
  };

  useEffect(() => {
    load();
  }, [filter]);

  const ask = async () => {
    if (!text) return;
    await fetch(API + "/question", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ question_text: text }),
    });
    setText("");
    load();
  };

  if (selectedQuestion)
    return (
      <QuestionPage
        questionId={selectedQuestion}
        goBack={() => setSelectedQuestion(null)}
      />
    );

  return (
    <div>
      <div className="card">
        <h3>Ask something</h3>
        <div className="flex-between">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What's on your mind?"
          />
          <button onClick={ask}>Post</button>
        </div>
      </div>

      <div className="filter-bar">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === "answered" ? "active" : ""}`}
          onClick={() => setFilter("answered")}
        >
          Answered
        </button>
        <button
          className={`filter-btn ${filter === "unanswered" ? "active" : ""}`}
          onClick={() => setFilter("unanswered")}
        >
          Waiting
        </button>
      </div>

      {questions.map((q) => (
        <div key={q._id} className="card flex-between">
          <div>
            <p style={{ fontWeight: 600, margin: "0 0 5px 0" }}>
              {q.question_text}
            </p>
            <small style={{ color: "var(--text-light)" }}>
              {q.isAnswered ? "✅ Answered" : "⏳ No answers yet"} •{" "}
              {new Date(q.date).toLocaleDateString()}
            </small>
          </div>
          <button onClick={() => setSelectedQuestion(q._id)}>Discuss</button>
        </div>
      ))}
    </div>
  );
}
