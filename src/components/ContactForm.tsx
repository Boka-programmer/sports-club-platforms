import { useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase";
import type { Club, SportSection } from "../types";

export default function ContactForm({ club, sections }: { club: Club | null; sections: SportSection[] }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!club || !supabase) {
      setMessage("Заявки запрацюють після підключення Supabase та створення клубу.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("leads").insert({
      club_id: club.id, name, phone, section_id: sectionId || null
    });
    setBusy(false);
    if (error) setMessage("Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.");
    else {
      setMessage("Дякуємо! Заявку надіслано.");
      setName(""); setPhone(""); setSectionId("");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Ваше ім’я<input required value={name} onChange={e => setName(e.target.value)} placeholder="Наприклад, Олена" /></label>
      <label>Телефон<input required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+380..." /></label>
      <label>Цікавить секція
        <select value={sectionId} onChange={e => setSectionId(e.target.value)}>
          <option value="">Поки не визначився / визначилась</option>
          {sections.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <button className="button button-primary" disabled={busy}>{busy ? "Надсилаємо..." : "Надіслати заявку"}</button>
      {message && <p className="form-message" role="status">{message}</p>}
      <small>Надсилаючи форму, ви погоджуєтесь на обробку контактних даних для відповіді на заявку.</small>
    </form>
  );
}
