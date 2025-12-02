"use client";

import { useEffect } from "react";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "AutomotiveRepair",
  name: "CodeYourBeemer",
  description:
    "Premium automotive performance tuning, ECU/TCU tuning, diagnostics, coding, and premium parts for BMW, Audi, Mercedes, and VW in Nairobi, Kenya.",
  url: "https://codeyourbeemer.com", // Update with your actual domain
  logo: "https://codeyourbeemer.com/logos/cyb_logo.png", // Update with your actual domain
  address: {
    "@type": "PostalAddress",
    streetAddress: "ICD Rd",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -1.3358165,
    longitude: 36.8754707,
  },
  telephone: "+254113366384",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "16:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:30",
      closes: "13:30",
    },
  ],
  priceRange: "$$",
  areaServed: {
    "@type": "Country",
    name: "Kenya",
  },
  sameAs: [
    "https://instagram.com/codeyourbeemer", // Update with actual social media links
  ],
};

export default function StructuredDataScript() {
  useEffect(() => {
    // Remove existing script if it exists
    const existingScript = document.getElementById("structured-data");
    if (existingScript) {
      existingScript.remove();
    }

    // Create and append new script
    const script = document.createElement("script");
    script.id = "structured-data";
    script.type = "application/ld+json";
    script.text = JSON.stringify(organizationSchema);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("structured-data");
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, []);

  return null;
}
