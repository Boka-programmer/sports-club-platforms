import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { signIn, configured } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(e: FormEvent) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await signIn(email, password); navigate("/admin"); }
    catch (err) { setError(err instanceof Error ? err.message : "Помилка входу"); }
    finally { setBusy(false); }
  }
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}>
    <Link className="brand" to="/">SPORTLY</Link><span className="eyebrow">АДМІНІСТРАТИВНА ПАНЕЛЬ</span><h1>Вхід до системи</h1>
    {!configured && <p className="notice">Supabase ще не налаштовано. Скопіюйте .env.example у .env.local та додайте ключі проєкту.</p>}
    <label>Email<input type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
    <label>Пароль<input type="password" required value={password} onChange={e => setPassword(e.target.value)} /></label>
    {error && <p className="error-text">{error}</p>}
    <button className="button button-primary" disabled={busy || !configured}>{busy ? "Входимо..." : "Увійти"}</button>
    <Link to="/">Повернутися на сайт</Link>
  </form></main>;
}
