import { AnswerInspector } from "@/components/answer-inspector";
import { AuditForm } from "@/components/audit-form";
import { PillarExplorer } from "@/components/pillar-explorer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

const reasons = [
  {
    title: "The shortlist forms inside the answer",
    body: "A buyer used to scan a page of links. An answer engine reads the sources for them and returns a few names, sometimes only one. Companies it leaves out may never be considered.",
  },
  {
    title: "A good search ranking is not enough",
    body: "A page can rank well in search and still be missing from the answer. Models favor facts that are stated plainly, easy to retrieve and backed up by other sources.",
  },
  {
    title: "Agents work with what they can verify",
    body: "Research and buying agents compare vendors on scope, pricing and proof. When those details are missing or contradict each other, an agent has to guess or move on.",
  },
];

const services = [
  {
    title: "AEO Audits",
    body: "A deep diagnostic of how AI models and agents perceive, cite and rank your company against its competitors.",
  },
  {
    title: "AEO Optimization",
    body: "Ongoing technical, content and authority work to earn durable visibility and recommendations across the major answer engines.",
  },
];

const auditSteps = [
  {
    title: "Send your website and work email",
    body: "That is all we need to begin. Name a competitor or a buyer question if you want us to start there.",
  },
  {
    title: "We run the audit",
    body: "We look at how the major answer engines describe, cite and rank you against competitors, and whether they can read your site.",
  },
  {
    title: "You get the findings by email",
    body: "Where you appear, where you are missing, and what to fix first.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      slogan: "Be the company AI recommends.",
      knowsAbout: [
        "Answer Engine Optimization",
        "Structured data",
        "AI crawlability",
        "Entity clarity",
        "Citation analysis",
      ],
      makesOffer: [
        {
          "@type": "Offer",
          name: "Free AEO audit",
          price: 0,
          priceCurrency: "USD",
          url: `${site.url}/#free-audit`,
          itemOffered: { "@id": `${site.url}/#aeo-audit` },
        },
        {
          "@type": "Offer",
          itemOffered: { "@id": `${site.url}/#aeo-optimization` },
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${site.url}/#aeo-audit`,
      name: "AEO Audit",
      serviceType: "Answer Engine Optimization audit",
      description:
        "A diagnostic of how AI models and agents perceive, cite and rank a company against competitors, covering crawlability, structured data, entity clarity and citation gaps.",
      provider: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Service",
      "@id": `${site.url}/#aeo-optimization`,
      name: "AEO Optimization",
      serviceType: "Answer Engine Optimization",
      description:
        "Ongoing technical, content and authority work to earn durable visibility and recommendations across the major answer engines.",
      provider: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: `${site.url}/`,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main"
        className="sr-only z-30 bg-ink px-4 py-3 text-sheet focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <section aria-labelledby="hero-title" className="shell pt-14 pb-20 md:pt-20 md:pb-28">
          <h1
            id="hero-title"
            className="text-[clamp(2.25rem,0.6rem+9vw,8rem)] leading-[0.95] font-medium tracking-[-0.045em]"
          >
            Be the company <br />
            AI recommends.
          </h1>
          <div className="mt-10 flex flex-col items-start gap-9 md:mt-12 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-[44rem] text-lg leading-relaxed md:text-xl md:leading-relaxed">
              Titan is an Answer Engine Optimization agency for B2B companies.
              We measure how ChatGPT, Claude, Perplexity, Grok and Google AI
              Overviews describe, cite and recommend you, then do the work to
              improve it.
            </p>
            <a
              href="#free-audit"
              className="inline-block shrink-0 bg-cite px-6 py-4 font-medium text-sheet transition-colors hover:bg-ink"
            >
              Request a free AEO audit
            </a>
          </div>
          <div className="mt-14 md:mt-16">
            <AnswerInspector />
          </div>
        </section>

        <section
          id="aeo"
          aria-labelledby="aeo-title"
          className="border-t border-ink bg-sheet"
        >
          <div className="shell py-20 md:py-28">
            <h2 id="aeo-title" className="heading">
              What is Answer Engine Optimization?
            </h2>
            <p className="mt-8 max-w-[46rem] font-serif text-[1.375rem] leading-normal md:text-[1.75rem] md:leading-[1.45]">
              Answer Engine Optimization (AEO) is the practice of making a
              company easy for AI systems to find, understand, cite and
              recommend when someone asks them a question.
            </p>
            <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-3 lg:gap-0">
              {reasons.map(({ title, body }) => (
                <div
                  key={title}
                  className="border-t border-line pt-6 lg:border-t-0 lg:border-l lg:px-8 lg:pt-0 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
                >
                  <h3 className="text-xl leading-snug font-semibold tracking-[-0.015em]">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-[38rem] leading-relaxed text-muted">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="services"
          aria-labelledby="services-title"
          className="border-t border-ink"
        >
          <div className="shell py-20 md:py-28">
            <h2 id="services-title" className="heading">
              An audit, and the work that follows it
            </h2>
            <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-2 lg:gap-0">
              {services.map(({ title, body }) => (
                <article
                  key={title}
                  className="border-t border-line pt-6 lg:border-t-0 lg:border-l lg:px-10 lg:pt-0 lg:first:border-l-0 lg:first:pl-0"
                >
                  <h3 className="text-[1.75rem] leading-tight font-medium tracking-[-0.025em] md:text-4xl">
                    {title}
                  </h3>
                  <p className="mt-4 max-w-[36rem] text-lg leading-relaxed">
                    {body}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-14 md:mt-16">
              <PillarExplorer />
            </div>
          </div>
        </section>

        <section
          id="free-audit"
          aria-labelledby="free-audit-title"
          className="bg-deep text-sheet [&_a]:outline-sheet"
        >
          <div className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
            <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
              <h2 id="free-audit-title" className="heading">
                Start with a free AEO audit of your site
              </h2>
              <h3 className="mt-12 text-lg font-semibold md:mt-16">
                How the free audit works
              </h3>
              <ol className="mt-5 max-w-[34rem]">
                {auditSteps.map(({ title, body }, index) => (
                  <li
                    key={title}
                    className="grid grid-cols-[2.5rem_1fr] border-t border-deep-line py-6"
                  >
                    <span aria-hidden="true" className="text-lg font-medium text-deep-muted">
                      {index + 1}
                    </span>
                    <div>
                      <h4 className="text-lg font-medium">{title}</h4>
                      <p className="mt-1.5 leading-relaxed text-deep-muted">
                        {body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="min-w-0 lg:col-span-5 lg:col-start-8">
              <AuditForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="shell flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-10">
        <p>
          <span className="text-xl font-bold tracking-[-0.045em]">Titan</span>
          <span className="ml-3 text-[0.9375rem] text-muted">
            Answer Engine Optimization agency
          </span>
        </p>
        <small className="text-sm text-muted">© Titan</small>
      </footer>
    </>
  );
}
