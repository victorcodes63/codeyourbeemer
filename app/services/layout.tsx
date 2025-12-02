import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | CodeYourBeemer",
  description:
    "ECU/TCU Performance Tuning, Diagnostics & Coding, OEM & Performance Parts Importation, Maintenance, and Custom Builds for BMW, Audi, Mercedes, and VW.",
  openGraph: {
    title: "Services | CodeYourBeemer",
    description:
      "ECU/TCU Performance Tuning, Diagnostics & Coding, OEM & Performance Parts Importation, Maintenance, and Custom Builds.",
    type: "website",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

