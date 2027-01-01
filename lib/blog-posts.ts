// Palm Beach Renovations: new guides written by MAT Factory.
//
// How this file works: the factory's weekly blog writer adds one post at the
// top of the BLOG_POSTS array below. Each post is an object with these keys:
// slug (kebab-case), title, description, category, publishedAt, updatedAt,
// intro, sections (a list of heading and paragraphs). lib/guides.ts turns
// every post here into a guide page, so a new post is published on /guides,
// in the sitemap and in the Article schema with no other edit.
//
// Editorial rules (binding for every post):
// - Write like a knowledgeable local remodeler explaining things plainly to a
//   homeowner in Palm Beach County or Martin County. Kitchens and bathrooms.
// - Categories to reuse: Planning, Permits, Kitchens, Bathrooms, Materials.
// - Permit and code facts must come from the county building department or the
//   code itself, never from a blog or a directory. If a detail is unclear,
//   leave it out.
// - Never invent jobs, customers, reviews, statistics, prices, years in
//   business, awards, licences or guarantees. Hedge material behavior as ranges.
// - No phone numbers, no links, no ALL CAPS, no emoji, no exclamation marks.
// - Do not repeat a topic already covered on /guides.

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const BLOG_POSTS = [
  {
    slug: "renovate-or-buy-palm-beach-gardens",
    title: "Should You Renovate or Buy in Palm Beach Gardens?",
    description:
      "A Palm Beach Gardens guide to weighing a renovation against buying a different home, including the flood-zone substantial improvement rule to know first.",
    category: "Planning",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    intro:
      "Homeowners in Palm Beach Gardens ask us this almost as often as they ask about cabinet finishes: does it make more sense to renovate the house we already own, or sell it and buy something closer to what we actually want. The honest answer depends on numbers most online calculators never show you, including one flood-zone rule that can quietly change what a renovation is allowed to cost.",
    sections: [
      {
        heading: "Why this decision looks different in Palm Beach Gardens right now",
        paragraphs: [
          "Zillow's October 2026 data put the average Palm Beach Gardens home value at 703,918 dollars, up 5.1 percent year over year, with homes going to pending in around 36 days. That pace matters on both sides of this decision. A fast market means a renovated house tends to hold its added value reasonably well if you sell later, but it also means a comparable move-in-ready home is not sitting around waiting for you to decide. Inventory you like today may be under contract before you finish comparing contractor quotes.",
          "That combination, rising values and quick turnover, is exactly why so many Palm Beach Gardens owners end up running the renovate-versus-buy math seriously instead of treating it as a hypothetical. The math itself is fairly standard. What is not standard, and what most general advice columns skip entirely, is a rule specific to flood zones in this part of Florida.",
        ],
      },
      {
        heading: "The flood-zone rule that changes the math",
        paragraphs: [
          "Older homes in flood-prone areas of Palm Beach County can be subject to what is generally known as the substantial improvement rule. In plain terms, if the cost of your renovation reaches a certain percentage of the home's market value, the project can be reclassified from a simple remodel into a substantial improvement, and that reclassification can require the whole structure to be brought up to current flood elevation and construction standards, not just the room you intended to update.",
          "This is not something you want to estimate from a blog post, including this one. The determination of whether your home sits in a flood zone, what the applicable threshold is, and how your specific project is valued against your home's market value all come from your local building department, not from a contractor's guess or a national renovation calculator. If your Palm Beach Gardens home is older and sits anywhere near a canal, lake frontage, or low-lying lot, this is the first phone call to make before you price out a kitchen or a full addition, not the last.",
          "The reason this matters for the renovate-versus-buy decision is straightforward. A renovation budget that looked reasonable on paper can change substantially if it crosses that threshold, because you are no longer budgeting for a kitchen or bathroom, you are budgeting for a kitchen or bathroom plus elevation or structural work the rule requires. That is a cost a house-hunting spreadsheet never has to account for.",
        ],
      },
      {
        heading: "What a renovation can realistically add without crossing that line",
        paragraphs: [
          "Plenty of older Palm Beach Gardens homes have real room to improve without approaching a substantial improvement threshold. Opening a closed-off kitchen into a living area, replacing worn cabinetry and countertops, reworking a cramped bathroom layout, and updating aging electrical or plumbing systems are all projects that can meaningfully change how a house lives day to day, and they often fall well under the cost levels that would trigger additional flood-zone requirements.",
          "The honest scoping conversation is less about what you want and more about what the house can absorb. A contractor who has worked in this area can usually tell you early, before design work goes very far, whether your wish list is likely to stay in cosmetic-and-systems territory or start edging toward structural changes that add cost and complexity. That early read is worth more than any national average you will find searching renovation costs online, because it is specific to your lot, your flood zone status, and your home's current value, not a generic number pulled from a different market.",
        ],
      },
      {
        heading: "What buying instead actually costs beyond the sale price",
        paragraphs: [
          "A comparable home's list price is only part of what buying costs. Closing costs, moving expenses, and the inspection and negotiation process all add time and money that do not show up in the headline number. On top of that, a move-in-ready home rarely matches your taste exactly, so many buyers end up doing a smaller round of cosmetic updates anyway, paint, fixtures, sometimes a kitchen refresh, which narrows the gap between buying and renovating more than people expect going in.",
          "None of that means buying is the wrong call. It means the fair comparison is not your current renovation estimate against a listing price. It is your renovation estimate against a listing price plus realistic redesign-to-taste costs plus the transaction costs of selling your current home and buying another.",
        ],
      },
      {
        heading: "A simple way to run the numbers before you commit",
        paragraphs: [
          "Start with your home's current market value and confirm its flood zone status with the county or city building department. Then get a real renovation scope and number from a contractor, not a rough per-square-foot guess, so you know whether your project sits comfortably below any substantial improvement threshold or bumps up against it. Separately, price out two or three comparable homes in Palm Beach Gardens that fit what you actually want, and add a reasonable estimate for closing costs, moving, and any redesign work you would likely do anyway.",
          "Comparing those two total numbers, not the renovation cost against the sale price alone, is what actually tells you which path makes sense for your situation.",
        ],
      },
      {
        heading: "When to call a remodeler before you call a realtor",
        paragraphs: [
          "If your home is older, sits near water, or you simply are not sure what your renovation would realistically cost, it is worth getting a contractor's scope and budget range before you list the house or start touring new construction. That number is the missing half of the comparison, and it is the half most renovate-versus-buy articles cannot give you because it depends entirely on your specific house, lot, and flood zone, not on national averages.",
          "Once you have a real renovation number next to a real buying number, the decision usually becomes a lot clearer than it felt at the start.",
        ],
      },
    ],
  },
  {
    slug: "kitchen-remodel-stuart-permits-materials",
    title: "A Kitchen Remodel in Stuart: Permits and Planning",
    description:
      "A plain-English guide to Stuart kitchen remodel permits, covering city versus county review, the 2026 exemption, and material picks for coastal homes.",
    category: "Permits",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    intro:
      "Stuart is a small city with a split identity: part of it sits inside official city limits, and a lot of homes with a Stuart mailing address actually sit in unincorporated Martin County. That distinction matters the moment you plan a kitchen remodel, because it decides which building department reviews your permit, and new state rules taking effect in 2026 add another layer worth understanding before you sign a contract.",
    sections: [
      {
        heading: "Stuart kitchens are not all the same kitchen",
        paragraphs: [
          "A downtown Stuart cottage near the historic district, a riverfront home along the St. Lucie, and a kitchen in one of the golf communities west of town can all carry a Stuart address, yet they come with different structural quirks, different flood-zone exposure, and sometimes different permitting authorities altogether. The cottages tend to have smaller original footprints and older wiring and plumbing that a remodel often has to update along the way. Riverfront and waterway lots frequently sit in flood zones that bring additional review into play, regardless of which office handles the permit. Golf-community kitchens are more likely to be newer construction, with layouts that are easier to update cosmetically without triggering a structural or systems change.",
          "None of that changes the basic permit question, but it does change how much of your project is cosmetic versus how much touches the systems that require a licensed trade and a permit. Before any of that gets decided, you need to know who is reviewing the application.",
        ],
      },
      {
        heading: "City of Stuart or Martin County: how to tell which office reviews your permit",
        paragraphs: [
          "The City of Stuart's Building Division receives building permit applications for structures located inside the city and checks construction plans against the Florida Building Code. That part is straightforward for homes clearly inside city limits.",
          "The catch is that a Stuart mailing address does not automatically mean a Stuart address is in the city. A meaningful number of homes with 'Stuart, FL' on their mail actually sit in unincorporated Martin County, where Martin County's own Building Department handles the permit instead. Martin County lists kitchen and bathroom remodels among the project types that typically require a permit, while minor repairs that do not touch structure, egress, or utility systems can sometimes be approved without one.",
          "Because the two offices apply the same base code but are still separate reviewing authorities with their own submittal processes, the only reliable way to know which one applies to your house is to check your parcel's jurisdiction before you or your contractor submits anything. A contractor who has worked in Stuart before should be able to tell you this quickly, but it is worth confirming yourself rather than assuming your street name settles it.",
        ],
      },
      {
        heading: "What Florida's 2026 small-project exemption does and doesn't cover",
        paragraphs: [
          "Florida's HB 803 amended section 553.79 of the Florida Statutes to create an exemption from building permits for certain small, qualifying owner-side work. It is a real change, but it is narrower than it sounds from a headline.",
          "Two limits matter most for a kitchen project. First, the exemption requires a written request submitted to the local enforcement agency, meaning it is not automatic just because a project falls under a dollar threshold. Second, it does not apply to electrical, plumbing, mechanical, or gas work, which covers most of what makes a kitchen remodel a kitchen remodel. A new countertop and cabinet fronts might qualify as cosmetic work that was already permit-free under prior practice in many cases. A relocated sink, a new circuit for an island, or a disposal line almost certainly still needs a permit and a licensed trade, exemption or not.",
          "Riverfront and other flood-zone lots in Stuart add another wrinkle, since flood-zone construction typically carries its own review requirements that sit outside this exemption regardless of project cost. If your kitchen sits on a waterway lot, do not assume the small-project exemption applies until your building department confirms it in writing.",
        ],
      },
      {
        heading: "How permit review shapes a realistic timeline",
        paragraphs: [
          "Once a kitchen remodel involves a permit, the calendar has two separate clocks running: the construction schedule and the plan review schedule, and they do not always move at the same pace. Plan review and inspection scheduling add time on the front and back end of a project that a purely cosmetic refresh would not need, and that time can vary depending on which office is reviewing the application and how busy it is.",
          "A realistic approach is to build in a buffer for review and inspections rather than counting only the days a crew is physically working in your kitchen. Asking your contractor to walk through which inspections your specific scope will require, and roughly how those have run on recent Stuart-area projects, gives you a more honest timeline than a generic quote that only counts labor days.",
        ],
      },
      {
        heading: "Materials that hold up near the water",
        paragraphs: [
          "Stuart's humidity and salt air are a factor for anyone close to the St. Lucie River or the coast, and they affect material choice more than most homeowners expect. Solid wood cabinet boxes can be more sensitive to humidity swings than moisture-resistant engineered options, so it is worth asking about core material and finish, not just door style, especially for cabinets near windows or exterior walls.",
          "Countertop and backsplash materials vary in how they tolerate moisture and salt exposure, and hardware finishes can corrode faster in coastal air than inland. None of this means avoiding natural materials altogether, but it does mean treating humidity and salt exposure as a real design input, not an afterthought, and asking your contractor to hedge material recommendations with the honest range of how each option tends to perform in a coastal environment rather than a flat promise either way.",
        ],
      },
      {
        heading: "Questions worth asking before you sign",
        paragraphs: [
          "Ask directly which building department, city or county, will review your permit, and ask your contractor to confirm that in writing rather than assume. Ask whether your scope as planned requires electrical, plumbing, or structural work, since that determines whether the small-project exemption could apply at all.",
          "Ask how the contractor accounts for plan review and inspection time in the schedule they hand you, and ask what happens to that schedule if a flood-zone review or additional document request comes back from the building department. A contractor who answers these plainly, instead of waving them off, is one who has actually done this work in Stuart before.",
        ],
      },
    ],
  },
  {
    slug: "budget-kitchen-remodel-permits-west-palm-beach",
    title: "What a Budget Kitchen Remodel Can Really Include",
    description:
      "A realistic look at what a budget kitchen remodel can include in West Palm Beach once permit triggers for plumbing, electrical, and layout are factored in.",
    category: "Kitchens",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    intro:
      "Search for a budget kitchen remodel in Palm Beach County and you will find a dozen articles with dollar ranges that do not agree with each other, and almost none of them explain the thing that actually determines whether your project stays affordable. It is not the countertop you pick or the brand of faucet. It is whether your scope changes the plumbing, the electrical, or the layout, because any of those moves bring a permit into the picture, and a permit changes the timeline and the budget in ways a surface-level refresh never does.",
    sections: [
      {
        heading: "What budget actually means for a kitchen in West Palm Beach",
        paragraphs: [
          "A budget kitchen remodel, in practical terms, is a project that works within the existing footprint. The sink stays where the sink is. The range stays where the range is. The wall between the kitchen and the dining room stays standing. What changes is the surface layer: cabinet fronts or new cabinet boxes in the same locations, new countertops, new backsplash, new flooring, updated lighting fixtures on existing circuits, and new appliances that drop into the same openings as the old ones.",
          "A mid-range remodel usually starts moving things. Maybe the sink shifts a few feet to open up a window view, maybe a wall comes down to connect the kitchen to a living space, maybe an island gets added with its own outlets and task lighting. Those moves are not wrong, they are just a different category of project, with a different permit path and a different budget conversation. Confusing the two is where a lot of homeowners get a quote that does not match what they pictured.",
        ],
      },
      {
        heading: "The one decision that changes everything: plumbing and electrical in place",
        paragraphs: [
          "If there is a single scope decision that keeps a kitchen remodel in the budget tier, it is leaving the plumbing and electrical rough-in exactly where it already is. Replacing a faucet, a disposal, or a dishwasher at the same location is a like-for-like swap. Moving the sink to a new wall, adding a second sink, relocating the dishwasher, or adding new circuits for an island means a licensed plumber or electrician is now doing work that falls under permit review.",
          "This is not a reason to avoid those moves if they genuinely improve the kitchen. It is a reason to decide on purpose, early, whether that move is worth what it adds to the project in both cost and time before the permit is pulled and a date on the calendar depends on it. A contractor who is upfront about this trade-off before the contract is signed is doing you a favor.",
        ],
      },
      {
        heading: "What Palm Beach County permit rules mean for cabinets and layout changes",
        paragraphs: [
          "Palm Beach County, like most jurisdictions in Florida, generally does not require a permit for cosmetic work: new cabinet doors, refacing existing cabinet boxes, new countertops, backsplash tile, flooring, and paint. The line gets crossed once the project involves new plumbing lines, new or relocated electrical circuits, structural changes such as removing a wall, or in some cases new cabinetry installed in a new configuration that affects those systems.",
          "Because the exact threshold depends on the specific scope and the condominium, HOA, or municipal layer that may apply on top of the county's own rules, the only reliable way to know for certain is to ask the Palm Beach County Building Division, or the city building department if your address falls inside city limits rather than unincorporated county, before work starts. A contractor experienced in West Palm Beach kitchens should already know which office reviews your address and should be willing to confirm scope and permit status with you in writing rather than assuming.",
        ],
      },
      {
        heading: "Where a smart budget actually goes, and where it shouldn't",
        paragraphs: [
          "Once the plumbing and electrical stay put, the available budget has somewhere useful to go. Cabinet refacing or semi-custom boxes in the existing footprint, a durable countertop material, updated hardware, and new lighting fixtures on existing switches all deliver a visibly different kitchen without touching the systems that trigger a permit review.",
          "Where a tight budget should not go is into skipping steps that protect the home. Waterproofing details behind a new backsplash, proper support for a heavier countertop material, and code-compliant electrical connections for new appliances are not places to cut corners just because the rest of the project is cosmetic. A budget remodel done correctly still respects the parts of the kitchen that fail expensively if they are done poorly.",
        ],
      },
      {
        heading: "Phasing the project if you can't do it all at once",
        paragraphs: [
          "Not every homeowner can fund cabinets, countertops, flooring, and appliances in one pass, and a phased approach is a legitimate way to spread the cost over time. The order that tends to work best is cabinets and countertops first, since those define the layout everything else responds to, followed by flooring, then lighting and hardware updates, with appliances timed to whichever phase makes sense for the household.",
          "The one caution with phasing is to decide the final layout up front, even if you are not building it all at once. Choosing a countertop profile or cabinet configuration that assumes a future sink relocation, then installing it before that move happens, usually means redoing work later instead of building toward it.",
        ],
      },
      {
        heading: "When a budget plan quietly turns into a bigger project",
        paragraphs: [
          "The most common way a budget kitchen remodel grows is not a dramatic decision, it is a series of small ones. A homeowner decides the sink really should move a few feet, then decides the island needs its own outlet, then decides the wall between the kitchen and the dining room really should come down while the contractor is already there. Each one is reasonable on its own. Together they move the project out of the budget tier and into a scope that needs a permit, a longer timeline, and a different number.",
          "The fix is not to avoid those changes, it is to name them clearly before the work starts. If you are shopping for a kitchen remodel at a budget price in West Palm Beach, ask any contractor you are considering to walk through your specific wish list and tell you, line by line, which items keep the project in the budget category and which ones move it into permit territory. That conversation, more than any price range you find online, is what actually tells you what your project will cost.",
        ],
      },
    ],
  },
  {
    slug: "vetting-high-end-contractor-palm-beach-gardens",
    title: "Vetting a Luxury Remodeler in Palm Beach Gardens",
    description:
      "How to vet a high-end remodeling contractor in Palm Beach Gardens, including city permits, HOA and ARC approval, and contract red flags.",
    category: "Planning",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    intro:
      "Search for a high-end remodeling contractor in Palm Beach Gardens and most of the results are landing pages built for every golf community in the county, each one repeating the same claims about craftsmanship and experience without saying much about how the work actually gets approved here. Palm Beach Gardens has its own permit desk and a cluster of gated communities with their own architectural review boards, and a contractor who has not worked through both knows less than the page makes it sound. Here is what to check before signing anything.",
    sections: [
      {
        heading: "Why vetting looks different in PGA National, BallenIsles, Old Palm, and Mirasol",
        paragraphs: [
          "A high-end remodel in a gated Palm Beach Gardens community is rarely just a construction project. Communities like PGA National, BallenIsles, Old Palm, and Mirasol each have their own architectural review committee, their own rules about construction hours, dumpster placement, contractor parking, and sometimes a required deposit held against damage to common areas. A contractor who has never pulled a permit in one of these communities may not know that the city permit is only half the approval chain.",
          "This matters more on a kitchen gut or whole-home renovation than it does on a small repair, because the bigger the scope, the more likely the work touches something the HOA or ARC has an opinion about: exterior sightlines, window lines, roof tile changes, even the color of a new garage door. Vetting a contractor here means asking specifically about that second layer of approval, not just the city or county permit.",
        ],
      },
      {
        heading: "Step 1: confirm the license and insurance before anything else",
        paragraphs: [
          "Before any conversation about design or budget, confirm that the contractor holds an active Florida license appropriate to the scope of work, and ask for proof of general liability and workers compensation coverage. A homeowner can check license status directly through the state's licensing portal rather than taking a contractor's word or a website badge at face value.",
          "This step is the same everywhere in the state, but it matters more on a high-end project because the dollar amounts and the potential for a dispute are larger. Ask for the license number in writing and confirm it matches the entity that will actually sign the contract, not just a parent brand name used for marketing.",
        ],
      },
      {
        heading: "Step 2: understand Palm Beach Gardens' two permit paths",
        paragraphs: [
          "One detail that generic landing pages skip entirely: not every Palm Beach Gardens address pulls its permit from the same office. The City of Palm Beach Gardens Building Division, based at 10500 N Military Trail, handles building and permitting for addresses inside city limits. Some communities that use a Palm Beach Gardens mailing address, however, sit in unincorporated Palm Beach County and fall under the county's building department instead.",
          "A contractor who regularly works in the area should be able to tell you, before the contract is signed, which office will review the plans for your specific address. If they cannot answer that question confidently, that is worth noting. Getting this wrong does not just cause delay, it can mean a plan set submitted to the wrong jurisdiction has to be redone for the correct one.",
        ],
      },
      {
        heading: "Step 3: ask about HOA and ARC coordination directly",
        paragraphs: [
          "For a home inside PGA National, BallenIsles, Old Palm, Mirasol, or any other community with an architectural review process, ask the contractor directly how they plan to handle that approval alongside the city or county permit. Some communities require ARC approval before a building permit application can even be submitted, which means the sequence matters as much as the paperwork itself.",
          "Ask what documentation the ARC typically wants, how long that community's review has historically taken, and whether the contractor will attend or support that meeting. A contractor experienced in these communities should be able to describe the process in some detail rather than treating it as an afterthought the homeowner has to manage alone.",
        ],
      },
      {
        heading: "Step 4: what a high-end contract should spell out",
        paragraphs: [
          "A basic remodeling contract covers scope, price, and a rough timeline. A contract for a high-end kitchen or whole-home renovation in a gated community should go further: it should name the specific permit jurisdiction, note any HOA or ARC approval the contractor is responsible for obtaining or supporting, and spell out who pays for community-required deposits, insurance certificates, or contractor registration fees some associations charge.",
          "It should also include a payment schedule tied to completed phases of work rather than calendar dates, an allowance structure for high-end finishes like natural stone or custom cabinetry where exact material costs are not yet known, and a change-order process in writing. Ask to see a sample schedule from a past project of similar scope, not a verbal estimate, so you can compare how the contractor actually sequences design, permitting, ARC review, and construction.",
        ],
      },
      {
        heading: "Red flags and a final checklist",
        paragraphs: [
          "Be cautious of a contractor who cannot name which office issues the permit for your address, who treats HOA or ARC approval as something you will handle on your own, or who pushes for a large upfront deposit before any plans are drawn. Vague language about license status, reluctance to provide a license number in writing, and a contract that lists a lump sum with no phase-based payment schedule are also worth questioning.",
          "Before signing, confirm the active Florida license and insurance, ask which jurisdiction (city or county) reviews your specific address, get a clear description of how HOA or ARC approval will be sequenced with the permit, and request a written contract with a phased payment schedule and allowance line items for high-end finishes.",
          "When comparing bids for a luxury kitchen or whole-home project, do not just compare the bottom line. Compare what each contractor includes for permitting and HOA coordination, how specific the allowances are for stone, cabinetry, and fixtures, and whether the schedule accounts for the community's own review timeline. The lowest bid that leaves out ARC coordination or uses vague allowances often costs more once those gaps surface mid-project.",
        ],
      },
    ],
  },
  {
    slug: "home-remodeling-west-palm-beach",
    title: "What Home Remodeling Looks Like in West Palm Beach",
    description:
      "A practical guide to home remodeling in West Palm Beach, covering city permits, historic district review, and what older homes often reveal underneath.",
    category: "Permits",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    intro:
      "Search for home remodeling in West Palm Beach and most of what comes up is a franchise page that lists the same services for every city on its map: kitchen, bath, whole-home, repeat. West Palm Beach has its own Building Division, its own permit review process, and several neighborhoods where a remodel has to clear a historic board before it ever reaches the permit desk. Here is what actually changes when the project is in this city specifically, not a generic template.",
    sections: [
      {
        heading: "What home remodeling covers here",
        paragraphs: [
          "In West Palm Beach, home remodeling usually falls into one of a few buckets: a kitchen or bathroom renovation that stays inside the existing walls, a remodel that moves walls or adds square footage, or a whole-home renovation that touches several rooms, systems, and sometimes the roof or exterior at the same time.",
          "The scope matters because it decides which permits apply and whether the project has to be reviewed for anything beyond building code, including zoning and, in some parts of the city, historic preservation rules. A homeowner planning a kitchen remodel in a 1950s Flamingo Park bungalow is working through a different set of reviews than someone doing the same kitchen in a newer house west of the city core, even though the construction itself looks similar.",
        ],
      },
      {
        heading: "Permits and what the Building Division reviews",
        paragraphs: [
          "Most remodeling work that changes plumbing, electrical, structural framing, or the footprint of the house requires a permit from the City of West Palm Beach Building Division. A cosmetic update, like new cabinets and countertops with no change to plumbing or wiring, may not need one, but anything that moves a sink, relocates an outlet, or opens a wall usually does.",
          "Review times depend on the scope of the project, whether the submission is complete, and current volume at the Building Division, so it is worth checking the city's own permit information directly rather than relying on a general estimate. Submitting a complete plan set the first time, rather than piecing it together after a reviewer asks for missing items, is generally what keeps a project from sitting in the queue longer than it needs to.",
          "Homeowners can act as their own permit holder in some cases through an owner-builder permit, but that path puts the compliance responsibility, and the liability if something goes wrong, on the homeowner rather than a licensed contractor. It is worth understanding what that trade-off means before deciding to self-permit a project.",
        ],
      },
      {
        heading: "Historic districts and the Certificate of Appropriateness",
        paragraphs: [
          "West Palm Beach has several designated historic districts, including neighborhoods like El Cid, Flamingo Park, and Northwood, where exterior changes to a home are reviewed by the city's Historic Preservation Board before a building permit can move forward. That review generally results in a Certificate of Appropriateness, and it typically applies to anything visible from the street: window replacement, additions, roof changes, exterior paint in some cases, and new structures on the lot.",
          "This step comes before the permit, not alongside it, so a homeowner in one of these districts who plans to add a window, build out a side addition, or change the roofline should expect that approval to happen first. Interior-only work that does not change the exterior typically does not trigger the same historic review, but it is worth confirming that with the city for any specific project rather than assuming.",
          "This is also where a generic remodeling template falls short. A contractor who has never worked through a Certificate of Appropriateness application may not know what documentation the Historic Preservation Board expects, and that can turn a straightforward addition into a stalled one.",
        ],
      },
      {
        heading: "What tends to surface in West Palm Beach's older housing stock",
        paragraphs: [
          "Once walls and ceilings open up in an older West Palm Beach home, a few things show up often enough to plan for. Electrical systems from earlier decades may not meet current code, and some homes still have outdated wiring types that an electrician will flag during a remodel. Galvanized or older cast iron plumbing can be reaching the end of its useful life and may need partial or full replacement rather than a simple reconnection.",
          "Prior renovations done without permits are another common find, whether that is a wall moved without an inspection, a bathroom plumbed without the right venting, or framing modified in a way that was never reviewed. Bringing that work up to current code as part of the new remodel is common, and it is one of the reasons older-home remodels can take longer and cost more than the original estimate once the walls are open.",
          "Termite damage, moisture intrusion around older window and door openings, and settling or shifting in original framing are also worth a contractor's attention early, since they affect both the permit drawings and the sequence of the work.",
        ],
      },
      {
        heading: "A realistic whole-home remodel timeline",
        paragraphs: [
          "A whole-home remodel generally moves through design, permit submission and review, any required historic board approval, construction, and final inspection, in that order, and each stage depends on the one before it. Design and plan preparation happen before anything is submitted to the city, since the Building Division is reviewing finished plans, not concepts.",
          "If the home is in a historic district, the Certificate of Appropriateness review adds a step before the permit application can be submitted, which is worth building into the schedule from the start rather than treating it as a surprise delay. Once the permit is issued, construction proceeds with inspections at the stages the permit requires, and the project closes out with a final inspection that confirms the completed work matches the approved plans.",
        ],
      },
      {
        heading: "Choosing a contractor who knows the city's process",
        paragraphs: [
          "Because West Palm Beach runs its own Building Division and its own historic preservation review, a contractor's familiarity with those specific processes is worth asking about directly. A contractor who has pulled permits in this city before and, if relevant, submitted Certificate of Appropriateness applications in its historic districts, is less likely to hit avoidable delays than one applying a process built for a different jurisdiction.",
          "It is reasonable to ask a prospective contractor how they typically document plans for the city's review, how they handle older-home surprises once walls open, and whether they have worked in the specific neighborhood where the remodel is happening. Those answers say more about how smoothly a West Palm Beach remodel will go than a generic list of services ever will.",
        ],
      },
    ],
  },
  {
    slug: "home-renovation-royal-palm-beach",
    title: "What Makes a Royal Palm Beach Renovation Different",
    description:
      "How Royal Palm Beach's own Village Building Division, permit documents, and e-permitting portal shape a real kitchen or bathroom renovation timeline.",
    category: "Permits",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    intro:
      "Homeowners searching for help with a home renovation in Royal Palm Beach often land on pages that read the same as every other city's remodeling page, services listed with no mention of who actually reviews the plans or what paperwork Village Hall wants before a hammer swings. Royal Palm Beach runs its own permitting process, separate from the county and from neighboring Wellington, and that affects how a kitchen or bathroom project gets scheduled from the first sketch to the final inspection. Here is what that actually looks like.",
    sections: [
      {
        heading: "Royal Palm Beach is its own Village, and that matters for your renovation",
        paragraphs: [
          "Royal Palm Beach was incorporated in 1959 and is now the 10th largest city in Palm Beach County, with roughly 40,000 residents. That incorporated status means the Village runs its own municipal government and its own services, including its own Building Division, rather than relying on the county's building department the way an unincorporated neighborhood might.",
          "Practically, that means a renovation permit here is reviewed by Village staff under the Village's own rules and forms, not by the Palm Beach County building department and not by Wellington's. If a contractor's experience is mostly with county permits or a different city's process, they will still need to learn Royal Palm Beach's specific requirements before a permit gets issued, which is worth asking about up front.",
        ],
      },
      {
        heading: "Permits and the documents Village Hall requires",
        paragraphs: [
          "Most kitchen and bathroom renovations that involve moving walls, adding square footage, or otherwise changing the structure fall under the Village's Remodel/Addition permit. That application calls for the permit application itself, two sets of plans, a current survey, product approvals for the materials being installed, setbacks shown on the survey, energy calculations, truss plans where applicable, and zoning approval.",
          "A straightforward interior remodel that does not touch the footprint has its own, lighter paperwork trail. The Village's Resident Permit Form Finder lists a Floor Plan or Perimeter drawing, a Design Plan, and Product Approvals, often called NOAs, as the forms needed for that permit type.",
          "The common thread across both permit types is that the paperwork has to be complete at submission. The Village's rules state that required documentation must be submitted at the time of application for the permit to be accepted for processing, so a partial submission does not hold a place in line while missing items get tracked down.",
        ],
      },
      {
        heading: "What a licensed contractor handles versus what falls on the homeowner",
        paragraphs: [
          "A licensed contractor pulling the permit is typically the one assembling the plan sets, survey, product approvals, and energy calculations, and coordinating with the designer or engineer if the project needs one. That is part of why working with a contractor who already has a relationship with the Village's Building Division can keep a project moving instead of stalling at the submission counter.",
          "Homeowners who plan to do some or all of the work themselves have an additional requirement. Any Owner/Builder permit in Royal Palm Beach must be accompanied by a notarized Owner/Builder Affidavit, and that affidavit has to be part of the application package from the start, not added later. It is worth knowing this before deciding to self-perform work, since it changes both the paperwork and the liability that sits with the homeowner rather than a licensed contractor.",
        ],
      },
      {
        heading: "Kitchen and bathroom renovation considerations in Royal Palm Beach",
        paragraphs: [
          "Kitchen and bathroom projects here almost always need product approvals, or NOAs, documenting that windows, doors, and other exterior-rated products meet Florida Building Code wind and impact standards for this part of the coast. If a kitchen remodel includes a new window over the sink or a bathroom addition adds an exterior door, those product approvals have to be part of the permit package, not an afterthought.",
          "Bathroom remodels that rework the shower or tub area also involve waterproofing and plumbing changes that typically require their own inspections during construction, separate from the final sign-off. Kitchen remodels that relocate the sink, range, or load-bearing walls bring in plumbing, electrical, and sometimes structural review on top of the base Remodel/Addition permit, which is part of why the survey and setback documentation matter even for work that looks purely cosmetic from inside the house.",
        ],
      },
      {
        heading: "A realistic timeline from design to final inspection",
        paragraphs: [
          "Before any permit application goes in, the design phase has to produce the plans, survey, and energy calculations the Village requires, which means finalizing the layout and material selections earlier in the process than many homeowners expect. Rushing this stage is one of the more common reasons a permit application comes back with corrections instead of an approval.",
          "Once the application is submitted complete, it goes through Village review before a permit is issued, and only after that does demolition and construction begin. Inspections are scheduled at set points as the work progresses, electrical, plumbing, framing where applicable, and a final inspection that closes out the permit. How long all of that takes depends on the scope of the project and how quickly corrections, if any, get resolved, so it is worth asking a contractor for a timeline based on your specific project rather than a general estimate.",
        ],
      },
      {
        heading: "Choosing a remodeler who already works with the Village's system",
        paragraphs: [
          "Royal Palm Beach, like many Florida municipalities, has moved toward handling permit applications and inspections through an online system rather than paper-only submissions at the counter. A contractor who regularly files through that system and knows what the Village's reviewers expect to see on a survey or a set of plans tends to avoid the back-and-forth that slows down less experienced applicants.",
          "When vetting a remodeler for a Royal Palm Beach project, it is reasonable to ask directly how many permits they have pulled through the Village's Building Division, not just Palm Beach County generally, and whether they are familiar with the specific document list for a Remodel/Addition permit versus an interior remodel. A contractor who can answer that clearly is signaling that they understand the Village is its own jurisdiction, not just another line on a service area list.",
        ],
      },
    ],
  },
  {
    slug: "before-and-after-home-renovations-palm-beach-gardens",
    title: "Before and After Renovations in Palm Beach Gardens",
    description:
      "A walkthrough of what real permitted kitchen, bathroom, and whole-home transformations in Palm Beach Gardens actually involve, start to finish.",
    category: "Planning",
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-20",
    intro:
      "Before-and-after photos are the easy part to look at, but they skip over everything that actually happened between the old kitchen and the new one. In Palm Beach Gardens, that gap includes design decisions, a trip through city permitting, and in many neighborhoods a separate approval from an architectural review board. Here is what the full process looks like, from the outdated space in the first photo to the one that gets shared at the end.",
    sections: [
      {
        heading: "What counts as a before-and-after renovation here",
        paragraphs: [
          "A true before-and-after is not just new paint and a different light fixture. In Palm Beach Gardens, the projects that produce a dramatic transformation usually involve some combination of removing or relocating walls, reworking the kitchen layout around the appliances and island, re-tiling or replacing a bathroom from the studs out, or touching the structure and systems enough that the house genuinely functions differently afterward.",
          "That distinction matters because it is also the line that determines whether a permit is required. A cosmetic refresh, like swapping countertops without moving plumbing, is a different animal from a gut renovation that reconfigures space. Most of the transformations homeowners are chasing when they search for before-and-after inspiration fall into the second category, which means the process below applies.",
        ],
      },
      {
        heading: "Kitchen, bathroom, and whole-home examples",
        paragraphs: [
          "A typical kitchen transformation in this area starts with a closed-off, dated layout, often with a peninsula or a wall separating the kitchen from a family room, and ends with an open layout centered on an island, updated cabinetry, and a different lighting plan. The visual change is dramatic, but it almost always starts with a wall coming down, which is structural work and triggers both design and permitting steps before any demolition happens.",
          "A bathroom before-and-after commonly involves replacing an old tub-and-tile combination with a curbless or low-threshold shower, reworking the vanity footprint, and redoing waterproofing underneath the new tile. The photos show surfaces and fixtures, but the work that makes the after photo hold up over time happens behind the tile, where the waterproofing membrane and slope go.",
          "A whole-home renovation ties these together, often room by room, and may include opening the floor plan, redoing flooring throughout, and updating the exterior enough to change curb appeal. These projects take the longest and involve the most coordination between the design phase, permitting, and construction, simply because more systems and more rooms are affected at once.",
        ],
      },
      {
        heading: "The process behind every transformation",
        paragraphs: [
          "Every one of these projects starts with design, even when the homeowner is eager to get to construction. That means finalizing the layout, selecting materials, and producing drawings detailed enough to submit for a permit. Skipping or rushing this step is the most common reason a project stalls later, because the permit reviewer or the contractor finds a gap that has to be resolved mid-project instead of on paper.",
          "Once the design is set, the project moves into permitting, and only after the permit is issued does demolition and construction actually begin. Inspections happen at set points along the way, tied to the trades involved, framing, electrical, plumbing, and a final inspection before the project is considered closed out. The before-and-after photo only exists because every one of those steps happened in order.",
        ],
      },
      {
        heading: "Permits and ARB approval before work starts",
        paragraphs: [
          "The City of Palm Beach Gardens requires a building permit for most construction, remodeling, or repair work. That requirement exists so that a renovation meets current Florida Building Code standards, which in this part of the state means construction built to hold up under hurricane wind loads and flood exposure, not just a cosmetic inspection. A kitchen remodel that moves walls or relocates plumbing, or a bathroom remodel that touches the shower pan and waterproofing, falls squarely under this requirement.",
          "Permits for renovation and addition projects in Palm Beach Gardens are reviewed and issued through the city's Building Division, located at 10500 North Military Trail. That is the office to contact or visit when you are ready to confirm what your specific project needs before signing a contract or starting demolition.",
          "Many homes in Palm Beach Gardens sit within a gated community or planned development with its own architectural review board, and that approval is separate from the city permit. An ARB typically reviews exterior changes, and sometimes certain interior work depending on the community's governing documents, before the city permit process even begins. If your home falls under an ARB, build that approval timeline into your schedule rather than assuming the city permit is the only box to check.",
        ],
      },
      {
        heading: "What makes the biggest visual difference",
        paragraphs: [
          "Layout changes tend to produce the most dramatic before-and-after contrast, because removing a wall or reworking traffic flow changes how a room feels in a way surface finishes alone cannot match. Natural light is a close second: enlarging an opening, changing a window, or simply removing visual barriers between rooms lets existing light reach spaces that used to feel closed off.",
          "Surfaces still matter, and countertops, flooring, and cabinetry finish are what most people notice first in a photo. But the projects that look transformed rather than just refreshed are almost always the ones where the layout or the light changed first, with the surfaces finishing the job.",
        ],
      },
      {
        heading: "Planning your own before-and-after project",
        paragraphs: [
          "If you are starting to plan a renovation in Palm Beach Gardens, begin with the design and a realistic look at what your layout needs to change, then confirm with the city Building Division what permits your scope will require and check whether your community has an ARB process to account for. Getting those two things settled early is what keeps a project moving instead of stalling once walls are already open.",
          "The before-and-after photo is the reward at the end, but it is really a record of design decisions made correctly up front, a permit process followed in the right order, and construction that matched the drawings. Plan for those three things and the transformation takes care of itself.",
        ],
      },
    ],
  },
  {
    slug: "vetting-a-high-end-remodeling-contractor-palm-beach-county",
    title: "Vetting a High-End Remodeling Contractor in PBC",
    description:
      "How to verify a Florida contractor's license and insurance, understand the Notice of Commencement, and spot red flags in a luxury remodel bid.",
    category: "Permits",
    publishedAt: "2026-11-13",
    updatedAt: "2026-11-13",
    intro:
      "If you are putting together a high-end kitchen, bathroom, or whole-home renovation in Palm Beach County, the budget at stake makes due diligence worth the extra hour it takes. The marketing on a contractor's website will not tell you whether their license is active, whether they carry the insurance they claim, or whether their paperwork will hold up if something goes wrong. This guide walks through how to check those things yourself, and what the paperwork around a large remodel is supposed to look like.",
    sections: [
      {
        heading: "What \"high-end\" actually means in a remodeling contractor",
        paragraphs: [
          "A lot of companies use the word luxury or high-end to describe a price point rather than a way of working. What should actually set a high-end contractor apart is how the project is run: tighter coordination between design and construction, more detailed drawings before demolition starts, finish-level materials that are specified and ordered correctly the first time, and a crew that can execute custom cabinetry, natural stone, or complex tile work without it becoming a learning exercise on your job.",
          "None of that shows up in a sales pitch. It shows up in the proposal itself, how detailed the scope of work is, how the allowances are written, and how the contractor talks about sequencing a project in a place like Boca Raton where permitting, HOA review, and finish lead times all have to line up.",
        ],
      },
      {
        heading: "Verify the license and insurance before the conversation goes any further",
        paragraphs: [
          "Florida law requires construction work to be performed by licensed contractors. There is a narrow owner/builder exemption, but it still requires the homeowner to personally perform or supervise the work themselves, it is not a loophole that lets an unlicensed crew do the job under your name. Any contractor proposing a large remodel should hold an active Florida license appropriate to the scope of work, and you should confirm that directly rather than taking a license number at face value.",
          "The same goes for insurance. Ask for a certificate of general liability coverage and workers compensation coverage, and ask that it name you or the project address, not just a generic form pulled from a file. A contractor who hesitates to provide this, or who says it will come later, is telling you something about how the rest of the project will go.",
          "This step costs you almost nothing and takes a few minutes. It is also the single easiest way to filter out a contractor who is not equipped to carry a high-end budget through to completion.",
        ],
      },
      {
        heading: "Permits and the Notice of Commencement",
        paragraphs: [
          "A large kitchen, bathroom, or whole-home remodel in Palm Beach County is going to involve a building permit, and likely separate trade permits for electrical, plumbing, and mechanical work depending on scope. A high-end contractor should be able to explain which permits your specific project needs before the contract is signed, not figure it out after demolition has started.",
          "One document homeowners often miss entirely is the Notice of Commencement. In Palm Beach County, a Notice of Commencement must be recorded with the Clerk of the Circuit Court before the first inspection takes place on any permit valued over 5,000 dollars, which covers essentially every meaningful kitchen or bathroom remodel and certainly any full renovation. This is not paperwork your contractor can quietly handle for you after the fact. It protects your position as the owner, and skipping it or filing it late can stall your very first inspection.",
          "Ask early in the process who is responsible for recording the Notice of Commencement, when it will happen relative to permit issuance, and ask to see a copy once it is filed. A contractor used to working on larger projects will already have this built into their process and will not need to be reminded twice.",
        ],
      },
      {
        heading: "Questions to ask before you sign",
        paragraphs: [
          "Beyond license and insurance, ask what the estimate actually includes. A serious high-end estimate should spell out material allowances by category rather than a single lump sum, note what is excluded, and state who pulls which permits. Ask how change orders are priced and documented, since a finish-heavy remodel almost always involves some adjustments along the way, and you want that process in writing before it happens rather than negotiated in the moment.",
          "Ask who will actually be on site day to day, whether that is the same person named in the proposal, and how often you should expect updates. Ask about the payment schedule and whether draws are tied to completed phases of work rather than a calendar. And ask to see the Notice of Commencement timeline and permit numbers once they are issued, so you have a paper trail tied to your address, not just a verbal assurance that everything is handled.",
        ],
      },
      {
        heading: "Red flags in a bid or proposal",
        paragraphs: [
          "A few patterns are worth taking seriously. A bid that is unusually vague about material allowances, especially on cabinetry, countertops, or tile, often means the real cost gets discovered later through change orders. A contractor who wants a large deposit well beyond what covers initial material ordering, or who pushes to start work before permits are pulled, is asking you to accept risk that should sit with them.",
          "Be cautious of a proposal that does not mention who files the Notice of Commencement or which permits the project requires, since that usually means it has not been thought through yet rather than that it does not apply. And be skeptical of anyone who discourages you from calling the county to confirm their license or insurance. A contractor confident in their standing has no reason to discourage that call.",
        ],
      },
      {
        heading: "What a trustworthy project looks like from contract to walkthrough",
        paragraphs: [
          "A well-run high-end remodel has a contract with a detailed scope and allowances, a recorded Notice of Commencement on file before the first inspection, permits pulled under the contractor's license for the appropriate trades, and a payment schedule tied to completed milestones rather than the calendar. Inspections happen at the points the building department requires, and you get copies of the paperwork as it is generated rather than having to ask for it after the fact.",
          "But a project run this way gives you a clear paper trail and a way to hold the work to what was agreed, which is what a high-end budget is actually paying for.",
        ],
      },
    ],
  },
  {
    slug: "full-home-renovation-palm-beach-gardens-guide",
    title: "Planning a Full Home Renovation in Palm Beach Gardens",
    description:
      "A Palm Beach Gardens homeowner's guide to full home renovation scope, permits, gas and vegetation removal add-ons, and the Notice of Commencement.",
    category: "Permits",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-05",
    intro:
      "A full home renovation in Palm Beach Gardens touches more than cabinets and tile. Once a project moves past one room and starts changing structure, systems, or the roofline, the city treats it differently than a cosmetic update, with its own paperwork and sequencing. Here is what that actually looks like, using the Building Division's own requirements rather than generic national advice.",
    sections: [
      {
        heading: "What makes a renovation \"full\" rather than a single-room remodel",
        paragraphs: [
          "A single-room remodel usually means new finishes inside an existing footprint: cabinets, counters, flooring, maybe a reconfigured layout within the same walls. A full or whole-home renovation is broader. It typically touches multiple rooms at once and often includes work on electrical, plumbing, HVAC, structural framing, windows, or the roof, sometimes alongside an addition.",
          "That distinction matters because the scope of work drives the scope of permitting. A kitchen refresh might need one building permit. A whole-home job can involve several permits running in parallel, plus separate trade permits for electrical, plumbing, and mechanical work, all tied back to the same address and the same general contractor of record.",
        ],
      },
      {
        heading: "The Palm Beach Gardens permit process",
        paragraphs: [
          "The City of Palm Beach Gardens requires a building permit for most construction, remodeling, or repair work, and that applies to full home renovations just as it does to additions. The Building Division, located at 10500 N Military Trail, is where applications, plan review, and inspections are handled for projects inside city limits.",
          "For a renovation of any real size, expect to submit plans and supporting documents for review before work starts, then schedule inspections at defined points as construction proceeds. The exact checklist of required documents depends on what the project includes, which is why it is worth asking your contractor to walk through the city's residential renovation checklist line by line before you sign anything, rather than assuming one permit covers everything.",
        ],
      },
      {
        heading: "Permits you may not expect: gas, vegetation removal, and the Notice of Commencement",
        paragraphs: [
          "This is where a lot of full-gut projects get tripped up. On the city's own residential addition and renovation checklist, gas work and vegetation removal are each called out as needing their own separate permit application, not just the main building permit. If your renovation includes a new gas line for a range or tankless water heater, or if trees and significant landscaping need to come out to make room for construction, plan on filing for those separately and building the extra review time into your schedule.",
          "The other document homeowners often miss is the Notice of Commencement. Florida law requires that for a direct contract for improvements greater than 2,500 dollars, the owner must file a certified copy of the recorded Notice of Commencement, or a notarized statement that it was filed, before the first inspection takes place. Palm Beach Gardens asks for that certified copy to be filed with the city before permitted work proceeds. Skipping it does not just risk a paperwork headache, it can stall your very first inspection and push the whole timeline back.",
        ],
      },
      {
        heading: "Why these permits exist in the first place",
        paragraphs: [
          "It is reasonable for a homeowner to wonder why a bathroom gut job or a whole-house renovation needs this much review. The city's own explanation is straightforward: building permits exist so construction complies with the Florida Building Code and protects against hazards such as hurricanes and flooding, which are not abstract risks in Palm Beach Gardens, they are the conditions the code is written around.",
          "Wind load requirements, impact-rated openings, and flood-resistant construction details are not add-ons a contractor can skip to save time. They are the baseline the plans are reviewed against, and they are a large part of why structural, electrical, and plumbing changes in a full renovation each get their own look from the Building Division rather than being waved through with a single sign-off.",
        ],
      },
      {
        heading: "How a contractor sequences design, permits, and construction",
        paragraphs: [
          "A well-run full home renovation moves in a deliberate order. Design and engineering come first, since plans have to be complete enough to submit for review. Permit applications and any required trade or specialty permits, including gas and vegetation removal where they apply, get filed next, and that review period needs to be built into the project timeline rather than treated as a formality.",
          "Only once permits are issued does construction typically begin, with inspections scheduled at the stages the permit requires, demolition, rough framing, rough electrical and plumbing, insulation, and final. Treating permitting as step one instead of an afterthought is usually what separates a renovation that stays on schedule from one that gets stopped mid-demolition because an inspection was never scheduled or a Notice of Commencement was never filed.",
        ],
      },
      {
        heading: "Questions worth asking before you sign a full-home contract",
        paragraphs: [
          "Before committing to a whole-home renovation contract, ask who is pulling the permits and whether that includes the separate applications for gas and vegetation removal if your project needs them. Ask who is responsible for filing the Notice of Commencement and confirming it is recorded before the first inspection, since that responsibility is ultimately the owner's under Florida law even when a contractor handles the paperwork.",
          "It also helps to ask what happens if work starts before a permit is issued. Unpermitted work discovered later can mean stop-work orders, retroactive permitting, and inspections on work that is already closed up, which usually costs more time and money than waiting for approval in the first place. A contractor who is comfortable walking you through the Building Division's process, rather than brushing past it, is generally a good sign for how the rest of the project will go.",
        ],
      },
    ],
  },
];

export const blogPosts: BlogPost[] = BLOG_POSTS as BlogPost[];
