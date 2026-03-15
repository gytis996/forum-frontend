import { useEffect, useState } from "react";
import { API } from "../api";

export default function QuestionPage({ questionId, goBack }) {
  const [answers, setAnswers] = useState([]);
  const [text, setText] = useState("");
  const token = localStorage.getItem("token");

  const loadAnswers = async () => {
    const res = await fetch(`${API}/api/answers/question/${questionId}`);
    const data = await res.json();
    setAnswers(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadAnswers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId]);

  const addAnswer = async () => {
    if (!text) return;
    await fetch(`${API}/api/answers/question/${questionId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ answer_text: text }),
    });
    setText("");
    loadAnswers();
  };

  const handleVote = async (id, type) => {
    await fetch(`${API}/api/answers/${id}/${type}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    loadAnswers();
  };

  const deleteAnswer = async (id) => {
    if (!window.confirm("Delete answer?")) return;
    await fetch(`${API}/api/answers/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    loadAnswers();
  };

  return (
    <div className="container">
      <button className="btn-secondary" onClick={goBack}>
        Back
      </button>

      <div className="card">
        <h3>Add Answer</h3>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Your answer..."
          rows="3"
        />
        <button onClick={addAnswer}>Submit</button>
      </div>

      <h3>Answers ({answers.length})</h3>
      {answers.map((a) => (
        <div key={a._id} className="card">
          <p>{a.answer_text}</p>
          <div className="flex-between footer-border">
            <span className="rating">Rating: {a.gained_likes_number || 0}</span>
            <div className="flex-gap">
              <button
                className="btn-success"
                onClick={() => handleVote(a._id, "like")}
              >
                👍
              </button>

              <button
                className="btn-dislike"
                onClick={() => handleVote(a._id, "dislike")}
              >
                👎
              </button>

              <button
                className="btn-danger"
                onClick={() => deleteAnswer(a._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
