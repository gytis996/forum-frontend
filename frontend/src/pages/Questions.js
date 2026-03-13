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
        ? `${API}/api/questions`
        : `${API}/api/questions?filter=${filter}`;

    const res = await fetch(url);
    const data = await res.json();

    setQuestions(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    load();
  }, [filter]);

  const ask = async () => {
    if (!text) return;

    await fetch(`${API}/api/questions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ question_text: text }),
    });

    setText("");
    load();
  };

  const deleteQuestion = async (id) => {
    if (!window.confirm("Ištrinti klausimą?")) return;

    await fetch(`${API}/api/questions/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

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
    <div className="container">
      <div className="card">
        <h3>Užduoti klausimą</h3>

        <div className="flex-between">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Koks jūsų klausimas?"
          />

          <button onClick={ask}>Skelbti</button>
        </div>
      </div>

      <div className="filter-bar">
        {["all", "answered", "unanswered"].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f === "all"
              ? "Visi"
              : f === "answered"
                ? "Atsakyti"
                : "Laukiantys"}
          </button>
        ))}
      </div>

      {questions.map((q) => (
        <div key={q._id} className="card flex-between">
          <div>
            <p className="question-text">
              <b>{q.question_text}</b>
            </p>

            <small className="text-light">
              {q.answerCount} atsakymų •{" "}
              {q.isAnswered ? " Atsakyta" : "Nėra atsakymų"}
            </small>
          </div>

          <div className="flex-gap">
            <button onClick={() => setSelectedQuestion(q._id)}>
              Atsakymai
            </button>

            <button
              className="btn-danger"
              onClick={() => deleteQuestion(q._id)}
            >
              Trinti
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
