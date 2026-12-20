import { NAV_LINKS, PROFILE } from "./content";
import { Roll } from "./ui";
import { LocalClock } from "./LocalClock";

export function SiteFooter({ base = "" }: { base?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 overflow-hidden bg-ink text-paper">
      <div className="shell">
        <div className="rule text-paper" />
        <div className="grid-12 gap-y-10 py-12 text-[0.8125rem]">
          <div className="col-span-6 md:col-span-3">
            <p className="t-label text-paper/40">Index</p>
            <ul className="mt-4 grid gap-2 font-medium">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`${base}#${l.id}`}>
                    <Roll>{l.label}</Roll>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="t-label text-paper/40">Elsewhere</p>
            <ul className="mt-4 grid gap-2 font-medium">
              <li>
                <a href={PROFILE.resume} target="_blank" rel="noreferrer">
                  <Roll>Résumé</Roll>
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  <Roll>LinkedIn</Roll>
                </a>
              </li>
              <li>
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  <Roll>GitHub</Roll>
                </a>
              </li>
              <li>
                <a href={PROFILE.npm} target="_blank" rel="noreferrer">
                  <Roll>npm</Roll>
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="t-label text-paper/40">Local time</p>
            <p className="mt-4 font-medium">
              Dhaka, Bangladesh
              <br />
              <span className="text-paper/60">
                <LocalClock /> GMT+6
              </span>
            </p>
          </div>
          <div className="col-span-6 flex flex-col items-start md:col-span-3 md:items-end">
            <p className="t-label text-paper/40">Back</p>
            <a href="#top" className="mt-4 font-medium">
              <Roll>To the top ↑</Roll>
            </a>
          </div>
        </div>
      </div>

      <div className="shell">
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap font-black uppercase leading-[0.78] tracking-[-0.065em] text-paper [font-size:clamp(1.7rem,11.2vw,16.5rem)] pb-[0.06em]"
        >
          Shariful Islam
        </p>
      </div>
      <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-5 text-[0.6875rem] uppercase tracking-[0.14em] text-paper/45">
        <span>© {year} Shariful Islam</span>
        <span>Full-Stack Developer · Built with Next.js &amp; GSAP</span>
      </div>
    </footer>
  );
}
