import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | CodeYourBeemer",
  description: "Privacy Policy for CodeYourBeemer - How we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-40 min-h-screen bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl sm:text-6xl font-black tracking-[-0.02em] mb-6 text-pearl-white">
          Privacy Policy
        </h1>
        <p className="text-metallic-silver mb-12 text-lg">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">1. Introduction</h2>
            <p className="text-metallic-silver leading-relaxed">
              CodeYourBeemer (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit 
              our website or use our services.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">2. Information We Collect</h2>
            <p className="text-metallic-silver leading-relaxed mb-4">
              We may collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside text-metallic-silver space-y-2 ml-4">
              <li>Name and contact information (email, phone number)</li>
              <li>Vehicle information (make, model, year)</li>
              <li>Service inquiries and booking requests</li>
              <li>Any other information you choose to provide</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">3. How We Use Your Information</h2>
            <p className="text-metallic-silver leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-metallic-silver space-y-2 ml-4">
              <li>Provide, maintain, and improve our services</li>
              <li>Process and respond to your inquiries and requests</li>
              <li>Communicate with you about our services</li>
              <li>Send you technical notices and support messages</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">4. Information Sharing</h2>
            <p className="text-metallic-silver leading-relaxed">
              We do not sell, trade, or rent your personal information to third parties. We may share your information 
              only in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-metallic-silver space-y-2 ml-4 mt-4">
              <li>With your consent</li>
              <li>To comply with legal obligations</li>
              <li>To protect our rights and safety</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">5. Data Security</h2>
            <p className="text-metallic-silver leading-relaxed">
              We implement appropriate technical and organizational measures to protect your personal information against 
              unauthorized access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">6. Your Rights</h2>
            <p className="text-metallic-silver leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-metallic-silver space-y-2 ml-4">
              <li>Access and receive a copy of your personal information</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to processing of your personal information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-pearl-white mb-4">7. Contact Us</h2>
            <p className="text-metallic-silver leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at:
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

