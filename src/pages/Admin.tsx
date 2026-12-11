import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { LayoutDashboard, Dumbbell, Users, MapPin, CalendarDays, Settings, LogOut, Plus, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import type { Club, SportSection, Coach, Location } from "../types";

type Tab = "overview" | "sections" | "coaches" | "locations" | "leads" | "settings";

export default function Admin() {
  const { user, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>("overview");
  const [club, setClub] = useState<Club | null>(null);
  const [sections, setSections] = useState<SportSection[]>([]);
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [leads, setLeads] = useState<{id:string;name:string;phone:string;created_at:string}[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sectionName, setSectionName] = useState("");
  const [sectionAge, setSectionAge] = useState(5);
  const [coachName, setCoachName] = useState("");
  const [locationName, setLocationName] = useState("");
  const [locationAddress, setLocationAddress] = useState("");
  const [clubName, setClubName] = useState("");

  async function load() {
    if (!supabase || !user) return;
    setError("");
    const { data: memberships, error: membershipError } = await supabase.from("club_members").select("club_id, role, clubs(*)").eq("user_id", user.id);
    if (membershipError) { setError(membershipError.message); return; }
    const membership = memberships?.[0] as unknown as { clubs: Club } | undefined;
    if (!membership?.clubs) { setError("Для цього користувача ще не створено членство в клубі. Додайте його через SQL інструкції в README."); return; }
    const selectedClub = membership.clubs;
    setClub(selectedClub); setClubName(selectedClub.name);
    const [s,c,l,le] = await Promise.all([
      supabase.from("sections").select("*").eq("club_id", selectedClub.id).order("created_at", {ascending:false}),
      supabase.from("coaches").select("*").eq("club_id", selectedClub.id).order("created_at", {ascending:false}),
      supabase.from("locations").select("*").eq("club_id", selectedClub.id).order("created_at", {ascending:false}),
      supabase.from("leads").select("id,name,phone,created_at").eq("club_id", selectedClub.id).order("created_at", {ascending:false})
    ]);
    if (s.error || c.error || l.error || le.error) setError("Не вдалося завантажити частину даних. Перевірте SQL-політики.");
    setSections((s.data as SportSection[]) ?? []); setCoaches((c.data as Coach[]) ?? []);
    setLocations((l.data as Location[]) ?? []); setLeads(le.data ?? []);
  }

  useEffect(() => { void load(); }, [user]);

  async function addSection(e: FormEvent) {
    e.preventDefault(); if (!supabase || !club) return; setBusy(true);
    const { error: err } = await supabase.from("sections").insert({club_id:club.id,name:sectionName,slug:sectionName.toLowerCase().trim().replace(/[^a-z0-9а-яіїєґ]+/gi,"-"),min_age:sectionAge,is_active:true});
    setBusy(false); if (err) setError(err.message); else {setSectionName(""); await load();}
  }
  async function addCoach(e: FormEvent) {
    e.preventDefault(); if (!supabase || !club) return; setBusy(true);
    const {error:err}=await supabase.from("coaches").insert({club_id:club.id,name:coachName,experience_years:0,is_active:true});
    setBusy(false); if(err)setError(err.message); else {setCoachName("");await load();}
  }
  async function addLocation(e: FormEvent) {
    e.preventDefault(); if (!supabase || !club) return; setBusy(true);
    const {error:err}=await supabase.from("locations").insert({club_id:club.id,name:locationName,address:locationAddress});
    setBusy(false); if(err)setError(err.message); else {setLocationName("");setLocationAddress("");await load();}
  }
  async function remove(table: "sections"|"coaches"|"locations", id: string) {
    if (!supabase || !confirm("Видалити цей запис?")) return;
    const {error:err}=await supabase.from(table).delete().eq("id",id);
    if(err)setError(err.message); else await load();
  }
  async function saveSettings(e: FormEvent) {
    e.preventDefault(); if(!supabase || !club)return; setBusy(true);
    const {error:err}=await supabase.from("clubs").update({name:clubName}).eq("id",club.id);
    setBusy(false);if(err)setError(err.message);else await load();
  }

  const menu: {id:Tab;label:string;icon:typeof LayoutDashboard}[] = [
    {id:"overview",label:"Огляд",icon:LayoutDashboard},{id:"sections",label:"Секції",icon:Dumbbell},
    {id:"coaches",label:"Тренери",icon:Users},{id:"locations",label:"Локації",icon:MapPin},
    {id:"leads",label:"Заявки",icon:CalendarDays},{id:"settings",label:"Налаштування",icon:Settings}
  ];

  return <div className="admin-layout">
    <aside className="admin-sidebar"><Link className="brand" to="/">SPORTLY</Link><span className="sidebar-caption">КЕРУВАННЯ КЛУБОМ</span>
      {menu.map(item=><button key={item.id} className={tab===item.id?"side-link selected":"side-link"} onClick={()=>setTab(item.id)}><item.icon size={18}/>{item.label}</button>)}
      <button className="side-link logout" onClick={()=>void signOut()}><LogOut size={18}/>Вийти</button>
    </aside>
    <main className="admin-main"><header className="admin-top"><div><span className="eyebrow">АДМІНІСТРУВАННЯ</span><h1>{club?.name || "Мій клуб"}</h1></div><span className="user-email">{user?.email}</span></header>
      {error && <p className="notice">{error}</p>}
      {tab==="overview" && <><h2>Огляд</h2><div className="stats-grid"><div className="stat-card"><Dumbbell/><strong>{sections.length}</strong><span>Секцій</span></div><div className="stat-card"><Users/><strong>{coaches.length}</strong><span>Тренерів</span></div><div className="stat-card"><MapPin/><strong>{locations.length}</strong><span>Локацій</span></div><div className="stat-card"><CalendarDays/><strong>{leads.length}</strong><span>Заявок</span></div></div><div className="admin-panel"><h3>Швидкий старт</h3><p>Додайте секції, тренерів і спортивні локації. Після збереження вони з’являться на публічному сайті клубу.</p><button className="button button-primary" onClick={()=>setTab("sections")}>Додати першу секцію</button></div></>}
      {tab==="sections" && <><div className="admin-heading"><h2>Спортивні секції</h2></div><form className="inline-create" onSubmit={addSection}><input required placeholder="Назва секції" value={sectionName} onChange={e=>setSectionName(e.target.value)}/><input type="number" min="0" max="100" value={sectionAge} onChange={e=>setSectionAge(Number(e.target.value))} aria-label="Мінімальний вік"/><button className="button button-primary" disabled={busy}><Plus size={17}/> Додати</button></form><div className="admin-list">{sections.map(s=><div className="admin-row" key={s.id}><div><strong>{s.name}</strong><small>Від {s.min_age} років · {s.is_active?"Активна":"Прихована"}</small></div><button className="icon-button" onClick={()=>void remove("sections",s.id)} aria-label="Видалити"><Trash2/></button></div>)}</div></>}
      {tab==="coaches" && <><h2>Тренери</h2><form className="inline-create" onSubmit={addCoach}><input required placeholder="Ім’я тренера" value={coachName} onChange={e=>setCoachName(e.target.value)}/><button className="button button-primary" disabled={busy}><Plus size={17}/> Додати</button></form><div className="admin-list">{coaches.map(c=><div className="admin-row" key={c.id}><div><strong>{c.name}</strong><small>Досвід: {c.experience_years} років</small></div><button className="icon-button" onClick={()=>void remove("coaches",c.id)} aria-label="Видалити"><Trash2/></button></div>)}</div></>}
      {tab==="locations" && <><h2>Локації клубів</h2><form className="inline-create" onSubmit={addLocation}><input required placeholder="Назва залу" value={locationName} onChange={e=>setLocationName(e.target.value)}/><input required placeholder="Адреса" value={locationAddress} onChange={e=>setLocationAddress(e.target.value)}/><button className="button button-primary" disabled={busy}><Plus size={17}/> Додати</button></form><div className="admin-list">{locations.map(l=><div className="admin-row" key={l.id}><div><strong>{l.name}</strong><small>{l.address}</small></div><button className="icon-button" onClick={()=>void remove("locations",l.id)} aria-label="Видалити"><Trash2/></button></div>)}</div></>}
      {tab==="leads" && <><h2>Заявки</h2><div className="admin-list">{leads.map(l=><div className="admin-row" key={l.id}><div><strong>{l.name}</strong><small>{l.phone} · {new Date(l.created_at).toLocaleString("uk-UA")}</small></div></div>)}{!leads.length&&<p className="muted">Поки немає заявок.</p>}</div></>}
      {tab==="settings" && <><h2>Налаштування клубу</h2><form className="settings-form" onSubmit={saveSettings}><label>Назва клубу<input value={clubName} onChange={e=>setClubName(e.target.value)} required/></label><button className="button button-primary" disabled={busy}>Зберегти</button></form><p className="muted">Зміна кольорів, логотипу, контактів та обкладинки буде наступним кроком розвитку панелі.</p></>}
    </main>
  </div>;
}
