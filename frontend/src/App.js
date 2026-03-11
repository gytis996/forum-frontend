import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Questions from "./pages/Questions";

export default function App() {
  const [page, setPage] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) setPage("questions");
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setPage("login");
  };

  return (
    <div>
      <header>
        <h2 style={{ margin: 0, color: "var(--primary)" }}>ForumApp</h2>
        {token && (
          <button onClick={handleLogout} style={{ background: "#ef4444" }}>
            Logout
          </button>
        )}
      </header>

      <main className="container">
        {page === "login" && <Login setPage={setPage} setToken={setToken} />}
        {page === "register" && <Register setPage={setPage} />}
        {page === "questions" && <Questions />}
      </main>
    </div>
  );
}
