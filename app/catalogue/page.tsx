import CatalogueGrid from "@/components/CatalogueGrid";

export const metadata = {
  title: "Performance Parts Catalogue | CodeYourBeemer",
  description:
    "Browse our premium performance parts catalogue for BMW, Audi, Mercedes, and VW.",
};

export default function CataloguePage() {
  return (
    <div className="pt-24 pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-heading font-bold tracking-tighter mb-6">
            Performance Parts
          </h1>
          <p className="text-xl text-metallic-silver max-w-2xl mx-auto">
            Premium components for maximum performance
          </p>
        </div>
        <CatalogueGrid />
      </div>
    </div>
  );
}

