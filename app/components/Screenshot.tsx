import { getImageProps } from "next/image";

// Phone versions (public/images/phone, 1170 px wide) and their heights. Each is the same product screen photographed
// at a phone-like width and ends at a column and row edge, so nothing is cut off.
const PHONE_HEIGHTS: Record<string, number> = {
  "demo-award": 1372,
  "demo-customer-file": 1980,
  "demo-learn": 1494,
  "demo-rates": 1045,
  "demo-rfq": 1019,
  "demo-teams": 1477,
  "product-all-in": 929,
  "product-analytics": 914,
  "product-carrier-contracts": 971,
  "product-customer-file": 1980,
  "product-returns": 1141,
  "product-rfq-inbox": 969,
  "product-teams": 1204,
  "product-tender-brief": 1320,
};

// A product screenshot: the desktop picture from 640 px up, its phone version below that. Only one of the two is downloaded.
export default function Screenshot({ src, phone, alt, width, height, sizes }: { src: string; phone: string; alt: string; width: number; height: number; sizes: string }) {
  const { props } = getImageProps({ src, alt, width, height, sizes });
  const phoneHeight = PHONE_HEIGHTS[phone];
  const small = phoneHeight ? getImageProps({ src: `/images/phone/${phone}.webp`, alt, width: 1170, height: phoneHeight, sizes: "calc(100vw - 32px)" }).props : null;
  return (
    <picture>
      {small && <source media="(max-width: 639.98px)" srcSet={small.srcSet} sizes={small.sizes} width={1170} height={phoneHeight} />}
      <img {...props} alt={alt} className="block h-auto w-full" />
    </picture>
  );
}
