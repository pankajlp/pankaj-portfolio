// Illustrative sample used on the homepage and /rfq: five RFQ lines as they
// arrive (email, Excel, PDF) and the priced lane rows they become. Not real
// rates or customers; every place that shows them carries DemoDataNotice.
export type SampleLane = {
  raw: string;
  pol: string;
  pod: string;
  equip: string;
  rate: string;
  match: string;
};

export const sampleLanes: SampleLane[] = [
  { raw: "SHA-RTM 4x40HC FAK, Q1 contract", pol: "Shanghai", pod: "Rotterdam", equip: "40HC × 4", rate: "$ 1,720", match: "Exact lane, Nov" },
  { raw: "Savannah > HAM 2 x 20DV, 20t each", pol: "Savannah", pod: "Hamburg", equip: "20GP × 2", rate: "$ 1,150", match: "Exact lane, Oct" },
  { raw: "ANR/HOU 40' reefer +4C x1 (pls quote ASAP)", pol: "Antwerp", pod: "Houston", equip: "40RF × 1", rate: "$ 3,400", match: "Nearest: Rotterdam" },
  { raw: "NSA - JEA 2x20 GP gen cargo, ready 15th", pol: "Nhava Sheva", pod: "Jebel Ali", equip: "20GP × 2", rate: "$ 410", match: "Exact lane, Aug" },
  { raw: "Busan to Felixstowe 1x40ft, FOB", pol: "Busan", pod: "Felixstowe", equip: "40GP × 1", rate: "$ 1,980", match: "Exact lane, Sep" },
];
