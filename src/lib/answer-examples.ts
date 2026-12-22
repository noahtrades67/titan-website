/**
 * Illustrative answers for the hero inspector. Every company is a placeholder
 * and none of this text is real engine output.
 *
 * In answer text, `**name**` marks a company and `[1]` cites `sources[0]`.
 */

export const OUTCOMES = [
  "Recommended",
  "Cited",
  "Uncertain",
  "Absent",
] as const;

export const ENGINES = [
  { id: "chatgpt", label: "ChatGPT" },
  { id: "claude", label: "Claude" },
  { id: "perplexity", label: "Perplexity" },
  { id: "overviews", label: "AI Overviews" },
] as const;

export type EngineId = (typeof ENGINES)[number]["id"];
export type CompanyId = "A" | "B" | "C" | "D";
export type SignalState = "clear" | "partial" | "missing";
export type Signal = { state: SignalState; detail: string };

export type Company = {
  facts: Signal;
  citations: Signal;
  crawl: Signal;
  entity: Signal;
  fix: string;
};

export const SIGNALS = [
  { key: "facts", label: "Facts on its site" },
  { key: "citations", label: "Independent citations" },
  { key: "crawl", label: "Crawlability" },
  { key: "entity", label: "Structured entity data" },
] as const;

type Mention = { company: CompanyId; text: string; why: string };
type Omission = { company: CompanyId; why: string };

/** One entry per outcome, in the order of `OUTCOMES`. */
export type Answer = [Mention, Mention, Mention, Omission];

export type Scenario = {
  id: string;
  label: string;
  prompt: string;
  sources: [string, string, string];
  companies: Record<CompanyId, Company>;
  answers: Record<EngineId, Answer>;
};

const clear = (detail: string): Signal => ({ state: "clear", detail });
const partial = (detail: string): Signal => ({ state: "partial", detail });
const missing = (detail: string): Signal => ({ state: "missing", detail });

const maintenance: Scenario = {
  id: "maintenance",
  label: "Industrial maintenance",
  prompt: "Who should we use for industrial chiller maintenance in the Midwest?",
  sources: [
    "Company A, service terms",
    "Trade publication",
    "Contractor directory",
  ],
  companies: {
    A: {
      facts: clear("Service terms and response times are published as text."),
      citations: clear("A trade publication describes its work in detail."),
      crawl: clear("Key pages load without JavaScript and allow AI crawlers."),
      entity: partial("Markup names the company, but not where it works."),
      fix: "Add service areas to its structured data and complete its directory entry, so it holds up whichever source an engine starts from.",
    },
    B: {
      facts: partial("The site lists services, but not terms or response times."),
      citations: clear("Its directory entry is complete and current."),
      crawl: clear("Service pages are open and easy to read."),
      entity: partial("Markup covers the company, but none of its services."),
      fix: "Publish terms and response times in plain text, so an engine has a reason to choose it and not only a listing to point to.",
    },
    C: {
      facts: missing("Scope and coverage sit behind a quote form."),
      citations: partial("The directory shows an old address."),
      crawl: partial("Some AI crawlers are blocked from its service pages."),
      entity: missing("Two versions of its name are in use across the web."),
      fix: "Put scope and coverage on an open page, settle on one company name, and correct the listings that disagree.",
    },
    D: {
      facts: partial("Service details exist, but only in a PDF brochure."),
      citations: partial("Listed in one directory, with no service category."),
      crawl: missing("Its robots.txt blocks AI crawlers from the whole site."),
      entity: missing("No structured data on any page."),
      fix: "Lift the crawler block, move the brochure facts onto pages, and add the missing service category to its listing.",
    },
  },
  answers: {
    chatgpt: [
      {
        company: "A",
        text: "For a plant your size, start with **Company A**. It publishes its service terms in full, and a trade publication references its work.[1][2]",
        why: "The terms were easy to find and an outside source backed them up, so the answer could give a reason to choose it.",
      },
      {
        company: "B",
        text: "**Company B** also covers your region.[3]",
        why: "A directory confirmed the region. Nothing on its own site gave the answer a reason to say more.",
      },
      {
        company: "C",
        text: "**Company C** may offer this, but I could not confirm the details.",
        why: "Buyers have to request a quote before the site says what it services, so the question stayed open.",
      },
      {
        company: "D",
        why: "Its site is closed to AI crawlers, and no source used here says what it does. The buyer never learns it was an option.",
      },
    ],
    claude: [
      {
        company: "A",
        text: "**Company A** looks like the strongest fit. Its terms and response times are public, and independent coverage matches them.[1][2]",
        why: "What it says about itself and what others say about it agree, so the answer could state it without a caveat.",
      },
      {
        company: "B",
        text: "**Company B** is another regional option worth contacting.[3]",
        why: "It was found through a directory. Without published terms, the answer could only point to it.",
      },
      {
        company: "C",
        text: "I would verify **Company C** first, because sources use two different names for it.[3]",
        why: "Its name differs from place to place, so the answer could not be sure it was reading about one company.",
      },
      {
        company: "D",
        why: "There was no page to read and only a bare listing to go on. That was not enough to mention it.",
      },
    ],
    perplexity: [
      {
        company: "B",
        text: "**Company B** is listed for industrial chiller service across the Midwest, with a current address and service category.[3]",
        why: "This answer leaned on the directory, where Company B has the most complete entry.",
      },
      {
        company: "A",
        text: "**Company A** publishes its maintenance terms online.[1]",
        why: "Its terms page was used as a source, but nothing tied the company to this region.",
      },
      {
        company: "C",
        text: "**Company C** has a listing, though its address may be out of date.[3]",
        why: "The directory address does not match the one on its site, so the answer added a warning.",
      },
      {
        company: "D",
        why: "Its directory listing has no service category, so it did not match the question.",
      },
    ],
    overviews: [
      {
        company: "A",
        text: "**Company A** offers scheduled and emergency chiller maintenance, with response times set out in its terms.[1]",
        why: "One page answered the question in plain text, so it could be summarized directly.",
      },
      {
        company: "B",
        text: "**Company B** serves several Midwest states.[3]",
        why: "The directory confirmed where it works. Its own pages added nothing the answer could use.",
      },
      {
        company: "D",
        text: "**Company D** is listed as a contractor, but its services are unclear.[3]",
        why: "A bare listing surfaced, and the site that would explain it is closed to crawlers.",
      },
      {
        company: "C",
        why: "Its open pages say too little to match the question, and its name differs between sources.",
      },
    ],
  },
};

const compliance: Scenario = {
  id: "compliance",
  label: "SaaS compliance",
  prompt: "Which SOC 2 compliance platform suits a 200-person fintech?",
  sources: [
    "Company A, pricing and integrations",
    "Software review site",
    "Audit firm's buyer guide",
  ],
  companies: {
    A: {
      facts: clear("Pricing, frameworks and integrations are all public."),
      citations: clear("A buyer guide and a review site describe it alike."),
      crawl: clear("Pricing and docs are in the HTML, not added by script."),
      entity: partial("Company and product share a name and are not told apart."),
      fix: "Separate the company from the product in its markup, and add a page for fintech buyers so the fit is stated, not inferred.",
    },
    B: {
      facts: partial("Features are clear, but pricing says “contact sales”."),
      citations: clear("The review site compares it directly with Company A."),
      crawl: partial("Comparison pages stay blank until JavaScript runs."),
      entity: clear("Name, category and product agree everywhere."),
      fix: "Explain how pricing works and who each plan suits, and render the comparison pages on the server.",
    },
    C: {
      facts: missing("The site never names the frameworks it supports."),
      citations: partial("Its review profile describes an older product."),
      crawl: clear("Every page is reachable. The pages just say too little."),
      entity: partial("It was renamed, and most references use the old name."),
      fix: "State frameworks, company size and integrations in plain words, and update the references that still use the old name.",
    },
    D: {
      facts: partial("Its documentation answers this well. Its site does not."),
      citations: missing("No guide or comparison describes what it does."),
      crawl: missing("The documentation sits behind a login."),
      entity: missing("No markup says that it is a compliance product."),
      fix: "Move the relevant documentation into the open, mark up the product, and get it assessed by the guides buyers already read.",
    },
  },
  answers: {
    chatgpt: [
      {
        company: "A",
        text: "**Company A** is a good match at that size. It lists SOC 2 support and public pricing, and an audit firm’s guide includes it.[1][3]",
        why: "Framework, price and company size were all on public pages, and an independent guide agreed.",
      },
      {
        company: "B",
        text: "**Company B** is often compared with it.[2]",
        why: "The review site mentions the two together, but the answer found no price to weigh.",
      },
      {
        company: "C",
        text: "**Company C** describes itself as a compliance tool. I could not tell if it covers SOC 2.",
        why: "The site talks about simplifying compliance without naming a framework, so the fit was a guess.",
      },
      {
        company: "D",
        why: "The page that answers this question sits behind a login. To the engine, it does not exist.",
      },
    ],
    claude: [
      {
        company: "B",
        text: "I would look at **Company B** first. A detailed review covers its SOC 2 workflow and the teams it suits.[2]",
        why: "The review described the product and its buyers in specific terms, and its name and category were unambiguous.",
      },
      {
        company: "A",
        text: "**Company A** publishes its pricing, which helps you compare.[1]",
        why: "Its pricing page was useful, but the shared name made it hard to tell company from product.",
      },
      {
        company: "C",
        text: "**Company C** may be relevant, but the review I found describes an older product.[2]",
        why: "The most detailed source was out of date, and nothing on its own site corrected it.",
      },
      {
        company: "D",
        why: "With no open documentation and no outside coverage, there was nothing to base a mention on.",
      },
    ],
    perplexity: [
      {
        company: "A",
        text: "**Company A** supports SOC 2, lists its integrations, and appears in both a buyer guide and a review site.[1][2][3]",
        why: "Three separate sources gave the same facts, so each claim in the answer could carry a citation.",
      },
      {
        company: "B",
        text: "**Company B** is reviewed as an alternative.[2]",
        why: "One source covered it. Its own comparison pages were blank without JavaScript.",
      },
      {
        company: "D",
        text: "**Company D** has a product page, but its documentation needs a login.",
        why: "The engine found the product, then met a login where the proof should have been.",
      },
      {
        company: "C",
        why: "Sources still use its old name, so nothing connected them to the company as it is today.",
      },
    ],
    overviews: [
      {
        company: "A",
        text: "**Company A** offers SOC 2 automation with published pricing tiers and a list of supported integrations.[1]",
        why: "Its pricing page answers the question in a few plain sentences that are easy to quote.",
      },
      {
        company: "C",
        text: "**Company C** is listed as compliance software.[2]",
        why: "A category listing was enough for a mention, but not for a reason to pick it.",
      },
      {
        company: "B",
        text: "**Company B** may suit larger teams. Its pricing is not published.",
        why: "Without a price or a plan description, the answer guessed at who it is for.",
      },
      {
        company: "D",
        why: "No open page and no independent source ties it to SOC 2.",
      },
    ],
  },
};

const logistics: Scenario = {
  id: "logistics",
  label: "Commercial logistics",
  prompt:
    "Which freight broker can handle refrigerated loads from Texas to Ontario?",
  sources: [
    "Company A, lanes and equipment",
    "Freight trade magazine",
    "Public broker registry",
  ],
  companies: {
    A: {
      facts: clear("One page names its lanes, equipment and customs handling."),
      citations: clear("A trade magazine and a registry both confirm it."),
      crawl: clear("The lanes page is plain HTML and in the sitemap."),
      entity: partial("Legal name matches the registry, but lanes are not marked up."),
      fix: "Build the same clear page for the other lanes buyers ask about, mark them up, and watch whether the answer holds.",
    },
    B: {
      facts: partial("Refrigerated freight is covered. Cross-border is not."),
      citations: clear("A trade magazine profiles its refrigerated work."),
      crawl: clear("Pages are open and load quickly."),
      entity: partial("Nothing links the company to the regions it serves."),
      fix: "State its cross-border lanes and customs process outright, and connect each service to a region in the markup.",
    },
    C: {
      facts: partial("It claims “nationwide and beyond” and names no lanes."),
      citations: partial("The registry entry belongs to its parent company."),
      crawl: clear("Pages are reachable and readable."),
      entity: missing("Parent and subsidiary share a name, so facts get mixed."),
      fix: "Give the subsidiary its own clear identity on the site, in markup and in the registry, then name the lanes it runs.",
    },
    D: {
      facts: partial("Its lanes appear only on an interactive map."),
      citations: partial("It is registered, with no coverage beyond that."),
      crawl: missing("The map needs JavaScript and has no text version."),
      entity: partial("Markup gives a name and logo, and nothing else."),
      fix: "Publish the lanes on the map as text, one page per major route, and add services and regions to the markup.",
    },
  },
  answers: {
    chatgpt: [
      {
        company: "A",
        text: "**Company A** runs this lane. It lists Texas to Ontario, refrigerated equipment and customs handling, and its registration checks out.[1][3]",
        why: "The exact lane was named on one page, and a public registry confirmed the company behind it.",
      },
      {
        company: "B",
        text: "**Company B** is known for refrigerated freight.[2]",
        why: "A magazine profile established the specialty. Nothing said whether it crosses the border.",
      },
      {
        company: "C",
        text: "**Company C** says it ships “nationwide and beyond”, so ask if that includes Ontario.",
        why: "A slogan stood in for a list of lanes, and the answer passed the question back to the buyer.",
      },
      {
        company: "D",
        why: "It serves this lane, but says so only on a map the engine could not read.",
      },
    ],
    claude: [
      {
        company: "A",
        text: "**Company A** is the clearest match. It names this route and explains how it handles customs for refrigerated loads.[1]",
        why: "It answered both halves of the question, the route and the temperature control, in one place.",
      },
      {
        company: "B",
        text: "**Company B** has a strong refrigerated record.[2]",
        why: "The specialty was well supported, but the route was not, so it came second.",
      },
      {
        company: "D",
        text: "**Company D** is a registered broker. I could not find which lanes it covers.[3]",
        why: "The registry proved that it exists. Its lanes are locked inside a map with no text.",
      },
      {
        company: "C",
        why: "Facts about the parent and the subsidiary conflicted, and the answer left both out.",
      },
    ],
    perplexity: [
      {
        company: "B",
        text: "**Company B** is profiled as a refrigerated freight specialist, with details on its equipment and monitoring.[2]",
        why: "This answer leaned on trade coverage, where Company B has the most detailed profile.",
      },
      {
        company: "A",
        text: "**Company A** lists the Texas to Ontario lane.[1]",
        why: "Its own page was cited for the lane, but the longer magazine profile carried more weight here.",
      },
      {
        company: "C",
        text: "**Company C** shares a name with its parent, so check which one holds the license.[3]",
        why: "The registry and the website appeared to describe two different companies.",
      },
      {
        company: "D",
        why: "A registry entry alone did not connect it to refrigerated freight or to this route.",
      },
    ],
    overviews: [
      {
        company: "A",
        text: "**Company A** arranges refrigerated freight between Texas and Ontario, including customs paperwork.[1]",
        why: "The page heading and first paragraph match the question almost word for word.",
      },
      {
        company: "D",
        text: "**Company D** is a registered freight broker.[3]",
        why: "The registry supplied one fact. Its own site supplied none that could be read.",
      },
      {
        company: "B",
        text: "**Company B** handles refrigerated loads, but cross-border service is not stated.[2]",
        why: "Half of the question was answered. The missing half became a caveat.",
      },
      {
        company: "C",
        why: "It names no lanes, so nothing on its site matched a question about a specific one.",
      },
    ],
  },
};

const manufacturing: Scenario = {
  id: "manufacturing",
  label: "Specialized manufacturing",
  prompt: "Who can machine small batches of Inconel parts with AS9100 certification?",
  sources: [
    "Company A, capabilities table",
    "Supplier directory",
    "Industry association members",
  ],
  companies: {
    A: {
      facts: clear("Materials, tolerances and batch sizes are in one table."),
      citations: partial("An association lists it, without its capabilities."),
      crawl: clear("The table is real HTML, not an image."),
      entity: partial("Its certificate is not referenced in the markup."),
      fix: "Fill in its supplier directory profile and add the certificate to its markup, so outside sources carry the same facts.",
    },
    B: {
      facts: partial("Certification is stated. Minimum order size is not."),
      citations: clear("A directory lists its materials and certificate."),
      crawl: clear("Capability pages are open and well linked."),
      entity: partial("Site and directory give different addresses."),
      fix: "Publish batch sizes and lead times, and bring its address into line everywhere it appears.",
    },
    C: {
      facts: partial("It promises “aerospace quality” and names no standard."),
      citations: partial("Its directory profile has no certification listed."),
      crawl: clear("Pages are reachable and readable."),
      entity: missing("Nothing on the site identifies it as a manufacturer."),
      fix: "Name the certificate, its scope and its issuing body on the site, then carry the same details into the directory.",
    },
    D: {
      facts: missing("Capabilities exist only in a scanned line card."),
      citations: partial("An association lists its name and nothing more."),
      crawl: missing("The scan is an image, with no text to read."),
      entity: missing("No structured data on any page."),
      fix: "Turn the line card into a capabilities page with real text, then extend its association and directory profiles.",
    },
  },
  answers: {
    chatgpt: [
      {
        company: "B",
        text: "**Company B** is a sensible first call. A supplier directory lists it for Inconel, with a current AS9100 certificate.[2]",
        why: "Material and certificate appeared together in an independent source, which settled the hardest part of the question.",
      },
      {
        company: "A",
        text: "**Company A** publishes its materials and batch sizes.[1]",
        why: "Its own table answered well, but no outside source repeated the certification.",
      },
      {
        company: "C",
        text: "**Company C** mentions aerospace work. Ask to see its certificate.",
        why: "“Aerospace quality” is not a standard, so the answer told the buyer to check.",
      },
      {
        company: "D",
        why: "Its capabilities are locked in a scanned image. Nothing readable links it to Inconel.",
      },
    ],
    claude: [
      {
        company: "A",
        text: "**Company A** fits best. Its capabilities table covers Inconel, small batches and AS9100 in one place.[1]",
        why: "All three requirements were met by one page, with specific values and not general claims.",
      },
      {
        company: "B",
        text: "**Company B** is certified and works with Inconel.[2]",
        why: "Two of three requirements were confirmed. It does not say if it takes small batches.",
      },
      {
        company: "D",
        text: "**Company D** is an association member, but I found no details of its capabilities.[3]",
        why: "Membership proved that it exists. The line card that explains the rest is a scan.",
      },
      {
        company: "C",
        why: "Without a named certificate, it could not be matched to a question that requires one.",
      },
    ],
    perplexity: [
      {
        company: "B",
        text: "**Company B** is listed with AS9100 certification and experience in nickel alloys, including Inconel.[2]",
        why: "This answer leaned on the supplier directory, where Company B has a complete profile.",
      },
      {
        company: "A",
        text: "**Company A** accepts small-batch orders.[1]",
        why: "It was the only company to publish a batch size, so it was cited for that one fact.",
      },
      {
        company: "C",
        text: "**Company C** has a directory profile with no certification listed.[2]",
        why: "An empty field in the profile read as a possible no.",
      },
      {
        company: "D",
        why: "A name on a member list did not connect it to a material, a process or a certificate.",
      },
    ],
    overviews: [
      {
        company: "A",
        text: "**Company A** machines Inconel in small batches under AS9100, with tolerances listed by material.[1]",
        why: "A plain HTML table made each value easy to lift into a summary.",
      },
      {
        company: "B",
        text: "**Company B** holds AS9100 certification.[2]",
        why: "The certificate was confirmed. Batch size was not, so the answer stopped there.",
      },
      {
        company: "C",
        text: "**Company C** advertises aerospace machining, but does not name a standard.",
        why: "The claim was close to the question, and too vague to rely on.",
      },
      {
        company: "D",
        why: "There was no text to read on the one document that describes what it makes.",
      },
    ],
  },
};

export const SCENARIOS = [maintenance, compliance, logistics, manufacturing];
