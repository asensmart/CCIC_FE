"use client";
import { useEffect } from "react";

import { useReportWebVitals } from "next/web-vitals";

function reportVital({ name, value, rating }) {
  if (!["LCP", "INP", "CLS"].includes(name)) return;
  window.gtag?.("event", "web_vital", {
    metric_name: name, metric_value: value, metric_rating: rating, non_interaction: true,
  });
}

export function trackLead() {
  window.gtag?.("event", "generate_lead", { method: "service_form" });
}

export default function ContactEvents() {
  useReportWebVitals(reportVital);
  useEffect(() => {
    function clicked(event) {
      const href = event.target.closest?.("a")?.href || "";
      const method = href.startsWith("tel:") ? "phone" :
        href.startsWith("https://wa.me/") ? "whatsapp" :
        href.startsWith("mailto:") ? "email" : null;
      if (method) window.gtag?.("event", "contact_click", { method });
    }
    document.addEventListener("click", clicked);
    return () => document.removeEventListener("click", clicked);
  }, []);
  return null;
}
