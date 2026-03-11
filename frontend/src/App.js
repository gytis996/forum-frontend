import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Questions from "./pages/Questions";

export default function App() {
  const [page, setPage] = useState("login");

  if (page === "login") return <Login setPage={setPage} />;
  if (page === "register") return <Register setPage={setPage} />;
  return <Questions />;
}
