import { Link, NavLink } from "react-router-dom";
import { Dumbbell, Menu, X } from "lucide-react";
import { useState } from "react";
import type { Club } from "../types";

export default function SiteHeader({ club }: { club: Club | null }) {
  const [open, setOpen] = useState(false);
  const name = club?.name ?? "SPORTLY";
  return (
    <header className="site-header">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark"><Dumbbell size={21} /></span>
        <span>{name}</span>
      </Link>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Відкрити меню">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "main-nav is-open" : "main-nav"}>
        <NavLink to="/" onClick={() => setOpen(false)}>Головна</NavLink>
        <NavLink to="/legends" onClick={() => setOpen(false)}>Легенди спорту</NavLink>
        <a href="/#sections" onClick={() => setOpen(false)}>Секції</a>
        <a href="/#coaches" onClick={() => setOpen(false)}>Тренери</a>
        <a href="/#locations" onClick={() => setOpen(false)}>Локації</a>
        <a className="nav-cta" href="/#contact" onClick={() => setOpen(false)}>Записатися</a>
      </nav>
    </header>
  );
}
