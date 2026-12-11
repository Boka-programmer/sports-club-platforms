import { ArrowUpRight } from "lucide-react";
import type { SportSection } from "../types";

export default function SectionCard({ section }: { section: SportSection }) {
  return (
    <article className="section-card">
      <div className="section-image">
        {section.image_url
          ? <img src={section.image_url} alt={section.name} />
          : <span className="section-placeholder">✦</span>}
      </div>
      <div className="section-card-body">
        <span className="eyebrow">ВІК ВІД {section.min_age} РОКІВ</span>
        <h3>{section.name}</h3>
        <p>{section.description || "Дізнайтеся більше про напрям та умови тренувань."}</p>
        <a href="#contact" className="text-link">Запитати про секцію <ArrowUpRight size={17} /></a>
      </div>
    </article>
  );
}
