import ContactForm from "@/components/ContactForm";
import ContactHeader from "@/components/ContactHeader";

export const metadata = {
  title: "Contact & Booking | CodeYourBeemer",
  description: "Get in touch with us for bookings, consultations, and inquiries. Located in Nairobi, Kenya.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-40 min-h-screen bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ContactHeader />
        <ContactForm />
      </div>
    </div>
  );
}

