import { SectionTag } from "../../home/ui";
import { Frame } from "../Frame";

const SLIDES = [
  { file: "dashboard", group: "Seller panel", title: "Dashboard", alt: "Seller dashboard with profit, order value, customers, expenses, order-stage tiles and a selling statistics chart." },
  { file: "orders", group: "Seller panel", title: "Orders", alt: "Orders list with today's orders, sales and profit, filters and order statuses." },
  { file: "order-detail", group: "Seller panel", title: "Order detail", alt: "Order detail with items, order tracking, payment method and status, discount and summary." },
  { file: "product-editor", group: "Seller panel", title: "Add product", alt: "Add-product form with product type, barcode, organisation fields, images and variant values." },
  { file: "pos", group: "Seller panel", title: "Point of sale", alt: "Point-of-sale screen with a product grid by category and the bill." },
  { file: "customer", group: "Seller panel", title: "Customer", alt: "Customer profile with total orders, spend, contact details and their order list." },
  { file: "brands", group: "Seller panel", title: "Brands", alt: "Brand catalogue grid with product counts." },
  { file: "storefront-elite", group: "Storefront", title: "Elite theme", alt: "Storefront home page in the Elite theme with a promotional hero and top categories." },
  { file: "featured-products", group: "Storefront", title: "Featured products", alt: "Storefront featured products grid with colour options and add-to-cart buttons." },
  { file: "product-page", group: "Storefront", title: "Product page", alt: "Product page with gallery, price, colour and size selection and buy buttons." },
  { file: "search", group: "Storefront", title: "Search", alt: "Search overlay with suggested keywords and recently viewed products." },
  { file: "sign-up", group: "Storefront", title: "Sign up", alt: "Sign-up page with phone or email registration." },
  { file: "storefront", group: "Storefront", title: "Green theme", alt: "Storefront home page in a green theme." },
] as const;

/**
 * The product, screen by screen: real screenshots on a horizontal track.
 * Desktop pins the section and scrolls the track sideways (caseMotion →
 * hGallery); touch devices get a native swipe with snap points instead.
 */
export function BdGallery() {
  return (
    <section aria-labelledby="gallery-title" className="relative bg-[#0e2a1c] text-paper [overflow:clip]">
      <div data-hg className="relative lg:flex lg:h-[100svh] lg:flex-col lg:justify-center">
        <div className="shell pt-[clamp(5rem,9vw,7rem)] lg:pt-0">
          <div className="grid-12 items-end gap-y-6">
            <div className="col-span-12 lg:col-span-7">
              <SectionTag className="text-paper/75">The product</SectionTag>
              <h2 id="gallery-title" data-split="lines" className="t-h2 mt-6">
                Screen by screen<span className="text-lime-300">.</span>
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <p data-reveal className="t-body max-w-[44ch] text-paper/65">
                Seven seller-panel screens and six from the storefront, straight from the product.
                <span className="lg:hidden"> Swipe to see them all.</span>
              </p>
              <div data-reveal className="mt-5 hidden items-center gap-3 lg:flex">
                <span className="relative block h-[2px] w-full max-w-[220px] overflow-hidden bg-paper/15">
                  <span data-hg-progress className="absolute inset-0 block origin-left bg-lime-300" />
                </span>
                <span className="t-label text-paper/45">13 screens</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:pb-[clamp(5rem,9vw,7rem)] lg:mt-12 [scrollbar-width:none]">
          <ul data-hg-track className="flex w-max gap-4 px-[var(--gutter)] lg:gap-6">
            {SLIDES.map((s) => (
              <li key={s.file} data-hg-slide className="w-[82vw] shrink-0 snap-center sm:w-[60vw] lg:w-auto">
                <Frame
                  src={`/work/bd-commerce/${s.file}.webp`}
                  alt={s.alt}
                  sizes="(min-width: 1024px) 60vw, 82vw"
                  className="aspect-[4/3] w-full lg:h-[min(58svh,600px)] lg:w-auto"
                />
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="t-label text-paper/45">{s.group}</span>
                  <span className="text-[1.05rem] font-bold tracking-[-0.02em]">{s.title}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
