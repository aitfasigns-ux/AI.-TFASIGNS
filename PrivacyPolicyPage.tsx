
import React from 'react';
import { SiteContent } from './types';

interface PrivacyPolicyPageProps {
  content: SiteContent;
}

const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ content }) => {
  return (
    <div className="bg-white min-h-screen">
      <header className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter text-slate-900">Privacy Policy</h1>
          <p className="text-gray-500 font-medium uppercase tracking-widest text-xs">Last Updated: {new Date().toLocaleDateString()}</p>
        </div>
      </header>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="prose prose-slate lg:prose-lg">
            <h2 className="text-2xl font-black mb-6">1. Introduction</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              At TFA Signs Chicago, we respect your privacy and are committed to protecting any personal information you share with us. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit our website or interact with our services.
            </p>

            <h2 className="text-2xl font-black mb-6">2. Information We Collect</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We collect information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-8 space-y-2">
              <li>Fill out our "Free Quote" or "Contact" forms.</li>
              <li>Communicate with our AI Sign Consultant.</li>
              <li>Contact us via phone or email for project inquiries.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-8">
              This information may include your name, email address, phone number, business name, and details about your specific signage project.
            </p>

            <h2 className="text-2xl font-black mb-6">3. How We Use Your Information</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use the collected information to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-8 space-y-2">
              <li>Provide accurate quotes and consultations for custom signage.</li>
              <li>Improve our website and customer service experience.</li>
              <li>Communicate with you regarding your project status.</li>
              <li>Comply with legal and regulatory requirements in the State of Illinois.</li>
            </ul>

            <h2 className="text-2xl font-black mb-6">4. Data Security</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              We implement industry-standard security measures to maintain the safety of your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-2xl font-black mb-6">5. Third-Party Sharing</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted third parties who assist us in operating our website or conducting our business, so long as those parties agree to keep this information confidential.
            </p>

            <h2 className="text-2xl font-black mb-6">6. Contact Us</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              If you have any questions regarding this privacy policy, you may contact us using the information below:
            </p>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <p className="font-bold text-slate-900">{content.address}</p>
              <p className="text-slate-600">{content.contactPhone}</p>
              <p className="text-slate-600">{content.contactEmail}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;
