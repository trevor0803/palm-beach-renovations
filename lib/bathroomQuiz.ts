// Bathroom estimate (/bathroom-estimate): a short text-only question list, one question per screen.
// The shared engine (components/BathroomQuiz.tsx) runs it in LINEAR mode: no "what do you want changed" step,
// every question is asked in order. The kitchen wish list (lib/kitchenQuiz.ts) still uses the picture engine,
// so the types and TIERS below are kept for it.

export type Layout = "photo" | "swatch" | "color" | "text";
export type Tier = 1 | 2 | 3;

export type Opt = {
  id: string;
  label: string;
  sub?: string;
  img?: string;
  alt?: string;
  swatch?: "large" | "subway" | "marble" | "mosaic" | "hex" | "wood";
  color?: string;
  tier?: Tier;
};

export type Group = {
  id: string;
  label: string; // short name used in the lead notes
  q: string;
  hint?: string;
  layout: Layout;
  multi?: boolean;
  opts: Opt[];
  hideWhen?: { group: string; ids: string[] }; // hide (record "Not applicable") when that answer is picked
  askWhen?: { group: string; id: string; q: string }; // reword the question when that answer is picked
  showOnlyWhen?: { group: string; ids: string[] }; // show only when that answer is one of ids
  noOther?: boolean; // skip the automatic "Something else" option
};

export type Section = {
  id: string;
  title: string;
  groups: Group[];
};

export const TIERS: Record<Tier, { name: string; blurb: string }> = {
  1: { name: "Essential", blurb: "Great value, solid quality" },
  2: { name: "Select", blurb: "Upgraded materials and finishes" },
  3: { name: "Signature", blurb: "Premium, showpiece quality" },
};

// Run every question in order, no areas step.
export const LINEAR = true;

// Ids that clear every other pick in a multi-select group.
export const EXCLUSIVE = ["keep", "skip", "not-sure", "standard", "no-issues", "unsure"];

const o = (id: string, label: string, sub?: string): Opt => ({ id, label, sub });
const NOT_SURE: Opt = { id: "not-sure", label: "Undecided" };

const baseSections: Section[] = [
  {
    id: "layout",
    title: "Your bathroom",
    groups: [
      {
        id: "current",
        label: "Currently has",
        q: "What does your bathroom currently have?",
        hint: "Select all that apply.",
        layout: "text",
        multi: true,
        noOther: true,
        opts: [
          o("walk-in", "Walk-in shower"),
          o("tub", "Bathtub"),
          o("combo", "Combination bathtub and shower"),
          o("single-vanity", "Single vanity"),
          o("double-vanity", "Double vanity"),
          o("toilet-room", "Separate toilet room"),
          o("linen", "Built-in linen storage"),
        ],
      },
      {
        id: "layout-change",
        label: "Layout change",
        q: "Are you planning to change the existing bathroom layout?",
        layout: "text",
        noOther: true,
        opts: [
          o("none", "No — keep the existing layout"),
          o("minor", "Minor layout adjustments"),
          o("major", "Significant layout changes"),
          o("recommend", "Open to professional recommendations"),
        ],
      },
    ],
  },
  {
    id: "shower",
    title: "Your renovation",
    groups: [
      {
        id: "included",
        label: "Included in renovation",
        q: "What would you like included in your renovation?",
        hint: "Select all that apply.",
        layout: "text",
        multi: true,
        noOther: true,
        opts: [
          o("new-shower", "New shower"),
          o("new-tub", "New bathtub"),
          o("tub-to-shower", "Tub-to-shower conversion"),
          o("new-vanity", "New vanity"),
          o("new-counters", "New countertops"),
          o("new-floor", "New flooring"),
          o("new-wall-tile", "New shower wall tile"),
          o("new-toilet", "New toilet"),
          o("new-mirrors", "New mirrors"),
          o("new-lighting", "New lighting"),
          o("new-fixtures", "New plumbing fixtures"),
          o("new-glass", "New shower glass enclosure"),
          o("painting", "Painting"),
          o("storage", "Additional storage"),
          o("complete", "Complete bathroom renovation"),
        ],
      },
      {
        id: "preferred-config",
        label: "Preferred setup",
        q: "What would you prefer in your renovated bathroom?",
        layout: "text",
        noOther: true,
        opts: [
          o("walk-in", "Walk-in shower"),
          o("combo", "Bathtub and shower combination"),
          o("separate", "Separate shower and bathtub"),
          o("freestanding", "Freestanding bathtub"),
          o("existing", "Keep the existing configuration"),
          NOT_SURE,
        ],
      },
      {
        id: "shower-features",
        label: "Shower features",
        q: "Which shower features are you interested in?",
        hint: "Select all that apply.",
        layout: "text",
        multi: true,
        noOther: true,
        opts: [
          o("frameless", "Frameless glass enclosure"),
          o("sliding", "Sliding glass doors"),
          o("niche", "Shower niche"),
          o("bench", "Built-in shower bench"),
          o("rain", "Rainfall showerhead"),
          o("handheld", "Handheld showerhead"),
          o("multi-head", "Multiple showerheads"),
          o("curbless", "Curbless / zero-entry shower"),
          o("grab-bars", "Grab bars or accessibility features"),
          o("standard", "Standard shower configuration"),
          NOT_SURE,
        ],
      },
      {
        id: "vanity-type",
        label: "Vanity",
        q: "What type of vanity would you prefer?",
        layout: "text",
        noOther: true,
        opts: [
          o("single", "Single-sink vanity"),
          o("double", "Double-sink vanity"),
          o("floating", "Floating vanity"),
          o("existing", "Keep existing vanity"),
          NOT_SURE,
        ],
      },
    ],
  },
  {
    id: "tile",
    title: "Finishes",
    groups: [
      {
        id: "finish-level",
        label: "Finish level",
        q: "What type of overall finishes are you interested in?",
        layout: "text",
        noOther: true,
        opts: [
          o("practical", "Practical, durable and cost-effective"),
          o("upgraded", "Upgraded finishes with a balance of quality and value"),
          o("premium", "Premium, high-end finishes"),
          o("recommend", "I would like recommendations"),
        ],
      },
      {
        id: "selected",
        label: "Materials selected",
        q: "Have you already selected any materials or fixtures?",
        layout: "text",
        noOther: true,
        opts: [
          o("most", "Yes, most materials are selected"),
          o("few", "I’ve selected a few items"),
          o("inspiration", "I have inspiration but nothing selected"),
          o("assist", "I need assistance with material selections"),
        ],
      },
    ],
  },
  {
    id: "details",
    title: "The home",
    groups: [
      {
        id: "issues",
        label: "Known issues",
        q: "Are you aware of any existing issues in your bathroom?",
        hint: "Select all that apply.",
        layout: "text",
        multi: true,
        noOther: true,
        opts: [
          o("leaks", "Water leaks or previous water damage"),
          o("moisture", "Moisture or ventilation issues"),
          o("plumbing", "Plumbing problems"),
          o("electrical", "Electrical or lighting issues"),
          o("tile", "Cracked or damaged tile"),
          o("floor", "Soft or damaged flooring"),
          o("access", "Accessibility concerns"),
          o("no-issues", "No known issues"),
          o("unsure", "Unsure"),
        ],
      },
      {
        id: "occupied",
        label: "Occupied",
        q: "Will the property be occupied during the renovation?",
        layout: "text",
        noOther: true,
        opts: [
          o("living", "Yes, we will be living in the home"),
          o("vacant", "No, the property will be vacant"),
          o("partial", "Partially occupied / seasonal residence"),
          o("undecided", "Undecided"),
        ],
      },
      {
        id: "hoa",
        label: "HOA / condo rules",
        q: "Are there any HOA or condominium construction requirements we should know about?",
        layout: "text",
        noOther: true,
        opts: [o("yes", "Yes"), o("no", "No"), o("unsure", "Unsure"), o("na", "Not applicable")],
      },
    ],
  },
  {
    id: "extras",
    title: "Budget & timing",
    groups: [
      {
        id: "investment",
        label: "Investment range",
        q: "Have you established an approximate investment range for your bathroom renovation?",
        layout: "text",
        noOther: true,
        opts: [
          o("u10", "Under $10,000"),
          o("10-15", "$10,000–$15,000"),
          o("15-20", "$15,000–$20,000"),
          o("20-30", "$20,000–$30,000"),
          o("30-40", "$30,000–$40,000"),
          o("40+", "$40,000+"),
          o("flexible", "Flexible depending on scope and materials"),
          o("discuss", "I would prefer to discuss this during my appointment"),
        ],
      },
      {
        id: "start",
        label: "Start",
        q: "When would you ideally like construction to begin?",
        layout: "text",
        noOther: true,
        opts: [
          o("asap", "As soon as scheduling allows"),
          o("30-60", "Within 30–60 days"),
          o("2-4mo", "Within 2–4 months"),
          o("4-6mo", "Within 4–6 months"),
          o("6mo+", "6+ months"),
          o("flexible", "Flexible"),
        ],
      },
      {
        id: "finish-date",
        label: "Completion date",
        q: "Is there a specific date you would like the renovation completed by?",
        layout: "text",
        noOther: true,
        opts: [
          o("none", "No specific date"),
          { id: "other", label: "Yes, I have a date in mind", sub: "Tell us the date" },
        ],
      },
    ],
  },
];

export const sections: Section[] = baseSections;

// Not used in LINEAR mode, but the shared engine expects these exports.
export type Basic = { id: string; label: string; q: string; hint?: string; opts: { id: string; label: string; sub?: string }[] };
export const basics: Basic[] = [];
export const CONTACT_TIMES: { id: string; label: string }[] = [];
export const AREAS: { id: string; label: string; sub?: string; groups: string[] }[] = [
  { id: "all", label: "Bathroom renovation", groups: baseSections.flatMap((s) => s.groups.map((gr) => gr.id)) },
];
export const INTRO: string[] = [];
export const AFTER_AREAS: string[] = [];
export const OUTRO: string[] = [];
