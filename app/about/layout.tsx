import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | CodeYourBeemer",
  description: "Learn about our engineering excellence and passion for German automotive performance.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

