import { use, useState } from "react";
import "./LoginPage.css";
import { Login } from "../http";

export default function LoginPage({ setIsLoggedIn, onToggleTheme, theme }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const response = await Login({ email, password });
    if (response) {
      setIsLoggedIn(true);
    } else {
      console.log("Login failed");
    }
  }

  return (
    <main className="login-page">
      <section className="login">
        <h2>Login</h2>
        <button type="button" className="theme-btn" onClick={onToggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>
        <form onSubmit={onSubmit}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <label htmlFor="password">Password </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
          <button type="submit">Continue</button>
        </form>
      </section>
    </main>
  );
}
