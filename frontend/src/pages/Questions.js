import { useEffect, useState } from "react";
import { API } from "../api";
import QuestionPage from "./QuestionPage";

export default function Questions() {
  const [questions, setQuestions] = useState([]);
  const [text, setText] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const token = localStorage.getItem("token");

  const load = async () => {
    const res = await fetch(API + "/questions");
    const data = await res.json();
    setQuestions(data);
  };

  useEffect(() => {
    load();
  }, []);

  const ask = async () => {
    if (!text) return;
    await fetch(API + "/question", {
      method: "POST",
      headers: { "Content-Type": "application/json", authorization: token },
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
    <div className="container">
      <h2>Questions</h2>
      <input
        placeholder="Ask question..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={ask}>Ask</button>
      {questions.map((q) => (
        <div key={q._id} className="question flex">
          <p>{q.question_text}</p>
          <button onClick={() => setSelectedQuestion(q._id)}>
            View Answers
          </button>
        </div>
      ))}
    </div>
  );
}
