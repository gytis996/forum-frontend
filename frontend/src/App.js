import { useState, useEffect } from "react";
import "./App.css";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Questions from "./pages/Questions";

export default function App() {
  const [page, setPage] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) setPage("questions");
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setPage("login");
  };

  return (
    <div>
      <header className="main-header">
        <h2 className="logo" onClick={() => token && setPage("questions")}>
          Tiesiai per aplinkui
        </h2>

        {token && (
          <button className="btn-danger" onClick={logout}>
            Atsijungti
          </button>
        )}
      </header>

      <main>
        {page === "login" && <Login setPage={setPage} setToken={setToken} />}

        {page === "register" && <Register setPage={setPage} />}

        {page === "questions" && token && <Questions />}
      </main>
    </div>
  );
}
