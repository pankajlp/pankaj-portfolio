import Screenshot from "./Screenshot";

type Screen = { src: string; alt: string; width: number; height: number };

// A real screen of RFQ Intelligence in a plain window frame. Phones get their own picture of the same screen. The data in every screen is fictitious.
export default function ProductShot({ screen, sizes = "(min-width: 1024px) 60vw, 100vw", caption = true }: { screen: Screen; sizes?: string; caption?: boolean }) {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-rule-2 bg-paper shadow-[0_18px_40px_rgb(23_32_43/0.12)]">
        <div aria-hidden="true" className="flex gap-1.5 border-b border-rule bg-paper-3 px-4 py-2.5">
          {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-rule-2" />)}
        </div>
        <Screenshot src={screen.src} phone={screen.src.replace("/images/product/", "product-").replace(".webp", "")} alt={screen.alt} width={screen.width} height={screen.height} sizes={sizes} />
      </div>
      {caption && <figcaption className="meta mt-3">RFQ Intelligence on fictitious sample data.</figcaption>}
    </figure>
  );
}
