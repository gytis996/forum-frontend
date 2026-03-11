import { useEffect, useState } from "react";
import { API } from "../api";

export default function QuestionPage({ questionId, goBack }) {
  const [answers, setAnswers] = useState([]);
  const [text, setText] = useState("");
  const token = localStorage.getItem("token");

  const loadAnswers = async () => {
    const res = await fetch(`${API}/question/${questionId}/answers`);
    const data = await res.json();
    setAnswers(data);
  };

  useEffect(() => {
    loadAnswers();
  }, []);

  const addAnswer = async () => {
    if (!text) return;
    await fetch(`${API}/question/${questionId}/answers`, {
      method: "POST",
      headers: { "Content-Type": "application/json", authorization: token },
      body: JSON.stringify({ answer_text: text }),
    });
    setText("");
    loadAnswers();
  };

  const likeAnswer = async (id) => {
    await fetch(`${API}/answer/${id}/like`, {
      method: "POST",
      headers: { authorization: token },
    });
    loadAnswers();
  };

  const deleteAnswer = async (id) => {
    await fetch(`${API}/answer/${id}`, {
      method: "DELETE",
      headers: { authorization: token },
    });
    loadAnswers();
  };

  return (
    <div className="container">
      <button onClick={goBack}>⬅ Back</button>
      <h2>Answers</h2>
      <input
        placeholder="Write answer..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addAnswer}>Add Answer</button>
      {answers.map((a) => (
        <div key={a._id} className="answer flex">
          <p>{a.answer_text}</p>
          <div>
            <span>Likes: {a.gained_likes_number}</span>
            <button onClick={() => likeAnswer(a._id)}>Like</button>
            <button onClick={() => deleteAnswer(a._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
