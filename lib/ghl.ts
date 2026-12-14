// Server-side GoHighLevel v2 API helpers.
// Auth: Private Integration token (Settings → Private Integrations in the
// PBR sub-account). Set GHL_API_TOKEN + GHL_LOCATION_ID in Vercel env vars.

const BASE = "https://services.leadconnectorhq.com";

function headers() {
  return {
    Authorization: `Bearer ${process.env.GHL_API_TOKEN}`,
    Version: "2021-07-28",
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

export async function upsertContact({
  firstName,
  lastName,
  phone,
  email,
  tags = [],
  source,
  city,
  postalCode,
  customFields,
}: {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  tags?: string[];
  source?: string;
  city?: string;
  postalCode?: string;
  customFields?: { id: string; field_value: string }[];
}) {
  const res = await fetch(`${BASE}/contacts/upsert`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({
      locationId: process.env.GHL_LOCATION_ID,
      firstName,
      lastName,
      phone,
      email,
      tags,
      ...(city ? { city } : {}),
      ...(postalCode ? { postalCode } : {}),
      ...(source ? { source } : {}),
      ...(customFields?.length ? { customFields } : {}),
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`GHL upsert ${res.status}: ${JSON.stringify(data).slice(0, 200)}`);
  return data.contact || data;
}

// ---- Opportunity: Kitchen + Bath pipeline, "New Lead" stage ----
// Looked up by name (override with GHL_PIPELINE_ID + GHL_NEW_LEAD_STAGE_ID) and cached per server instance.
// The site never moves an existing card: staff move cards by hand, and moving a card
// out of New Lead stops the SMS follow-up in GHL.
type GhlStage = { id: string; name: string };
let stageCache: { pipelineId: string; stageId: string } | null = null;

async function newLeadStage() {
  if (stageCache) return stageCache;
  const res = await fetch(`${BASE}/opportunities/pipelines?locationId=${process.env.GHL_LOCATION_ID}`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(`GHL pipelines ${res.status}: ${JSON.stringify(data).slice(0, 200)}`);
  const pipelines: { id: string; name: string; stages: GhlStage[] }[] = data.pipelines || [];
  const forced = process.env.GHL_PIPELINE_ID ? pipelines.find((p) => p.id === process.env.GHL_PIPELINE_ID) : undefined;
  const pipe = forced || pipelines.find((p) => /kitchen/i.test(p.name) && /bath/i.test(p.name));
  if (!pipe) throw new Error(`GHL pipeline not found. Pipelines: ${pipelines.map((p) => p.name).join(", ")}`);
  const stage = pipe.stages.find((s) => s.id === process.env.GHL_NEW_LEAD_STAGE_ID) || pipe.stages.find((s) => /new\s*lead/i.test(s.name));
  if (!stage) throw new Error(`GHL stage not found in "${pipe.name}". Stages: ${pipe.stages.map((s) => s.name).join(", ")}`);
  stageCache = { pipelineId: pipe.id, stageId: stage.id };
  return stageCache;
}

// Creates the opportunity at New Lead only if the contact has no Kitchen + Bath card yet.
// An existing card is left exactly where it is.
export async function ensureNewLeadOpportunity(contactId: string, name: string) {
  const loc = process.env.GHL_LOCATION_ID;
  const { pipelineId, stageId } = await newLeadStage();
  const found = await fetch(`${BASE}/opportunities/search?location_id=${loc}&contact_id=${contactId}&pipeline_id=${pipelineId}`, { headers: headers() });
  const list = found.ok ? ((await found.json()).opportunities as { id: string }[]) || [] : [];
  if (list.length) return list[0].id;
  const res = await fetch(`${BASE}/opportunities/`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ pipelineId, locationId: loc, name, pipelineStageId: stageId, status: "open", contactId }),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`GHL opportunity create ${res.status}: ${JSON.stringify(out).slice(0, 200)}`);
  return (out.opportunity || out).id as string;
}

export async function createContactNote(contactId: string, body: string) {
  const res = await fetch(`${BASE}/contacts/${contactId}/notes`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ body }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(`GHL note ${res.status}: ${JSON.stringify(data).slice(0, 200)}`);
  }
  return res.json();
}
