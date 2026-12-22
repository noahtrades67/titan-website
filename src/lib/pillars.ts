import type { SignalState } from "@/lib/answer-examples";

/**
 * The services explorer. It follows Company C from the first hero example, so
 * keep the two consistent. Answer text uses the same markup as the examples.
 */

export type Check = {
  label: string;
  before: string;
  beforeState: Exclude<SignalState, "clear">;
  after: string;
};

export type Pillar = {
  id: string;
  name: string;
  question: string;
  audit: string;
  optimize: string;
  checks: Check[];
  answerBefore: string;
  answerAfter: string;
};

export const PILLARS: Pillar[] = [
  {
    id: "perception",
    name: "Model perception",
    question: "What do engines say about you?",
    audit:
      "What each engine says about you, who it names instead, and where it is wrong, vague or silent.",
    optimize:
      "Pages that answer buyers’ questions directly, with claims specific enough to cite.",
    checks: [
      {
        label: "Core offer",
        before: "Described as a general HVAC contractor",
        beforeState: "partial",
        after: "Described as an industrial chiller specialist",
      },
      {
        label: "Buyer questions",
        before: "No page says who it serves, where, or on what terms",
        beforeState: "missing",
        after: "A clear page for each question buyers ask",
      },
      {
        label: "Competitive position",
        before: "Listed below its competitors, with a caveat",
        beforeState: "partial",
        after: "Named with a reason to choose it",
      },
    ],
    answerBefore:
      "**Company C** appears to be an HVAC contractor. It may also service chillers.",
    answerAfter:
      "**Company C** specializes in industrial chillers across the Midwest and publishes its response times.[1]",
  },
  {
    id: "citations",
    name: "Citation sources",
    question: "Who backs up what you claim?",
    audit:
      "The sources engines cite in your category, and which of them leave you out.",
    optimize:
      "Accurate coverage in the publications, directories and references engines draw on.",
    checks: [
      {
        label: "Directories",
        before: "Old address, no service category",
        beforeState: "partial",
        after: "Current address, correct service category",
      },
      {
        label: "Trade press",
        before: "Missing from the articles engines cite",
        beforeState: "missing",
        after: "Its engineers are quoted in a maintenance article",
      },
      {
        label: "Agreement",
        before: "Listings contradict its own site",
        beforeState: "missing",
        after: "Independent sources repeat the same facts",
      },
    ],
    answerBefore:
      "I found a listing for **Company C**, but it does not say what the company services.[1]",
    answerAfter:
      "A trade publication and a regional directory both list **Company C** for chiller maintenance.[1][2]",
  },
  {
    id: "crawlability",
    name: "Technical crawlability",
    question: "Can AI systems read your site?",
    audit: "Whether AI crawlers and agents can reach, load and read your pages.",
    optimize:
      "Crawler access, rendering and site structure, so engines read the right facts.",
    checks: [
      {
        label: "Crawler access",
        before: "Some AI crawlers are blocked from its service pages",
        beforeState: "partial",
        after: "AI crawlers are allowed on every public page",
      },
      {
        label: "Rendering",
        before: "Service details load only after JavaScript runs",
        beforeState: "missing",
        after: "Service details are in the HTML",
      },
      {
        label: "Site structure",
        before: "Service pages are missing from the sitemap",
        beforeState: "missing",
        after: "Service pages are in the sitemap and main navigation",
      },
    ],
    answerBefore:
      "I could not open **Company C**’s service pages, so I cannot confirm what it covers.",
    answerAfter:
      "According to its service page, **Company C** offers scheduled and emergency chiller maintenance.[1]",
  },
  {
    id: "entity",
    name: "Structured entity data",
    question: "Is it clear who you are?",
    audit:
      "Whether your markup states who you are and what you sell, and whether your name and key facts agree across the web.",
    optimize:
      "Schema, profiles and naming that describe one company in one consistent way.",
    checks: [
      {
        label: "Organization data",
        before: "No markup states who the company is",
        beforeState: "missing",
        after: "Name, location and official profiles are marked up",
      },
      {
        label: "Service data",
        before: "Services are not linked to a region",
        beforeState: "missing",
        after: "Each service is linked to the area it covers",
      },
      {
        label: "Entity clarity",
        before: "Two versions of its name are in use",
        beforeState: "partial",
        after: "One name, used the same way everywhere",
      },
    ],
    answerBefore:
      "There may be two companies called **Company C**. I am not sure which one services chillers.",
    answerAfter:
      "**Company C** is an industrial maintenance company that services chillers in the Midwest.[1]",
  },
];
