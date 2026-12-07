import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import AsyncStatus from "../components/AsyncStatus";
import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const from = state?.from;
  const returnPath = from?.pathname?.replace(/\/$/, "");
  const canReturn = returnPath === "/control" || returnPath === "/f1-traffic-light";
  const destination = {
    pathname: canReturn ? returnPath : "/control",
    search: canReturn ? from.search : "",
    hash: canReturn ? from.hash : "",
  };

  if (isAuthenticated) return <Navigate to={destination} replace />;

  function handleSubmit(event) {
    event.preventDefault();
    if (!login({ username: username.trim(), password })) {
      setError("Неправильне ім’я користувача або пароль.");
      return;
    }
    navigate(destination, { replace: true });
  }

  return (
    <section className="card mx-auto max-w-md border border-base-300 bg-base-100">
      <div className="card-body gap-4 p-5 sm:p-8">
        <h1 className="text-3xl font-bold">Вхід</h1>
        <p id="demo-login">Навчальний вхід. Ім’я користувача <code>student</code>, пароль <code>traffic</code>.</p>
        <form className="grid gap-4" onSubmit={handleSubmit} aria-describedby="demo-login">
          <div className="grid gap-1">
            <label htmlFor="username" className="font-medium">Ім’я користувача</label>
            <input id="username" name="username" className="input w-full" autoComplete="username" required value={username} onChange={(event) => { setUsername(event.target.value); setError(""); }} />
          </div>
          <div className="grid gap-1">
            <label htmlFor="password" className="font-medium">Пароль</label>
            <input id="password" name="password" type="password" className="input w-full" autoComplete="current-password" required value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} />
          </div>
          {error && <AsyncStatus status="error">{error}</AsyncStatus>}
          <button type="submit" className="btn btn-primary w-fit">Увійти</button>
        </form>
      </div>
    </section>
  );
}
