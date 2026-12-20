import { IconArrowUpRight, IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";
import { PROFILE } from "./content";
import { ArrowButton, SectionTag } from "./ui";

const CHANNELS = [
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, Icon: IconMail },
  { label: "LinkedIn", value: "in/shariful-islam", href: PROFILE.linkedin, Icon: IconBrandLinkedin },
  { label: "GitHub", value: "Shariful525", href: PROFILE.github, Icon: IconBrandGithub },
] as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative z-10 overflow-hidden bg-ink text-paper">
      {/* drifting outlined monogram */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-end">
        <span
          data-drift
          className="outline-mono select-none font-black leading-none tracking-[-0.08em] [font-size:clamp(18rem,48vw,52rem)] translate-x-[18%]"
        >
          SI
        </span>
      </div>

      <div className="shell relative pb-[clamp(4rem,8vw,7rem)] pt-[clamp(6rem,12vw,11rem)]">
        <SectionTag className="text-paper/70">
          Contact
        </SectionTag>

        <h2
          id="contact-title"
          data-split="lines"
          className="t-hero mt-8 [font-size:clamp(2.9rem,8.4vw,11rem)]"
        >
          <span className="block text-stone">Have an idea?</span>
          <span className="block md:pl-[calc((100%+var(--gap))/12*1)]">
            Let&rsquo;s make it real<span className="text-lime-300">.</span>
          </span>
        </h2>

        <div className="grid-12 mt-[clamp(3rem,6vw,5rem)] gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <p data-reveal className="t-lead text-paper/80">
              Whether you&rsquo;re building a new product, improving an existing application, or looking for
              someone to collaborate with, I&rsquo;d love to hear about it.
            </p>
            <div data-reveal className="mt-10">
              <div className="flex flex-wrap gap-3">
                <ArrowButton href={`mailto:${PROFILE.email}`}>Start a conversation</ArrowButton>
                <ArrowButton href={PROFILE.resume} variant="ghost" icon="resume">
                  View résumé
                </ArrowButton>
              </div>
            </div>
          </div>

          <ul data-stagger className="col-span-12 border-t border-white/12 lg:col-span-6 lg:col-start-7">
            {CHANNELS.map(({ label, value, href, Icon }) => (
              <li key={label} className="border-b border-white/12">
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-5 md:py-6"
                >
                  <Icon size={22} stroke={1.5} aria-hidden="true" className="text-paper/50 transition-colors group-hover:text-lime-300" />
                  <span className="min-w-0">
                    <span className="t-label block text-paper/45">{label}</span>
                    <span className="mt-1 block text-[clamp(1rem,5vw,1.1rem)] [overflow-wrap:anywhere] sm:truncate sm:text-[clamp(1.1rem,1.8vw,1.6rem)] font-bold tracking-[-0.025em] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">
                      {value}
                    </span>
                  </span>
                  <IconArrowUpRight
                    size={22}
                    stroke={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime-300"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
