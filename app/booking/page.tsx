import type { Metadata } from "next";
import Script from "next/script";
import { site } from "@/lib/site";

// GoHighLevel calendar: "PBR Appointment Scheduling" (round robin, Adam / Ryan / Tom).
// Served from GHL's own widget host so it keeps working even if the
// visit.palmbeachreno.com custom domain is down.
const CALENDAR_ID = "V2pmfSaRP2iAPtwl4XYn";
const BOOKING_SRC = `https://api.leadconnectorhq.com/widget/booking/${CALENDAR_ID}`;

export const metadata: Metadata = {
  title: "Book Your In-Home Consultation",
  description:
    "Pick a time for Palm Beach Renovations to visit your home, walk the space with you and prepare a quote for your kitchen or bathroom remodel.",
  alternates: { canonical: `${site.domain}/booking` },
  robots: { index: false, follow: true },
};

export default function BookingPage() {
  return (
    <main className="container pb">
      <header className="page-head">
        <h1>Book Your In-Home Consultation</h1>
        <p>
          Choose a day and time that works for you. Prefer to talk first? Call{" "}
          <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.
        </p>
      </header>

      <iframe
        src={BOOKING_SRC}
        id={`${CALENDAR_ID}_booking`}
        title="Book an appointment with Palm Beach Renovations"
        scrolling="no"
        style={{ width: "100%", minHeight: 900, border: "none", overflow: "hidden" }}
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </main>
  );
}
