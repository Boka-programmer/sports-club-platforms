import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { ArrowRight, MapPin, Users, Search, Instagram, Facebook } from "lucide-react";
import SiteHeader from "../components/SiteHeader";
import SectionCard from "../components/SectionCard";
import ContactForm from "../components/ContactForm";
import { supabase } from "../lib/supabase";
import type { Club, Coach, Location, SportSection } from "../types";

const demoClub: Club = {
  id: "demo", name: "SPORTLY CLUB", slug: "demo", description: "Спорт, розвиток та нові можливості для кожного.",
  logo_url: null, hero_image_url: null, primary_color: "#b9f36b", accent_color: "#17251f",
  phone: "+380 00 000 00 00", email: "hello@sportly.example", address: "Львів, Україна"
};
const demoSections: SportSection[] = [
  { id: "d1", club_id: "demo", name: "Карате", slug: "karate", description: "Дисципліна, сила та впевненість у кожному русі.", min_age: 5, max_age: null, image_url: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=900", is_active: true },
  { id: "d2", club_id: "demo", name: "Футбол", slug: "football", description: "Командна гра, швидкість та спортивний характер.", min_age: 6, max_age: null, image_url: "https://images.unsplash.com/photo-1574629810360-7ef1a2f2a1c4?w=900", is_active: true },
  { id: "d3", club_id: "demo", name: "Волейбол", slug: "volleyball", description: "Розвиваємо координацію та командну взаємодію.", min_age: 8, max_age: null, image_url: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=900", is_active: true },
  { id: "d4", club_id: "demo", name: "Плавання", slug: "swimming", description: "Витривалість, техніка та впевненість у воді.", min_age: 5, max_age: null, image_url: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=900", is_active: true }
];

export default function Home() {
  const [club, setClub] = useState<Club | null>(demoClub);
  const [sections, setSections] = useState<SportSection[]>(demoSections);
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "kids">("all");

  useEffect(() => {
    if (!supabase) return;
    const slug = window.location.pathname.split("/").filter(Boolean)[0] || "demo";
    if (slug === "admin") return;
    async function load() {
      const { data: clubData } = await supabase!.from("clubs").select("*").eq("slug", slug).maybeSingle();
      if (!clubData) return;
      setClub(clubData as Club);
      const [s, c, l] = await Promise.all([
        supabase!.from("sections").select("*").eq("club_id", clubData.id).eq("is_active", true).order("name"),
        supabase!.from("coaches").select("*").eq("club_id", clubData.id).eq("is_active", true).order("name"),
        supabase!.from("locations").select("*").eq("club_id", clubData.id).order("name")
      ]);
      setSections((s.data as SportSection[]) ?? []);
      setCoaches((c.data as Coach[]) ?? []);
      setLocations((l.data as Location[]) ?? []);
    }
    void load();
  }, []);

  const visibleSections = useMemo(() => sections.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) &&
    (filter === "all" || s.min_age < 18)
  ), [sections, query, filter]);

  return (
    <div style={{ "--club-primary": club?.primary_color ?? "#b9f36b", "--club-dark": club?.accent_color ?? "#17251f" } as CSSProperties}>
      <SiteHeader club={club} />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><i /> ПРОСТІР ДЛЯ РОЗВИТКУ</span>
            <h1>{club?.description || "Знайди свій спортивний напрям."}</h1>
            <p>Тренуйся з професійними наставниками, знаходь однодумців та відкривай нові можливості.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#sections">Обрати секцію <ArrowRight size={18} /></a>
              <a className="button button-ghost" href="#about">Дізнатися більше</a>
            </div>
            <div className="hero-numbers">
              <div><strong>{sections.length}+</strong><span>напрямів</span></div>
              <div><strong>{coaches.length || "—"}</strong><span>тренерів</span></div>
              <div><strong>{locations.length || "—"}</strong><span>локацій</span></div>
            </div>
          </div>
          <div className="hero-visual">
            {club?.hero_image_url
              ? <img src={club.hero_image_url} alt="Спортивний клуб" />
              : <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200" alt="Сучасний спортивний зал" />}
            <div className="floating-note"><span className="note-dot" /> Твій наступний рівень починається тут</div>
          </div>
        </section>

        <section className="section-wrap" id="sections">
          <div className="section-top">
            <div><span className="eyebrow">ОБИРАЙ СВІЙ НАПРЯМ</span><h2>Спортивні секції<span>.</span></h2><p>Знайди заняття, яке надихає саме тебе.</p></div>
            <div className="section-tools">
              <div className="search-field"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Пошук секції..." /></div>
              <div className="filter-buttons">
                <button className={filter === "all" ? "filter active" : "filter"} onClick={() => setFilter("all")}>Усі секції</button>
                <button className={filter === "kids" ? "filter active" : "filter"} onClick={() => setFilter("kids")}>Дитячі</button>
              </div>
            </div>
          </div>
          <div className="section-grid">
            {visibleSections.map(section => <SectionCard key={section.id} section={section} />)}
          </div>
          {visibleSections.length === 0 && <p className="empty-state">Нічого не знайдено. Спробуйте інший запит.</p>}
        </section>

        <section className="about-band" id="about">
          <div><span className="eyebrow">НАША ФІЛОСОФІЯ</span><h2>Більше, ніж тренування.</h2></div>
          <p>Ми створюємо середовище, де кожен може розвиватися у власному темпі — від першого заняття до впевнених спортивних результатів.</p>
        </section>

        <section className="section-wrap" id="coaches">
          <div className="section-top simple"><div><span className="eyebrow">ЛЮДИ, ЯКІ НАДИХАЮТЬ</span><h2>Наші тренери<span>.</span></h2></div></div>
          {coaches.length ? <div className="coach-grid">{coaches.map(coach => <article className="coach-card" key={coach.id}>
            {coach.photo_url ? <img src={coach.photo_url} alt={coach.name} /> : <div className="coach-placeholder"><Users /></div>}
            <h3>{coach.name}</h3><p>{coach.experience_years} років досвіду</p><small>{coach.bio}</small>
          </article>)}</div> : <p className="muted">Інформація про тренерів незабаром з’явиться.</p>}
        </section>

        <section className="location-section" id="locations">
          <div><span className="eyebrow">ЗРУЧНО ПОРУЧ</span><h2>Наші локації<span>.</span></h2></div>
          {locations.length ? <div className="location-grid">{locations.map(location => <article className="location-card" key={location.id}><MapPin /><h3>{location.name}</h3><p>{location.address}</p>{location.phone && <a href={`tel:${location.phone}`}>{location.phone}</a>}</article>)}</div> : <p className="muted">Адреси залів будуть опубліковані тут.</p>}
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy"><span className="eyebrow">ЗРОБИ ПЕРШИЙ КРОК У МАЙБУТНЄ</span><h2>Готовий почати?</h2><p>Залиш заявку — команда клубу зв’яжеться з тобою та допоможе обрати секцію.</p>
            {club?.phone && <a className="contact-phone" href={`tel:${club.phone}`}>{club.phone}</a>}
            <div className="social-links"><a href="#" aria-label="Instagram"><Instagram /></a><a href="#" aria-label="Facebook"><Facebook /></a></div>
          </div>
          <ContactForm club={club} sections={sections} />
        </section>
      </main>
      <footer className="footer"><a className="brand" href="/"><span className="brand-mark">S</span>{club?.name}</a><span>© {new Date().getFullYear()} {club?.name}. Усі права захищені.</span><a href={`mailto:${club?.email || ""}`}>{club?.email}</a></footer>
    </div>
  );
}
