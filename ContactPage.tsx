
import React from 'react';
import { SiteContent } from './types';

interface ContactPageProps {
  content: SiteContent;
}

const ContactPage: React.FC<ContactPageProps> = ({ content }) => {
  return (
    <div className="bg-white">
      <header className="py-20 bg-gray-50 border-b border-gray-100 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] font-black text-gray-100/50 -z-10 tracking-tighter select-none">TFA</div>
        <div className="container mx-auto px-6 text-center relative">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">{content.contactHeading}</h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">{content.contactSubheading}</p>
        </div>
      </header>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-black mb-8">Chicago Headquarters</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/30">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Visit Us</p>
                      <p className="text-xl font-bold">{content.address}</p>
                      <p className="text-gray-500 text-sm mt-1">Chicago, IL 60625</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-gray-900 flex items-center justify-center text-white">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Call Us</p>
                      <p className="text-xl font-bold">{content.contactPhone}</p>
                      <p className="text-gray-500 text-sm mt-1">Mon - Fri: 8am - 5pm</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Email Us</p>
                      <p className="text-xl font-bold">{content.contactEmail}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-10 bg-gray-900 rounded-[3rem] text-white">
                <h3 className="text-2xl font-black mb-4">Servicing All Chicago Neighborhoods</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">From the Loop to Logan Square, we bring high-quality signage to every corner of the city. We also offer installation services throughout the Chicagoland area.</p>
                <div className="flex flex-wrap gap-2">
                  {content.neighborhoods.slice(0, 10).map(n => (
                    <span key={n} className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{n}</span>
                  ))}
                  <span className="text-[10px] font-bold text-blue-500 uppercase self-center ml-2">+ many more</span>
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-gray-100 rounded-[3.5rem] p-10 md:p-14 shadow-2xl">
               <h3 className="text-3xl font-black mb-10">Send a Message</h3>
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                 <div className="grid md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Full Name</label>
                     <input type="text" className="w-full border-b-2 border-gray-100 focus:border-blue-600 p-4 outline-none transition text-lg font-medium" placeholder="John Doe" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Work Email</label>
                     <input type="email" className="w-full border-b-2 border-gray-100 focus:border-blue-600 p-4 outline-none transition text-lg font-medium" placeholder="john@business.com" />
                   </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Business Name</label>
                    <input type="text" className="w-full border-b-2 border-gray-100 focus:border-blue-600 p-4 outline-none transition text-lg font-medium" placeholder="Your Company Ltd." />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Interest</label>
                    <select className="w-full border-b-2 border-gray-100 focus:border-blue-600 p-4 outline-none transition text-lg font-medium bg-transparent">
                      <option>Illuminated Signs</option>
                      <option>Vehicle Wraps</option>
                      <option>Storefront Graphics</option>
                      <option>Custom Fabrication</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Message</label>
                    <textarea rows={4} className="w-full border-b-2 border-gray-100 focus:border-blue-600 p-4 outline-none transition text-lg font-medium resize-none" placeholder="Tell us about your project..."></textarea>
                 </div>
                 <button type="submit" className="w-full bg-blue-600 hover:bg-gray-900 text-white font-black py-6 rounded-3xl transition-all shadow-xl shadow-blue-500/20 transform active:scale-95 text-xl uppercase tracking-widest">
                   Get Your Quote
                 </button>
               </form>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Integration */}
      <section className="h-[600px] w-full bg-gray-200 relative overflow-hidden">
        <iframe 
          title="TFA Signs Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2967.6366014494194!2d-87.70932222384218!3d41.98182747123114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fd1e739983797%3A0x89e0018f3a386121!2s5500%20N%20Kedzie%20Ave%2C%20Chicago%2C%20IL%2060625!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'grayscale(0.3) contrast(1.1)' }} 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="absolute top-10 left-1/2 -translate-x-1/2 md:left-10 md:translate-x-0 bg-white/95 backdrop-blur-xl shadow-2xl p-8 rounded-[2rem] border border-white/40 max-w-sm">
           <div className="flex items-center gap-4 mb-4">
             <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
             </div>
             <div>
               <p className="font-black text-slate-900 uppercase tracking-widest text-[10px]">TFA Signs HQ</p>
               <h4 className="text-lg font-bold text-slate-900 leading-tight">Chicago Workshop</h4>
             </div>
           </div>
           <p className="text-slate-500 text-sm font-medium leading-relaxed mb-4">
             {content.address} <br/>
             Chicago, IL 60625
           </p>
           <a 
            href="https://maps.app.goo.gl/yX3xV4W9m1N8xQ6D6" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-widest hover:text-slate-900 transition-colors"
           >
             Open in Google Maps →
           </a>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
