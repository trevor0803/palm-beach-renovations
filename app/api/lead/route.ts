import { NextResponse } from "next/server";
import { upsertContact, createContactNote, ensureNewLeadOpportunity } from "@/lib/ghl";
import { sendCapiEvent } from "@/lib/capi";

export const dynamic = "force-dynamic";

// Creates/updates the contact in GHL (Private Integration token) and fires a
// server-side Meta Lead event deduped with the browser pixel via eventId.
// GHL workflows (notifications, SMS follow-up) trigger off the tags below.

// "What are you looking to remodel?" contact field (same one the Facebook 12.1 form fills).
const SERVICE_FIELD_ID = process.env.GHL_SERVICE_FIELD_ID || "530zcyeT4rR6roNNIA0o";
// Only these form tags are kept; every other form gets just website-lead + service tags.
const KEPT_FORM_TAGS = ["kitchen estimate", "bathroom estimate"];

function serviceTags(projectType: string) {
  return [
    ...(/kitchen/i.test(projectType) ? ["kitchen"] : []),
    ...(/bath/i.test(projectType) ? ["bathroom"] : []),
  ];
}

export async function POST(req: Request) {
  try {
    if (!process.env.GHL_API_TOKEN || !process.env.GHL_LOCATION_ID) {
      return NextResponse.json({ error: "GHL not configured for this site" }, { status: 500 });
    }
    const {
      firstName = "",
      lastName = "",
      phone,
      email,
      city = "",
      zip = "",
      projectType = "",
      message = "",
      source = "meta-funnel",
      tag,
      eventId,
      fbp,
      fbc,
      company, // honeypot — real users never fill this
    } = await req.json();

    // Silently accept-and-drop bots so they don't retry.
    if (company) { console.log("[lead] DROPPED by honeypot", { company, source }); return NextResponse.json({ ok: true }); }

    if (!phone && !email) {
      return NextResponse.json({ error: "Phone or email required" }, { status: 400 });
    }

    const contact = await upsertContact({
      firstName: firstName || "Website",
      lastName: lastName || "Lead",
      phone,
      email,
      city,
      postalCode: zip,
      tags: ["website-lead", ...serviceTags(String(projectType)), ...(KEPT_FORM_TAGS.includes(tag) ? [tag] : [])],
      source,
      customFields: projectType ? [{ id: SERVICE_FIELD_ID, field_value: String(projectType) }] : [],
    });
    console.log("[lead] UPSERT ok", { contactId: contact.id, source, tag, loc: (process.env.GHL_LOCATION_ID || "").slice(-6) });

    // New card in the Kitchen + Bath pipeline at New Lead; existing cards are never moved (never blocks the lead)
    if (contact.id) {
      try {
        const oppId = await ensureNewLeadOpportunity(contact.id, `${projectType || "Estimate request"} - ${`${firstName} ${lastName}`.trim() || "Website Lead"}`);
        console.log("[lead] OPPORTUNITY ok", { contactId: contact.id, oppId });
      } catch (e) {
        console.error("[lead] OPPORTUNITY failed", (e as Error).message);
      }
    }

    // Project details → a clean, readable note on the contact
    const noteLines = [
      projectType ? `Project type: ${projectType}` : "",
      city ? `City: ${city}${zip ? ` ${zip}` : ""}` : zip ? `Zip: ${zip}` : "",
      message ? `Details: ${message}` : "",
    ].filter(Boolean);
    if (noteLines.length && contact.id) {
      createContactNote(contact.id, `📋 Free estimate request:\n${noteLines.map((l) => `• ${l}`).join("\n")}`).catch(
        () => {} // never block the lead
      );
    }

    await sendCapiEvent("Lead", {
      eventId,
      email,
      phone,
      firstName,
      lastName,
      city,
      zip,
      fbp,
      fbc,
      sourceUrl: req.headers.get("referer") || "",
      ip: req.headers.get("x-forwarded-for")?.split(",")[0] || "",
      userAgent: req.headers.get("user-agent") || "",
    });

    return NextResponse.json({ ok: true, contactId: contact.id });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}

// Config health check (no secrets) — visit /api/lead in a browser to verify env vars.
export async function GET() {
  return NextResponse.json({
    ghlToken: Boolean(process.env.GHL_API_TOKEN),
    ghlLocationId: Boolean(process.env.GHL_LOCATION_ID),
    metaPixelId: Boolean(process.env.META_PIXEL_ID),
    metaCapiToken: Boolean(process.env.META_CAPI_TOKEN),
    browserPixelId: Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID),
    testEventCode: Boolean(process.env.META_TEST_EVENT_CODE),
  });
}
