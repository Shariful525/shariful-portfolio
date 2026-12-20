import type { ProjectSlug } from "./projects";
import { FloatShot, Frame } from "./Frame";

/**
 * Snapshot composition for each project: a main screen in browser chrome with
 * secondary screens floating over it. BD Commerce uses the product's real
 * screenshots; Dream Visa and Gulshan Cafe use illustrations drawn from their
 * real routes, schema and API (no screenshots of those exist).
 */
export function ProjectVisual({ slug, size = "card" }: { slug: ProjectSlug; size?: "card" | "hero" }) {
  const hero = size === "hero";
  const main = hero ? "(min-width: 1024px) 70vw, 100vw" : "(min-width: 1024px) 45vw, 100vw";
  const small = hero ? "(min-width: 1024px) 22vw, 40vw" : "(min-width: 1024px) 15vw, 40vw";

  if (slug === "dream-visa-consultancy") {
    return (
      <div className="relative h-full w-full">
        <Frame
          src="/work/dream-visa/application.svg"
          alt="Illustration of the Dream Visa super-admin screen: an application with its timeline steps, required documents and invoice."
          url="admin · dream visa"
          sizes={main}
          reveal="up"
          objectPosition="0% 0%"
          priority={hero}
          className="absolute left-0 top-0 right-[13%] bottom-[9%]"
        />
        <FloatShot
          src="/work/dream-visa/student-timeline.svg"
          alt="Illustration of the student panel on a phone: application progress and the steps visible to the student."
          sizes={small}
          float={14}
          rounded="rounded-[22px]"
          className="bottom-0 right-0 aspect-[1/2] w-[27%]"
        />
      </div>
    );
  }

  if (slug === "bd-commerce") {
    return (
      <div className="relative h-full w-full">
        <Frame
          src="/work/bd-commerce/dashboard.webp"
          alt="BD Commerce seller dashboard: net profit, order value, customers, expenses and a selling statistics chart."
          url="panel · bd commerce"
          sizes={main}
          reveal="up"
          objectPosition="0% 0%"
          priority={hero}
          className="absolute left-0 top-0 h-[78%] w-[84%]"
        />
        <FloatShot
          src="/work/bd-commerce/pos.webp"
          alt="BD Commerce point-of-sale screen with a product grid and the bill."
          sizes={small}
          float={12}
          className="bottom-0 right-0 aspect-[4/3] w-[46%]"
        />
        <FloatShot
          src="/work/bd-commerce/storefront.webp"
          alt="A BD Commerce storefront theme with a green hero banner."
          sizes={small}
          float={20}
          className="bottom-[6%] left-[6%] hidden aspect-[4/3] w-[30%] sm:block"
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <Frame
        src="/work/gulshan-cafe/api.svg"
        alt="Illustration of the Gulshan Cafe API: a public QR order request, its response, the order pipeline and the order's activity."
        url="api · gulshan cafe"
        tone="dark"
        sizes={main}
        reveal="up"
        objectPosition="0% 0%"
        priority={hero}
        className="absolute left-0 top-0 right-[16%] bottom-[8%]"
      />
      <FloatShot
        src="/work/gulshan-cafe/status.svg"
        alt="The order status machine: placed, preparing, ready, served, completed, with cancellation allowed from any status."
        sizes={small}
        float={16}
        rounded="rounded-[18px]"
        className="bottom-0 right-0 aspect-[3/4] w-[29%]"
      />
    </div>
  );
}
