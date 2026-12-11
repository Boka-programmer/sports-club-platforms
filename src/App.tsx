import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Legends from "./pages/Legends";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import { useAuth } from "./context/AuthContext";

function ProtectedAdmin() {
  const { user, loading, configured } = useAuth();
  if (!configured) return <Navigate to="/login" replace />;
  if (loading) return <div className="loading">Завантаження...</div>;
  return user ? <Admin /> : <Navigate to="/login" replace />;
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/legends" element={<Legends />} />
    <Route path="/legends/:athlete" element={<Legends />} />
    <Route path="/login" element={<Login />} />
    <Route path="/:slug" element={<Home />} />
    <Route path="/admin/*" element={<ProtectedAdmin />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
