import Image from "next/image";

type Screen = { src: string; alt: string; width: number; height: number };

// A real screen of RFQ Intelligence in a plain window frame. On phones it shows the part beside the menu, enlarged, so it stays readable. The data in every screen is fictitious.
export default function ProductShot({ screen, sizes = "(min-width: 1024px) 60vw, 175vw", caption = true }: { screen: Screen; sizes?: string; caption?: boolean }) {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-rule-2 bg-paper shadow-[0_18px_40px_rgb(23_32_43/0.12)]">
        <div aria-hidden="true" className="flex gap-1.5 border-b border-rule bg-paper-3 px-4 py-2.5">
          {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-rule-2" />)}
        </div>
        <Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes={sizes} className="block h-auto w-full max-sm:-ml-[31%] max-sm:w-[175%] max-sm:max-w-none" />
      </div>
      {caption && <figcaption className="meta mt-3">RFQ Intelligence on fictitious sample data.</figcaption>}
    </figure>
  );
}
