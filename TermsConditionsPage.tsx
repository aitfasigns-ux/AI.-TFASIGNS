
import React from 'react';
import { SiteContent } from './types';

interface TermsConditionsPageProps {
  content: SiteContent;
}

const TermsConditionsPage: React.FC<TermsConditionsPageProps> = ({ content }) => {
  return (
    <div className="bg-white min-h-screen">
      <header className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter text-slate-900">Terms and Conditions</h1>
          <p className="text-gray-500 font-medium uppercase tracking-widest text-xs">Last Updated: {new Date().toLocaleDateString()}</p>
        </div>
      </header>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="prose prose-slate lg:prose-lg">
            <h2 className="text-2xl font-black mb-6">1. Agreement to Terms</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              By accessing the website of TFA Signs (www.tfasigns.com), you agree to be bound by these terms and conditions. These terms apply to all visitors, users, and clients of our custom sign fabrication and installation services.
            </p>

            <h2 className="text-2xl font-black mb-6">2. Intellectual Property</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              All designs, photographs, graphics, and text on this website are the intellectual property of TFA Signs or its content suppliers and are protected by United States and international copyright laws. Any unauthorized use is strictly prohibited.
            </p>

            <h2 className="text-2xl font-black mb-6">3. Custom Orders & Design</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Regarding custom sign projects:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-8 space-y-2">
              <li>Clients are responsible for providing accurate dimensions and brand guidelines.</li>
              <li>Proof approval is required for all fabrication. TFA Signs is not responsible for errors in approved proofs.</li>
              <li>Colors may vary slightly between digital screens and physical materials (vinyl, paint, acrylic).</li>
            </ul>

            <h2 className="text-20 text-2xl font-black mb-6">4. Permits and Compliance</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              While TFA Signs can assist with the permitting process in the City of Chicago and surrounding suburbs, the ultimate responsibility for ensuring a sign meets local zoning ordinances and building codes rests with the property owner/client unless otherwise specified in writing.
            </p>

            <h2 className="text-2xl font-black mb-6">5. Warranty and Liability</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              TFA Signs warrants its products against manufacturing defects for a period specified in the individual project contract. This warranty does not cover damage caused by extreme weather, vandalism, or unauthorized third-party modifications.
            </p>

            <h2 className="text-2xl font-black mb-6">6. Limitation of Liability</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              TFA Signs shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use of our services or products beyond the original cost of the signage project.
            </p>

            <h2 className="text-2xl font-black mb-6">7. Governing Law</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              These terms are governed by and construed in accordance with the laws of the State of Illinois.
            </p>

            <div className="mt-16 p-8 bg-blue-50 rounded-3xl border border-blue-100">
              <p className="text-sm font-bold text-blue-900 uppercase tracking-widest mb-2">Need Clarification?</p>
              <p className="text-blue-800 leading-relaxed">
                If you have questions about our service terms or a specific project contract, please call us directly at {content.contactPhone}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditionsPage;
