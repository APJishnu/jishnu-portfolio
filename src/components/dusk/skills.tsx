import { otherTools, skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" className="dk-section" aria-labelledby="skills-title">
      <div className="dk-container">
        <header className="dk-head" data-reveal>
          <h2 id="skills-title" className="dk-h2">
            Skills
          </h2>
        </header>

        <div className="dk-skills" data-reveal>
          {skillGroups.map((g) => (
            <div key={g.id} className="dk-skill-group">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="dk-also" data-reveal>
          <span>Also</span> {otherTools.join(" · ")}
        </p>
      </div>
    </section>
  );
}
