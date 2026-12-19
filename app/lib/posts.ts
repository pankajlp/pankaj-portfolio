// Insights articles written as data and rendered by app/insights/[slug]/page.tsx.
// Paragraph strings support **bold** only. Every factual claim about the market
// is attributed in the text and listed under `sources`, with the date it was read.

export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string; // ISO
  readMin: number;
  image: string;
  imageAlt: string;
  description: string;
  intro: string[];
  sections: { heading: string; paras: string[] }[];
  sources: { label: string; url: string }[];
};

export const posts: Post[] = [
  {
    slug: "december-rate-rebound-and-january-validity",
    title: "Three weeks up: the December rebound and the quotes you are about to send",
    subtitle:
      "When the index turns in the last fortnight of the year, the dangerous line in a quote is the validity date, not the rate.",
    category: "Market Watch",
    date: "2026-12-18",
    readMin: 6,
    image: "/images/insights/rebound.webp",
    imageAlt: "A container ship's bow cutting through an ocean swell at sunset",
    description:
      "Drewry's World Container Index rose for a third straight week to $4,609 per 40ft on 17 December, led by Asia-Europe. What that means for quotes that run into January.",
    intro: [
      "On 17 December Drewry's World Container Index rose 6% to $4,609 per 40ft container, its third consecutive weekly increase and, in Drewry's words, its highest level since July 2026. Two weeks earlier the index had just ended a run of five straight declines.",
      "The movement was not even. Shanghai to Rotterdam and Shanghai to Genoa both rose 15% in the week, to $4,869 and $6,670. Shanghai to Los Angeles fell 3% to $6,316, and Shanghai to New York rose 4% to $7,660. Drewry expects Asia-Europe rates to keep rising in the coming weeks, citing carrier FAK and peak season surcharge increases announced for January, and expects the transpacific to stay broadly stable next week.",
      "For a forwarder, the interesting question is not where the index goes. It is what happens to every quote that leaves the desk this week with a validity date in January.",
    ],
    sections: [
      {
        heading: "The rate you send is a bet on the rate you will buy",
        paras: [
          "A customer quote in a rising market is a short position. You commit to a sell rate today, and you buy the space later, sometimes weeks later, at whatever the carrier is charging then. When the index is drifting down, a generous validity window costs nothing. When Asia-Europe moves 15% in one week and carriers have already published January increases, the same window is open exposure.",
          "That exposure is concentrated. A forwarder's quote book is rarely spread evenly across trades; it leans toward a handful of corridors. If those corridors are Asia to North Europe and the Mediterranean, this month's numbers matter a lot. If the book is mostly transpacific, Drewry's own outlook suggests the pressure is lower for now.",
        ],
      },
      {
        heading: "Read the surcharge notices, not just the index",
        paras: [
          "Index moves are the visible part. The more useful signal is the set of FAK and PSS notices carriers send before the moves happen, because they tell you the date on which your buy rate changes. A quote that is valid until 15 January on a lane where a PSS takes effect on 1 January has a known gap in it.",
          "The practical fix is old-fashioned: keep a dated list of announced increases per carrier and trade, and check every outgoing quote's validity against it. This is exactly the kind of cross-check that gets skipped in the last week before a holiday, and exactly the kind a system does well, because it is a lookup, not a judgement.",
        ],
      },
      {
        heading: "What to do with quotes leaving the desk this month",
        paras: [
          "**Shorten validity on the lanes that moved.** Asia-Europe quotes that run past the first January surcharge dates should either end before them or carry the increase explicitly.",
          "**Name the surcharges that float.** If the customer wants a longer validity, say in the quote which items move with the carrier: PSS, bunker, emissions. A floating line agreed in advance is a better conversation than a re-quote in January.",
          "**Do not over-read one week.** Drewry closes its own note by warning shippers to expect continued volatility. Three weeks up after five weeks down is a reason to tighten terms, not to reprice the whole book.",
          "**Keep the quote and the buy rate together.** When the January invoices arrive, you want to see, per lane, what you sold at, what you bought at, and which notice explains the difference. That record is also next year's tender evidence.",
        ],
      },
    ],
    sources: [
      {
        label: "Drewry, World Container Index, 17 December 2026",
        url: "https://www.drewry.co.uk/supply-chain-advisors/supply-chain-expertise/world-container-index-assessed-by-drewry",
      },
      {
        label: "Drewry, World Container Index tracker (3 and 10 December 2026 readings)",
        url: "https://www.drewry.co.uk/trackers-and-indices/latest-trackers-and-indices/world-container-index-assessed-by-drewry",
      },
    ],
  },
  {
    slug: "the-mother-tender-is-back",
    title: "The mother tender is back. Is your pricing desk ready for January?",
    subtitle:
      "Most shippers are going to market with their whole volume in the first fortnight of January. The forwarders who answer fastest will be the ones who prepared in December.",
    category: "Freight Tenders",
    date: "2026-12-11",
    readMin: 7,
    image: "/images/insights/mother-tender.webp",
    imageAlt: "Thousands of sealed envelopes stacked in the shape of a container stack on a quay at dawn",
    description:
      "Xeneta says almost 80% of the shippers it talks with plan one large annual tender, mostly launching in early January. What that does to a forwarder's pricing desk, and how to get ahead of it.",
    intro: [
      "For two years the conversation in procurement has been about moving away from the single annual ocean tender toward smaller, more frequent buys and index-linked contracts. The evidence from this season says most shippers have not moved.",
      "In a FreightWaves piece published on 7 December (sponsored content, built on an interview with Xeneta's Bjorn Vang Jensen), Jensen said almost 80% of the shippers Xeneta talks with are still planning what he calls the \"mother tender\": the whole year's volume, to market at once, mostly launching in the first or second week of January. He admitted he had expected more of them to change, and said he got that one wrong.",
      "Index-linked contracts have not disappeared. Jensen said Xeneta knows of customers managing at least 400 to 500 of them. But for most forwarders, January will look like it always has: a stack of large workbooks, all due at roughly the same time.",
    ],
    sections: [
      {
        heading: "Why January is a capacity problem, not a pricing problem",
        paras: [
          "A mother tender is large by design. It bundles every lane a shipper runs into one document, often with hundreds of origin-destination-equipment lines, each with its own volume, validity and surcharge treatment. Several of them arriving in the same fortnight is less a test of how sharp your rates are than of how many workbooks your team can read, split, price and merge before the deadlines.",
          "The bottleneck is usually the same. One or two people own the tender: they read the instructions, normalise the lanes, decide which pricing team gets which rows, chase the returns, and reconcile everything into the customer's template. The pricing itself is spread across trade desks, but the shape of the work runs through a very narrow door.",
        ],
      },
      {
        heading: "What the shippers are planning for",
        paras: [
          "Jensen's description of shipper expectations is worth reading closely. Shippers expect that if 60% to 75% of the contracted volume sticks over the year, the rest can be managed through spot or other tools. That is an admission, in advance, that a quarter or more of what you are pricing may never ship under the contract.",
          "It also lands against a backdrop of falling forecasts. Xeneta's Ocean Outlook 2027, published on 9 November, forecasts global average spot rates down 30% and long-term contract rates down 5% in 2027 against a Q3 2026 baseline, while warning that there is a real chance neither number survives the year. A tender priced into a market everyone expects to soften will be judged hard on rate, and then partly not used.",
        ],
      },
      {
        heading: "What to prepare in December",
        paras: [
          "**Know which customers are going to market.** A short list of expected tenders, with likely launch weeks, lets you plan who reads what. Most of the delay in a tender response is in the first two days, before anyone has priced a line.",
          "**Get your lane reading down to minutes.** The first job in every tender is turning the customer's workbook into a clean lane table: ports as UN/LOCODEs, equipment in your own codes, volumes and validity in their own columns. If that takes a person half a day per tender, January's queue is set before it starts.",
          "**Pre-agree the routing rules.** Decide now which trade desk owns which origin regions and which equipment, so that splitting a 400-line workbook into team files is mechanical, not a meeting.",
          "**Have last year's evidence to hand.** For every customer you quoted last season, you want to see what you offered, what was awarded and at what rate. That is the only honest basis for knowing where to be sharper this year.",
          "**Price the volume risk, not just the rate.** If a quarter of the contract may never move, the lanes where you are buying committed space need a different conversation from the lanes where you are not.",
        ],
      },
    ],
    sources: [
      {
        label: "FreightWaves (sponsored), Cheaper Ocean Freight Is Coming in 2027. Shippers Aren't Counting on It, 7 December 2026",
        url: "https://www.freightwaves.com/news/cheaper-ocean-freight-is-coming-in-2027-shippers-arent-counting-on-it",
      },
      {
        label: "Xeneta, Ocean Outlook 2027, 9 November 2026",
        url: "https://www.xeneta.com/blog/xeneta-ocean-outlook-2027-three-years-three-shocks-and-what-comes-next",
      },
    ],
  },
  {
    slug: "no-global-carbon-price-in-2027",
    title: "No global carbon price before late 2027. Your emissions lines stay regional",
    subtitle:
      "The IMO has pushed its Net-Zero Framework into 2027 again. For a pricing desk, that means the European rules keep doing the work, and the surcharges stay lane-specific.",
    category: "Regulation",
    date: "2026-12-04",
    readMin: 6,
    image: "/images/insights/imo-delay.webp",
    imageAlt: "An empty conference hall with rows of delegate chairs and a cargo ship passing on a misty river",
    description:
      "MEPC 85 agreed not to reconvene the 4 December session that could have adopted the IMO Net-Zero Framework. What the delay means for emissions surcharges in 2027 tenders.",
    intro: [
      "The International Maritime Organization was due to resume an extraordinary session on 4 December to try again to adopt its Net-Zero Framework, the proposed global fuel standard and emissions pricing mechanism for shipping. The session had been adjourned for a year in October 2025, after a vote of 57 to 49 to adjourn.",
      "It did not resume. At MEPC 85, which ran from 30 November to 3 December, member states agreed not to reconvene the session this year. Trade press reporting on the outcome, including Splash247 and Marine Insight, says delegates converged on the main elements of a revised package but did not agree text, and that the decision has moved into 2027, with further intersessional meetings in the spring and a possible resumed session in October 2027. The exact 2027 dates should be checked against the IMO's own MEPC 85 report when it is published.",
      "For anyone pricing ocean freight, the practical consequence is simple. There will be no global carbon price inside 2027 contract years. The emissions costs in your rates will keep coming from regional rules, mainly the European ones.",
    ],
    sections: [
      {
        heading: "Europe keeps doing the work",
        paras: [
          "Two European regimes already sit in ocean freight costs. The EU Emissions Trading System reached full phase-in for shipping in 2026, after 40% in 2024 and 70% in 2025. FuelEU Maritime, which began on 1 January 2025, requires the greenhouse gas intensity of energy used on ships over 5,000 gross tonnage calling at EU and EEA ports to fall 2% below a 2020 baseline, tightening to 6% in 2030.",
          "Carriers recover both. Some publish them as one emissions surcharge, some as separate ETS and FuelEU lines, and the amounts vary by trade and by carrier. Because both rules are tied to voyages touching Europe, the cost is concentrated on lanes into, out of, and within Europe, and is close to zero on lanes that never call there.",
        ],
      },
      {
        heading: "Why the delay makes tenders harder, not easier",
        paras: [
          "A global mechanism would have pushed carriers toward a similar cost basis on every trade. Without it, emissions cost remains a lane attribute: high on Asia to North Europe, lower on intra-Asia, different again depending on the carrier's fleet and fuel choices.",
          "That matters in tenders that ask for all-in rates. If a customer wants one number per lane for twelve months, the forwarder is absorbing a cost whose level depends on the EU carbon price, the carrier's compliance position, and whatever the carrier decides to pass on. Two carriers on the same lane can carry quite different emissions lines.",
        ],
      },
      {
        heading: "What to put in a 2027 tender response",
        paras: [
          "**Ask whether emissions surcharges are inside or outside the rate.** Many tender templates were designed before ETS reached 100%. If the template is silent, ask before you price.",
          "**Keep emissions as its own column internally,** even if the customer wants all-in. You need to see, per lane and carrier, how much of the rate is carbon cost, so you can compare carriers fairly and explain changes later.",
          "**Write the review clause now.** A contract year that runs into 2028 may straddle a global framework if the IMO adopts one in late 2027. A clause that says how emissions charges are reviewed if the regulation changes is cheap to write today.",
          "**Do not promise a number you cannot see.** If the carrier has not published its 2027 emissions charge for a lane, say so in the quote, rather than inventing one.",
        ],
      },
    ],
    sources: [
      {
        label: "Splash247, IMO kicks Net-Zero Framework decision into 2027",
        url: "https://splash247.com/imo-kicks-net-zero-framework-decision-into-2027/",
      },
      {
        label: "Marine Insight, IMO fails to adopt Net-Zero Framework for second time as talks move to 2027",
        url: "https://www.marineinsight.com/imo-net-zero-framework-delayed-2027/",
      },
      {
        label: "CargoLinked, IMO Net-Zero Framework, October 2026: what shippers should know (13 October 2026)",
        url: "https://cargolinked.com/blog/imo-net-zero-framework-october-2026-what-shippers-should-know",
      },
      {
        label: "Nexportal, FuelEU Maritime's first compliance year (10 September 2026)",
        url: "https://nexportal.nl/news/fueleu-maritime-first-compliance-year-2026",
      },
    ],
  },
  {
    slug: "ai-agents-arrive-in-forwarding",
    title: "AI agents have arrived in freight forwarding. Ask them for the baseline",
    subtitle:
      "Two launches in November show where forwarding software is heading. The numbers that come with them deserve the same scrutiny as a carrier's transit-time promise.",
    category: "Agentic AI",
    date: "2026-11-27",
    readMin: 7,
    image: "/images/insights/agents.webp",
    imageAlt: "Long exposure of glowing amber light trails weaving between stacks of documents in a dark room",
    description:
      "C.H. Robinson and Freightos both put AI agents into quoting and booking in November. What they claim, what they do not say, and the questions a forwarder should ask any AI vendor.",
    intro: [
      "November was the month AI agents stopped being a slide in forwarding and became a product line. On 10 November Freightos announced a new version of its Freightos for Forwarders platform, describing it as an AI-native freight orchestration network with agents built into quoting and booking. On 26 November C.H. Robinson described AI agents it now runs across ocean, air and customs brokerage in its global forwarding business.",
      "The two are different businesses. Freightos sells software and marketplace access to forwarders. C.H. Robinson is one of the largest forwarders in the world, building agents for its own operations. Both say the same thing about where the work is going: the steps between a customer's request and a confirmed booking are being handed to software.",
      "It is worth reading the claims carefully, because they are the template every vendor will use next year.",
    ],
    sections: [
      {
        heading: "What was claimed",
        paras: [
          "According to C.H. Robinson, as reported by itbrief on 26 November, its AI has produced more than 80,000 ocean and air price quotes for more than 3,600 customers, and quotes that used to take a day for air and two to three days for ocean now take two to three minutes. The company says it has built hundreds of AI agents since 2023, that one agent works out which of two Shanghai ports a shipper means, and that another checks terminal websites and emails daily for fee changes across 43 terminals. It says time spent on customs work has so far fallen by 23%.",
          "It was also candid about the gap. Its CTO, Mike Neill, said ocean and air booking automation reached about 5% in roughly ten years before agentic AI, and that there is more work to do automating all the steps for booking.",
          "Freightos' release focuses on connectivity and control: agents in quoting and booking, connections to more than 75 air and ocean carriers through its network, open APIs into a forwarder's TMS and ERP, and the ability for forwarders to keep their own rates, customer agreements and commercial rules in the system. On its Q3 earnings call the company said the launch's impact is not yet reflected in its financial results.",
        ],
      },
      {
        heading: "What the numbers do not tell you",
        paras: [
          "These are company claims, made in launch announcements, and none comes with a stated method. \"80,000 quotes\" says nothing about how many were accepted, how many needed a person to correct them, or how their margins compared with quotes priced by hand. \"Two to three minutes\" does not say which lanes, which customers, or what share of requests qualify. \"23% so far\" in customs has no baseline period attached.",
          "None of that makes the claims wrong. It makes them unmeasured from the outside. A forwarder deciding whether to put agents into its own pricing should hold a vendor to the standard it would hold a carrier to: show the record, not the brochure.",
        ],
      },
      {
        heading: "Five questions for any AI vendor in freight",
        paras: [
          "**What was the baseline?** Time per quote, error rate and win rate before the system, measured the same way as after.",
          "**What share of requests does it handle end to end?** And what happens to the rest. The honest number is often small, and that is fine if it is known.",
          "**Who approves what leaves the building?** A quote is a commercial commitment. The system should prepare it; a named person should send it, and the record should show who did.",
          "**What does it do when it is not sure?** A suggested rate without enough history behind it should say so, not guess. Ask to see a case where the system declined to answer.",
          "**Where does your data go?** Your rate sheets and customer workbooks are your margin. Ask whether they leave your environment, train a shared model, or are visible to other customers of the platform.",
        ],
      },
    ],
    sources: [
      {
        label: "itbrief, C.H. Robinson rolls out AI agents for global forwarding (26 November 2026)",
        url: "https://itbrief.asia/story/c-h-robinson-rolls-out-ai-agents-for-global-forwarding",
      },
      {
        label: "PR Newswire, Freightos launches next-generation forwarder platform (10 November 2026)",
        url: "https://www.prnewswire.com/news-releases/freightos-launches-next-generation-forwarder-platform-advancing-from-digital-workflows-to-an-ai-native-freight-orchestration-network-302934752.html",
      },
      {
        label: "Benzinga, Freightos Q3 2026 earnings call transcript",
        url: "https://www.benzinga.com/content/63526579/freightos-q3-2026-earnings-call-transcript",
      },
    ],
  },
  {
    slug: "pricing-a-lane-when-carriers-disagree-on-the-red-sea",
    title: "Suez or the Cape? Pricing a lane when carriers disagree on the route",
    subtitle:
      "In the same week ONE went back through Suez, CMA CGM moved services back to the Cape. A tender asks for one transit time. The market is offering two.",
    category: "Market Watch",
    date: "2026-11-20",
    readMin: 6,
    image: "/images/insights/two-routes.webp",
    imageAlt: "Aerial view of two container ship wakes diverging across a dark ocean at dusk",
    description:
      "The return to Suez is uneven: some carriers are back, some are reversing. How to quote transit time, validity and surcharges on Asia-Europe lanes while the route is still a carrier-by-carrier decision.",
    intro: [
      "The return of container shipping to the Suez Canal is real, and it is uneven. Evergreen made its first Suez transit in nearly three years on 8 November, according to a Kerry Logistics update. On 15 November ONE's 8,100 TEU ONE Continuity transited on the FE1 service, Singapore to the Netherlands, as reported by MaritimeNews.",
      "In the same reporting week, MaritimeNews also reported that CMA CGM would send its FAL 1, FAL 3 and MEX services back around the Cape of Good Hope, citing a complex and uncertain international context. Hapag-Lloyd, per Kerry Logistics, has said its NE1, NE2 and NE3 services return with first transits in December and January, and MaritimeNews reported Maersk and Hapag-Lloyd targeting a complete Gemini return by mid-January 2027, which it describes as a stated target, not a confirmation.",
      "Industry reporting says the Suez Canal had 1,490 transits in October, its strongest month since the crisis began in late 2023. The canal is getting busier. It is not yet one route for everyone.",
    ],
    sections: [
      {
        heading: "A tender asks for one number per lane",
        paras: [
          "Most customer tender templates ask for a transit time and a transhipment port per lane, alongside the rate. They were designed for a world where the route between Shanghai and Rotterdam was a fact, not a carrier choice. Today, two carriers quoted on the same lane may be ten days or more apart, depending on which way they go.",
          "That is a pricing difference, not just a schedule difference. Longer routing ties up equipment and inventory, carries different fuel costs, and has historically come with its own surcharges. A forwarder who quotes a Suez transit time with a Cape carrier's rate, or the reverse, is setting up an argument with the customer three months into the contract.",
        ],
      },
      {
        heading: "The route can change after you quote",
        paras: [
          "The Kerry Logistics update notes that carriers abandoned planned returns and reinstated Cape diversions in late February and March 2026. That reversal is the reason this return is being handled service by service. A carrier's routing on the day you quote is not a promise for the contract year.",
          "For a twelve-month all-in rate, that is a risk you are carrying on the customer's behalf. It belongs in the terms, not in a buffer nobody can see.",
        ],
      },
      {
        heading: "How to quote while the route is unsettled",
        paras: [
          "**Quote the carrier's current routing, and say it.** Put the routing (via Suez or via the Cape) next to the transit time in the response. If the template has no field for it, use the remarks column.",
          "**Tie transit time to routing.** \"35 days via Suez\" is a commitment you can defend. \"35 days\" on its own is not, if the carrier diverts.",
          "**Agree what happens if the route changes.** Name the surcharges that would apply on a diversion, or agree a review trigger. The customer will prefer a clause today to a surprise later.",
          "**Keep carrier choices visible per lane.** When you compare carrier offers, compare like with like: same routing, same surcharge basis. A cheap rate on a long route is not the same product as a slightly dearer one on a short route.",
        ],
      },
    ],
    sources: [
      {
        label: "MaritimeNews, Suez Canal services diverge as carriers reassess Red Sea routing (21 November 2026)",
        url: "https://www.maritimenews.com/suez-canal/suez-canal-services-diverge",
      },
      {
        label: "Kerry Logistics Oceania, Red Sea and Suez Canal disruptions",
        url: "https://info.oceania.kln.com/knowledgehub/red-sea-suez-canal-disruptions",
      },
    ],
  },
  {
    slug: "what-a-30-percent-forecast-means-for-your-lanes",
    title: "A 30% fall in the average is not a 30% fall on your lanes",
    subtitle:
      "Xeneta forecasts spot rates down 30% in 2027 and contract rates down 5%. Both numbers are useful. Neither belongs in a tender response unchanged.",
    category: "Market Watch",
    date: "2026-11-13",
    readMin: 6,
    image: "/images/insights/forecast.webp",
    imageAlt: "A copper weather vane shaped like a container ship against a stormy sky",
    description:
      "Xeneta's Ocean Outlook 2027 forecasts a large fall in spot rates and a small one in contract rates. How a pricing desk should, and should not, use a market forecast.",
    intro: [
      "On 9 November Xeneta published its Ocean Outlook 2027. Its central forecast is that global average spot rates fall 30% in full-year 2027 and long-term contract rates fall 5%, both against a Q3 2026 baseline. The reasoning is supply: Xeneta expects the container fleet to grow 6.8% in 2027, with 2.9 million TEU of new capacity against 0.5 million TEU scrapped, while demand grows 2.5% to 4%.",
      "The same piece is unusually frank about its limits. Xeneta says it has named \"the unknown\" as a key risk in every Ocean Outlook since 2024, and that a forecast built on supply and demand is the right starting point but can be overpowered by a single event. Its chief analyst, Peter Sand, also wrote the sentence every pricing manager should pin above the desk: a 30% fall in the global spot average is not a 30% fall on your lanes.",
    ],
    sections: [
      {
        heading: "Averages hide the lanes that carry your margin",
        paras: [
          "A global average blends every trade into one number. Your business is not an average. It is a specific set of corridors, carriers and equipment types, each with its own supply picture. A forecast that is right about the world can be wrong about your three biggest lanes.",
          "The same outlook shows how far lanes can diverge. Xeneta reports Far East to US West Coast spot rates up 343% between 28 February and October. No global forecast tells you how that particular lane unwinds.",
        ],
      },
      {
        heading: "Contract rates have less room to fall",
        paras: [
          "The gap between the spot and contract forecasts matters more than either number. Contract rates already sit below spot in most of the market, so they have less to give back. A customer who reads \"30%\" in the trade press and expects it in the tender is reading the wrong line.",
          "Fuel is a separate story. Xeneta reports that the average fuel surcharge on long-term contracts across four major Far East trades rose 42% to $820 per FEU, after Singapore high-sulphur bunker prices rose 107% from 27 February. Its advice is that if fuel eases, shippers should check that surcharges fall with it. For a forwarder, that means the bunker line deserves its own column and its own review clause.",
        ],
      },
      {
        heading: "How to use a forecast in a tender",
        paras: [
          "**Use it for direction, use your own history for level.** The forecast tells you which way the market is expected to lean. Your own awarded and lost rates on each lane tell you where to stand.",
          "**Split rate and surcharge.** Base freight and fuel can move in different directions. Price and explain them separately, even if the customer wants all-in.",
          "**Price the lanes, not the headline.** Look up each lane's own recent history before deciding how sharp to be. The headline belongs in the cover note, not in the rate.",
          "**Write down your assumption.** If you price on the expectation of a soft 2027, record it with the quote. If the year turns out differently, you will want to know which decisions were made on which view.",
        ],
      },
    ],
    sources: [
      {
        label: "Xeneta, Ocean Outlook 2027: three years, three shocks and what comes next (9 November 2026)",
        url: "https://www.xeneta.com/blog/xeneta-ocean-outlook-2027-three-years-three-shocks-and-what-comes-next",
      },
    ],
  },
  {
    slug: "the-emissions-line-in-your-rate-sheet",
    title: "The emissions line in your rate sheet is now a full-price cost",
    subtitle:
      "2026 is the first year EU ETS applies to shipping at 100%, on top of FuelEU Maritime. Tenders written for a 40% world are pricing the wrong thing.",
    category: "Regulation",
    date: "2026-11-06",
    readMin: 6,
    image: "/images/insights/fueleu.webp",
    imageAlt: "Low angle of a container ship's exhaust funnel against a blue-hour sky",
    description:
      "EU ETS reached full phase-in for shipping in 2026 and FuelEU Maritime is in its second year. Why the emissions charge now deserves its own column in every Europe-touching tender.",
    intro: [
      "The European Union brought shipping into its Emissions Trading System in stages: carriers surrendered allowances for 40% of their in-scope emissions for 2024, 70% for 2025, and 100% from 2026. FuelEU Maritime, which started on 1 January 2025, adds a second requirement: the greenhouse gas intensity of the energy used by ships over 5,000 gross tonnage calling at EU and EEA ports must be 2% below a 2020 baseline of 91.16 gCO2e/MJ, tightening to 6% from 2030.",
      "FuelEU's first annual reports were due by 31 January 2026, according to Nexportal, and the penalty for a shortfall is roughly €2,400 per tonne of very-low-sulphur-fuel-oil-equivalent energy. Carriers recover these costs from cargo, either as one emissions surcharge or as separate ETS and FuelEU lines, and the amounts differ by carrier and by trade.",
      "For a forwarder, 2026 is the first year these charges are at their full regulated level, and the year in which many 2027 tenders are being written.",
    ],
    sections: [
      {
        heading: "Why it is easy to get wrong",
        paras: [
          "Emissions surcharges are small next to base freight, change on carrier schedules rather than market schedules, and are often presented differently by each carrier. That combination makes them easy to lose in an all-in rate.",
          "They are also lane-specific. Because both rules are tied to voyages calling in Europe, they are significant on Asia to North Europe and the Mediterranean, smaller on transatlantic legs, and close to zero on trades that never touch an EU port. A single company-wide assumption is wrong almost everywhere.",
        ],
      },
      {
        heading: "Tender templates are behind the regulation",
        paras: [
          "Many customer templates still have columns for base rate, BAF and terminal handling, and nothing for emissions. Faced with no column, forwarders either fold the charge into ocean freight, put it in remarks, or leave it out. Each choice has a different commercial result, and the customer's evaluation will treat them as if they were the same.",
        ],
      },
      {
        heading: "What to do in your next Europe-touching tender",
        paras: [
          "**Ask the question in the clarification round.** Are ETS and FuelEU charges inside the rate or payable at cost? It is one line in an email and it changes every number in the bid.",
          "**Track the charge per carrier and lane.** Keep the current emissions charge for each carrier on each trade in your rate sheet, with its effective date.",
          "**Show it separately even when you bundle it.** If the customer wants all-in, include it, but keep the breakdown in your own working so you can explain the rate when the carrier changes its charge.",
          "**Agree how it is reviewed.** A twelve-month rate with a fixed emissions element is a bet on the EU carbon price. A review clause tied to published carrier charges is cheaper for both sides.",
        ],
      },
    ],
    sources: [
      {
        label: "Nexportal, FuelEU Maritime's first compliance year has closed (10 September 2026)",
        url: "https://nexportal.nl/news/fueleu-maritime-first-compliance-year-2026",
      },
      {
        label: "CargoLinked, IMO Net-Zero Framework, October 2026: what shippers should know (13 October 2026)",
        url: "https://cargolinked.com/blog/imo-net-zero-framework-october-2026-what-shippers-should-know",
      },
    ],
  },
  {
    slug: "a-rate-suggestion-that-knows-when-to-stay-quiet",
    title: "A rate suggestion that knows when to stay quiet",
    subtitle:
      "The most valuable thing an AI pricing assistant can say is \"I don't have enough to go on.\" Most are built never to say it.",
    category: "Applied AI",
    date: "2026-10-23",
    readMin: 7,
    image: "/images/insights/abstain.webp",
    imageAlt: "A brass balance scale holding a model shipping container on one side and nothing on the other",
    description:
      "Language models will always produce a number. In freight pricing, a confident number without evidence behind it is worse than none. How to design rate suggestions that show their evidence and decline when it is thin.",
    intro: [
      "Ask a language model for an ocean freight rate from Nhava Sheva to Hamburg for a 40ft high cube, and it will give you one. It will sound reasonable. It may even be in the right range. It will not be based on anything you can check.",
      "That is the central problem with putting AI into pricing. Generative models are built to produce an answer. A pricing desk needs a system that produces an answer only when there is evidence for it, shows that evidence, and says plainly when there is none.",
      "This is not a model problem. It is a design choice, and it decides whether a pricing tool is useful or dangerous.",
    ],
    sections: [
      {
        heading: "Where a rate suggestion should come from",
        paras: [
          "A useful rate suggestion is a retrieval, not a generation. It should come from the forwarder's own records: the rates it has quoted on the same port pair and equipment, the rates it bought at, and, where the information exists, which quotes won and which lost. A model can help find and normalise those records, match \"JNPT\" to \"Nhava Sheva\" and \"40HQ\" to \"40'HC\", and summarise what it found. It should not fill the gap when nothing is found.",
          "Every suggestion should carry its evidence: how many past quotes it is based on, how recent they are, and the range they cover. \"$2,150, from 6 quotes on this lane in the last 90 days, range $1,980 to $2,400\" is a suggestion a pricing manager can weigh. \"$2,150\" on its own is a guess with good formatting.",
        ],
      },
      {
        heading: "Three situations where the right answer is no answer",
        paras: [
          "**No history on the lane.** If the forwarder has never quoted the port pair, the system should say so and leave the cell for a person. Borrowing a rate from a nearby port without saying so is how errors reach customers.",
          "**History that is too old.** In a year with a Red Sea diversion, a Suez return and fuel surcharges up by double digits, rates from two quarters ago describe a different market. Old evidence should be marked old, and below some age it should not be used at all.",
          "**Evidence that disagrees with itself.** If the last five quotes on a lane range from $1,200 to $3,800, the median is not a suggestion. It is a signal that something about the lane, the carrier or the terms changed, and a person needs to look.",
        ],
      },
      {
        heading: "How to tell whether a tool is built this way",
        paras: [
          "**Ask it about a lane you have never quoted.** A well-designed system says it has no history. A poorly designed one gives you a number.",
          "**Ask where a number came from.** Every suggestion should be traceable to specific past records you can open.",
          "**Look for the empty cells.** After a pre-fill, a good system leaves visible gaps where it had no evidence, and tells you how many. A sheet that comes back fully filled should make you more suspicious, not less.",
          "**Check who signs it off.** The system suggests; a named person decides. The record of who accepted which suggestion is what lets you learn from the result later.",
        ],
      },
    ],
    sources: [],
  },
  {
    slug: "back-through-suez-transit-time-in-tenders",
    title: "Back through Suez: a shorter route does not mean a lower rate yet",
    subtitle:
      "Ships are returning to the canal faster than tender templates and validity terms are catching up. The first thing to change is the transit-time column.",
    category: "Market Watch",
    date: "2026-10-30",
    readMin: 6,
    image: "/images/insights/suez-return.webp",
    imageAlt: "Aerial view of a container ship passing through a desert canal at dawn",
    description:
      "Alphaliner says 63% of Far East-Europe capacity has moved back to Suez. Rates on Asia-Europe went up, not down, the same week. What the return means for transit time and validity in quotes.",
    intro: [
      "The container lines are going back through the Suez Canal. Alphaliner reported on 21 October that 63% of Far East to Europe capacity had moved back to the Suez route, according to a Kerry Logistics market update. Linerlytica estimated, in figures quoted by Freightos in its 20 October update, that about 140 container ships, just over 2 million TEU, had switched from the Cape of Good Hope to Suez since May.",
      "Freightos expects transits to fully recover during the first quarter. Premier Alliance vessels are booked through the Red Sea from November; ONE's FE1 sailing, the 8,100 TEU ONE Continuity, was scheduled to reach Suez on 9 November.",
      "And yet in the same Freightos update, Asia to North Europe spot rates rose 6% to $3,442 per FEU and Asia to the Mediterranean rose 3% to $3,927. A shorter route has not yet meant a cheaper one.",
    ],
    sections: [
      {
        heading: "Why rates do not fall the day ships turn",
        paras: [
          "A Suez return releases capacity, because the same ships make more round trips in a year. But the release happens over months, as rotations are rebuilt, and carriers manage it with blank sailings and service changes. In the short run, rates follow carrier capacity decisions and the general rate increases they announce, not the geography.",
          "For a forwarder, that means the benefit of the shorter route shows up first in transit time and only later, if at all, in price.",
        ],
      },
      {
        heading: "The transit-time column is now wrong in many tenders",
        paras: [
          "Most Asia-Europe tender responses of the past two years have carried Cape routings: longer transit times, different transhipment ports, and surcharges written to cover the diversion. Customers will now see carriers advertising Suez transits and will ask why their contracted transit times have not improved.",
          "At the same time, not every carrier is back, and the return can reverse. The Kerry Logistics update records that planned returns were abandoned earlier in 2026, in late February and March. A transit time quoted today is only as good as the carrier's routing for the rest of the contract.",
        ],
      },
      {
        heading: "What to update now",
        paras: [
          "**Re-quote transit time per carrier and service.** Do not change it across the board. Check which services have actually moved.",
          "**Record the routing with the quote.** Via Suez or via the Cape, next to the transit time, so the commitment is clear.",
          "**Review the diversion surcharges in open contracts.** If a surcharge was written to cover Cape routing, decide what happens to it when the routing changes, before the customer asks.",
          "**Keep validity short on Asia-Europe.** Until the return settles, a long validity on a lane whose route is changing is risk you do not need.",
        ],
      },
    ],
    sources: [
      {
        label: "MIDTRANS, Red Sea return: carriers head back to Suez, full return seen in Q1 (26 October 2026, citing Freightos and Linerlytica)",
        url: "https://www.mid-trans.com/blog/red-sea-suez-return-freightos-october-2026/",
      },
      {
        label: "Kerry Logistics Oceania, Red Sea and Suez Canal disruptions (market update citing Alphaliner)",
        url: "https://info.oceania.kln.com/knowledgehub/red-sea-suez-canal-disruptions",
      },
    ],
  },
  {
    slug: "your-tender-has-a-trade-policy-calendar",
    title: "Your next tender has a trade-policy calendar hidden inside it",
    subtitle:
      "A twelve-month rate quoted this month crosses at least three US trade deadlines. None of them is in the customer's template.",
    category: "Trade Policy",
    date: "2026-10-16",
    readMin: 6,
    image: "/images/insights/tariff-calendar.webp",
    imageAlt: "A brass hourglass on a stack of shipping manifests on a ship's chart table",
    description:
      "The US-China truce, the suspended port fees on China-linked ships and a new CBP proposal on low-value entries all fall inside 2027 contract periods. How to price a lane when policy dates matter as much as rates.",
    intro: [
      "A forwarder answering a transpacific tender in October is quoting rates that will apply well into 2027. Between now and then, several US trade decisions fall due, and each could change the cost or the volume behind the lanes being priced.",
      "None of them appears in the customer's workbook. They sit in Federal Register notices, ministerial statements and trade-press summaries, and the dates are not always settled. That uncertainty is exactly why they belong in the pricing conversation.",
    ],
    sections: [
      {
        heading: "Three dates to know",
        paras: [
          "**The US-China tariff truce.** US Treasury Secretary Scott Bessent said on 23 September that the truce, scheduled to end on 10 November, would be extended to 10 January 2027, as reported by NBC and Supply Chain Dive and summarised by CargoLinked. As of 5 October, CargoLinked found no USTR notice making the extension formal.",
          "**Port fees on China-built and China-linked ships.** The Section 301 fees were suspended for one year from 10 November 2025. Press summaries of the USTR notice put the expiry at 11:59 p.m. Eastern on 9 November 2026, and CargoLinked reported no extension as of early October.",
          "**Low-value shipments.** CBP published a proposed rule on 8 October that would require electronic filing and a bond for informal entries valued at $2,500 or less, according to its Federal Register entry. Comments are due on 7 December. It is a proposal, not a rule, but it signals where the treatment of small consignments is heading.",
        ],
      },
      {
        heading: "Why it matters to a rate",
        paras: [
          "Tariff decisions move volumes. A shipper facing a tariff change brings cargo forward or holds it back, and transpacific capacity follows. Port fees, if they return, are carrier costs that will be passed on in some form. A rule change on low-value entries changes the economics of the consolidated e-commerce cargo that fills a lot of airfreight and LCL.",
          "None of these is a freight rate. All of them can change what a freight rate needs to cover, and they fall inside the validity period of rates being quoted now.",
        ],
      },
      {
        heading: "How to price around a calendar",
        paras: [
          "**Keep a dated policy list next to your rate sheet.** One line per decision, with its source and its current status: proposed, announced, formal, expired.",
          "**Name the pass-through costs.** If port fees or similar charges return, say in the quote whether they are included or passed through at cost.",
          "**Avoid long validity across a known date.** A transpacific rate valid past 9 November or 10 January is a rate on an unknown cost base.",
          "**Check the status before you send, not when you start.** These dates move. A statement can become a notice, or not, between the day a tender arrives and the day it is due.",
        ],
      },
    ],
    sources: [
      {
        label: "CargoLinked, Trade policy and customs update, October 2026 (6 October 2026)",
        url: "https://cargolinked.com/blog/trade-policy-and-customs-update-october-2026",
      },
      {
        label: "Federal Register, Low-value shipments (proposed rule, 8 October 2026)",
        url: "https://www.federalregister.gov/documents/2026/10/08/2026-20650/low-value-shipments",
      },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
