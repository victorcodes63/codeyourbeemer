import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | CodeYourBeemer",
  description: "Terms of Service for CodeYourBeemer - The terms and conditions governing your use of our services.",
};

export default function TermsOfServicePage() {
  return (
    <div className="pt-32 pb-40 min-h-screen bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl sm:text-6xl font-black tracking-[-0.02em] mb-6 text-pearl-white">
          Terms of Service
        </h1>
        <p className="text-metallic-silver mb-12 text-lg">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">1. Acceptance of Terms</h2>
            <p className="text-metallic-silver leading-relaxed">
              By accessing and using the CodeYourBeemer website and services, you accept and agree to be bound by the 
              terms and provision of this agreement. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">2. Services</h2>
            <p className="text-metallic-silver leading-relaxed">
              CodeYourBeemer provides automotive performance tuning, ECU/TCU tuning, diagnostics, coding, and related 
              services for BMW, Audi, Mercedes, and VW vehicles. All services are subject to availability and 
              applicable terms and conditions.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">3. Booking and Appointments</h2>
            <p className="text-metallic-silver leading-relaxed mb-4">
              When booking services:
            </p>
            <ul className="list-disc list-inside text-metallic-silver space-y-2 ml-4">
              <li>Appointments are subject to availability</li>
              <li>We reserve the right to reschedule or cancel appointments with reasonable notice</li>
              <li>Cancellations must be made at least 24 hours in advance</li>
              <li>Late cancellations may be subject to fees</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">4. Vehicle Information</h2>
            <p className="text-metallic-silver leading-relaxed">
              You are responsible for providing accurate information about your vehicle. Incorrect information may 
              result in delays or additional charges. We are not liable for any issues arising from inaccurate 
              vehicle information provided by you.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">5. Payment Terms</h2>
            <p className="text-metallic-silver leading-relaxed mb-4">
              Payment terms:
            </p>
            <ul className="list-disc list-inside text-metallic-silver space-y-2 ml-4">
              <li>Payment is due upon completion of services unless otherwise agreed</li>
              <li>We accept cash and approved payment methods</li>
              <li>Prices are subject to change without notice</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">6. Warranty and Liability</h2>
            <p className="text-metallic-silver leading-relaxed">
              While we strive to provide high-quality services, we cannot guarantee specific performance outcomes. 
              Our liability is limited to the cost of services provided. We are not responsible for any indirect, 
              incidental, or consequential damages.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">7. Intellectual Property</h2>
            <p className="text-metallic-silver leading-relaxed">
              All content on this website, including text, graphics, logos, and images, is the property of 
              CodeYourBeemer and is protected by copyright and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">8. Modifications</h2>
            <p className="text-metallic-silver leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon 
              posting. Your continued use of our services constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">9. Contact Information</h2>
            <p className="text-metallic-silver leading-relaxed">
              For questions about these Terms of Service, please contact us:
            </p>
            <div className="mt-4 p-6 bg-graphite-grey/30 rounded-xl border border-metallic-silver/20">
              <p className="text-metallic-silver">
                <strong className="text-pearl-white">CodeYourBeemer (KENYA)</strong><br />
                ICD Rd, Nairobi, Kenya<br />
                Phone: +254 113 366384<br />
                Email: info@codeyourbeemer.com
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

