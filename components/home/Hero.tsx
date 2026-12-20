import { DevStage } from "./DevStage";
import { ArrowButton } from "./ui";
import { LocalClock } from "./LocalClock";
import { PROFILE } from "./content";

/**
 * Hero. Server-rendered markup; all motion is attached by <HomeMotion />.
 * Greeting and headline lines sit inside overflow-hidden masks so each one
 * rises from behind its own clipping boundary; the developer workspace
 * (DevStage) opens with a clip-path wipe, then its editor types itself out.
 *
 * Layout: mobile sets the greeting beside a compact </> badge above a
 * full-width headline; from lg the workspace takes the right four columns.
 */
export function Hero() {
  return (
    <section
      id="top"
      data-hero
      aria-labelledby="hero-title"
      className="relative z-0 min-h-[100svh] overflow-hidden bg-[#0c0c0c] text-paper sm:sticky sm:top-0 sm:h-[100svh] sm:min-h-[620px]"
    >
      <div className="hero-noise" aria-hidden="true" />

      <div data-hero-content className="shell relative flex min-h-[100svh] flex-col pb-6 pt-[5.5rem] sm:h-full sm:min-h-0 sm:pb-5 sm:pt-24 md:pb-7 md:pt-28">
        <div className="grid-12 min-h-0 flex-1 grid-rows-[auto_1fr] gap-y-6">
          {/* Greeting — the name is the first thing to read */}
          <p className="col-span-7 row-start-1 self-start font-black uppercase leading-[0.92] tracking-[-0.035em] [font-size:clamp(1.65rem,7.6vw,2.6rem)] md:col-span-7 md:[font-size:clamp(2.2rem,4.6vw,3rem)] lg:col-span-8 lg:[font-size:clamp(2.6rem,min(4.3vw,7.2svh),5rem)]">
            <span className="mask-line" data-hero-line="greet">
              <span>Hello, I&rsquo;m</span>
            </span>
            <span className="mask-line" data-hero-line="greet">
              <span className="text-lime-300">Shariful Islam</span>
            </span>
          </p>

          {/* Developer workspace (replaces the portrait) */}
          <figure
            data-hero-portrait
            className="relative col-span-5 col-start-8 row-start-1 aspect-square self-start sm:aspect-[4/5] overflow-hidden rounded-[22px] md:col-span-4 md:col-start-9 lg:row-span-2 lg:aspect-auto lg:h-full lg:self-stretch lg:rounded-[28px]"
          >
            <span data-hero-portrait-img className="absolute inset-0 block">
              <DevStage />
            </span>
          </figure>

          {/* Headline */}
          <h1
            id="hero-title"
            className="t-hero col-span-12 row-start-2 select-none self-end whitespace-nowrap pb-[0.04em] [font-size:clamp(2.4rem,min(12.1vw,13svh),13rem)] md:[font-size:clamp(3.1rem,min(10.4vw,13svh),13rem)] lg:col-span-8 lg:[font-size:clamp(3.1rem,min(8.2vw,12.8svh),12rem)]"
          >
            <span className="mask-line" data-hero-line="a">
              <span>I don&rsquo;t just</span>
            </span>
            <span className="mask-line" data-hero-line="a">
              <span>write code.</span>
            </span>
            <span className="mask-line pl-[0.55em] lg:pl-[0.3em]" data-hero-line="b">
              <span className="text-white">I build</span>
            </span>
            <span className="mask-line pl-[0.55em] lg:pl-[0.3em]" data-hero-line="b">
              <span className="text-white">
                what&rsquo;s next<span className="text-lime-300">.</span>
              </span>
            </span>
          </h1>
        </div>

        {/* Baseline bar */}
        <div className="mt-6 md:mt-8">
          <div className="rule text-paper" data-hero-rule />
          <div className="grid-12 items-end gap-y-6 pt-5 md:pt-6">
            <p
              data-hero-desc
              className="t-body col-span-12 max-w-[34ch] text-stone sm:col-span-7 lg:col-span-4"
            >
              Full-Stack Developer crafting scalable digital products, meaningful experiences, and
              powerful web applications.
            </p>

            <div className="col-span-12 flex flex-wrap items-center gap-x-3 gap-y-4 sm:col-span-5 sm:gap-x-7 sm:justify-end lg:col-span-6 lg:col-start-5 lg:justify-start">
              <div data-hero-cta>
                <ArrowButton href="#work" direction="down">
                  Explore my work
                </ArrowButton>
              </div>
              <div data-hero-cta>
                <ArrowButton href={PROFILE.resume} variant="ghost" icon="resume">
                  View résumé
                </ArrowButton>
              </div>
              <div data-hero-cta>
                <a href="#contact" className="link-line text-paper">
                  Let&rsquo;s connect
                </a>
              </div>
            </div>

            <div
              data-hero-fade
              data-hero-scroll
              className="col-span-12 flex items-end justify-between gap-6 text-[0.6875rem] uppercase tracking-[0.16em] text-stone max-sm:hidden lg:col-span-2 lg:col-start-11"
            >
              <a href="#about" className="group flex items-center gap-3" aria-label="Scroll to introduction">
                <span className="relative block h-10 w-px overflow-hidden bg-white/15">
                  <span className="scroll-tick absolute left-0 top-0 block h-1/2 w-px bg-paper" />
                </span>
                <span>Scroll</span>
              </a>
              <span className="text-right">
                Dhaka <span className="text-stone/60">GMT+6</span>
                <br />
                <LocalClock />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
