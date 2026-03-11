import { useState } from "react";
import { API } from "../api";

export default function Register({ setPage }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 5) {
      return setError("Slaptažodis turi būti bent 5 simbolių ilgio.");
    }

    try {
      const res = await fetch(API + "/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok) {
        setPage("login");
      } else {
        setError(data.message || "Registracijos klaida");
      }
    } catch (err) {
      setError("Nepavyko prisijungti prie serverio");
    }
  };

  return (
    <div className="card" style={{ maxWidth: "400px", margin: "100px auto" }}>
      <h2 style={{ textAlign: "center", color: "var(--primary)" }}>
        Sukurti paskyrą
      </h2>

      {error && (
        <div
          style={{
            color: "#ef4444",
            marginBottom: "1rem",
            fontSize: "0.9rem",
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleRegister}>
        <input
          placeholder="Vardas"
          required
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="El. paštas"
          required
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Slaptažodis"
          required
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />
        <button type="submit" style={{ width: "100%", marginTop: "1rem" }}>
          Registruotis
        </button>
      </form>

      <p
        style={{
          textAlign: "center",
          marginTop: "1.5rem",
          fontSize: "0.9rem",
          color: "var(--text-light)",
        }}
      >
        Jau turite paskyrą?{" "}
        <span
          style={{
            color: "var(--primary)",
            cursor: "pointer",
            fontWeight: "600",
          }}
          onClick={() => setPage("login")}
        >
          Prisijungti
        </span>
      </p>
    </div>
  );
}
