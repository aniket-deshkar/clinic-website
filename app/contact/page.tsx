import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Contact & Location | Shri Vyankatesha Ayurved Pratishthan",
  description: "Connect with Dr. Rachnil Kamavisdar. Begin your journey toward holistic balance with Ayurvedic treatments in Nagpur.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative px-6 py-16 md:py-24 max-w-7xl mx-auto overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <span className="font-label text-sm uppercase tracking-[0.2rem] text-primary font-bold mb-4 block">Ayurvedic Sanctuary</span>
            <h1 className="font-headline text-5xl md:text-7xl text-primary leading-tight mb-6">Connect with <br />Dr. Rachnil Kamavisdar</h1>
            <p className="text-lg text-on-surface-variant max-w-md leading-relaxed mb-8">
              Begin your journey toward holistic balance. Our doors are open for those seeking the wisdom of traditional Ayurveda tailored for modern life.
            </p>
            <div className="flex items-center space-x-4">
              <div className="h-px w-12 bg-outline-variant/30" />
              <span className="font-headline italic text-tertiary">The Living Sanctuary</span>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
              <Image
                src="/doctor-rachnil.jpg"
                alt="Dr. Rachnil Kamavisdar"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-secondary-container p-8 rounded-xl shadow-xl max-w-xs -rotate-3">
              <p className="font-headline text-on-secondary-container text-xl italic">&ldquo;Healing begins the moment you step into the garden of awareness.&rdquo;</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Contact Grid */}
      <section className="px-6 py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Contact Form */}
            <div className="md:col-span-7 bg-surface-container-lowest p-8 md:p-12 rounded-xl shadow-sm border border-outline-variant/15">
              <h2 className="font-headline text-3xl text-primary mb-8">Send a Message</h2>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-label font-bold text-on-surface-variant uppercase tracking-wider mb-2" htmlFor="name">Full Name</label>
                    <input className="block w-full border-0 border-b-2 border-outline-variant bg-transparent py-3 px-0 text-on-surface focus:border-primary focus:ring-0 transition-all outline-none placeholder:text-on-surface-variant/40" id="name" placeholder="Enter your full name" type="text" />
                  </div>
                  <div>
                    <label className="block text-sm font-label font-bold text-on-surface-variant uppercase tracking-wider mb-2" htmlFor="email">Email Address</label>
                    <input className="block w-full border-0 border-b-2 border-outline-variant bg-transparent py-3 px-0 text-on-surface focus:border-primary focus:ring-0 transition-all outline-none placeholder:text-on-surface-variant/40" id="email" placeholder="your@email.com" type="email" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-label font-bold text-on-surface-variant uppercase tracking-wider mb-2" htmlFor="phone">Phone Number</label>
                  <input className="block w-full border-0 border-b-2 border-outline-variant bg-transparent py-3 px-0 text-on-surface focus:border-primary focus:ring-0 transition-all outline-none placeholder:text-on-surface-variant/40" id="phone" placeholder="+91 XXXXX XXXXX" type="tel" />
                </div>
                <div>
                  <label className="block text-sm font-label font-bold text-on-surface-variant uppercase tracking-wider mb-2" htmlFor="subject">Subject of Inquiry</label>
                  <input className="block w-full border-0 border-b-2 border-outline-variant bg-transparent py-3 px-0 text-on-surface focus:border-primary focus:ring-0 transition-all outline-none placeholder:text-on-surface-variant/40" id="subject" placeholder="e.g., Panchakarma consultation, Child health" type="text" />
                </div>
                <div>
                  <label className="block text-sm font-label font-bold text-on-surface-variant uppercase tracking-wider mb-2" htmlFor="message">Your Message</label>
                  <textarea className="block w-full border-0 border-b-2 border-outline-variant bg-transparent py-3 px-0 text-on-surface focus:border-primary focus:ring-0 transition-all outline-none resize-none placeholder:text-on-surface-variant/40" id="message" placeholder="Tell us about your health concerns or questions..." rows={4} />
                </div>
                <button className="w-full md:w-auto px-10 py-4 bg-primary text-white rounded-lg font-bold tracking-wide hover:opacity-90 transition-all shadow-lg shadow-primary/10" type="button">
                  Send Inquiry
                </button>
              </form>
            </div>

            {/* Info Cards */}
            <div className="md:col-span-5 space-y-6">
              {/* Timings */}
              <div className="bg-primary text-white p-8 rounded-xl flex flex-col justify-between h-48 relative overflow-hidden">
                <span className="material-symbols-outlined absolute -right-4 -top-4 text-9xl opacity-10">schedule</span>
                <h3 className="font-headline text-xl">Clinic Timings</h3>
                <div>
                  <p className="text-2xl font-bold">Mon - Sat</p>
                  <p className="opacity-80">09:00 AM – 07:00 PM</p>
                </div>
              </div>

              {/* Contact Methods */}
              <div className="bg-surface-container-highest p-8 rounded-xl space-y-6 border border-outline-variant/15">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <p className="font-label text-xs uppercase tracking-wider text-on-surface-variant">Phone</p>
                    <a href="tel:08830395840" className="font-bold hover:text-secondary transition-colors">08830395840</a>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <p className="font-label text-xs uppercase tracking-wider text-on-surface-variant">Email</p>
                    <p className="font-bold">dr.rachnil@vyankatesha.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366]">
                    <span className="material-symbols-outlined">chat</span>
                  </div>
                  <div>
                    <p className="font-label text-xs uppercase tracking-wider text-on-surface-variant">WhatsApp</p>
                    <a href="https://wa.me/918830395840" className="font-bold hover:text-[#25D366] transition-colors">+91 88303 95840</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="px-6 py-20 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <svg className="w-8 h-8" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg>
              <span className="font-headline text-4xl text-primary font-bold">5.0</span>
              <div className="flex text-[#FBBC05]">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
            </div>
            <h2 className="font-headline text-3xl text-primary mb-2">Google Reviews</h2>
            <p className="text-on-surface-variant text-sm">Based on 6 reviews on <a href="https://maps.app.goo.gl/nfR5sUP8iJvBiGrj9" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Google Maps</a></p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Review 1 */}
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 hover:shadow-md transition-shadow">
              <div className="flex gap-1 text-[#FBBC05] mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={`r1-${i}`} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 italic">
                &ldquo;Tremendous knowledgeable doctor and nature of doctor is also very very friendly and helping and calm nature. Specialities in children diseases. Dr is best for child issues treatment like food intolerance milk intolerance and wheat allergy.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">AP</div>
                <div>
                  <p className="font-bold text-sm text-primary">Abhay Namdev Pande</p>
                  <p className="text-xs text-on-surface-variant">2 days ago</p>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 hover:shadow-md transition-shadow">
              <div className="flex gap-1 text-[#FBBC05] mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={`r2-${i}`} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 italic">
                &ldquo;The treatment method is very good. Dr. Rachnil Kamavisdar is very sincere and has good knowledge of Ayurvedic treatment. He also guides with diet according to Prakriti.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-sm">AN</div>
                <div>
                  <p className="font-bold text-sm text-primary">Anand Nawale</p>
                  <p className="text-xs text-on-surface-variant">4 months ago</p>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 hover:shadow-md transition-shadow">
              <div className="flex gap-1 text-[#FBBC05] mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={`r3-${i}`} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 italic">
                &ldquo;One of the appreciable point is that, Dr. Rachnil Kamavisdar takes the time to listen to the patient&apos;s concerns and never makes them feel rushed.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container font-bold text-sm">AD</div>
                <div>
                  <p className="font-bold text-sm text-primary">Antara Deshkar</p>
                  <p className="text-xs text-on-surface-variant">3 months ago</p>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center mt-10">
            <a
              href="https://maps.app.goo.gl/nfR5sUP8iJvBiGrj9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-secondary font-label font-bold uppercase tracking-widest text-sm hover:gap-4 transition-all"
            >
              View All Reviews on Google
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl text-primary mb-4">Visit Our Sanctuary</h2>
          <p className="text-on-surface-variant flex items-center justify-center space-x-2">
            <span className="material-symbols-outlined text-primary">location_on</span>
            <span>Gitanjali Housing Society, Manish Nagar, Nagpur - 440037</span>
          </p>
        </div>
        <div className="relative group">
          <div className="w-full h-[500px] rounded-3xl overflow-hidden shadow-inner bg-surface-container-high relative border border-outline-variant/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3746.4369100596214!2d79.05319467489178!3d21.104439185339994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0e5a4b76b1b%3A0x6d7c8e2f12345678!2sShri%20Vyankatesha%20Ayurved%20Pratishthan!5e0!3m2!1sen!2sin!4v1711099200000!5m2!1sen!2sin"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location Map"
            />
            <div className="absolute bottom-8 left-8 bg-surface/90 backdrop-blur-md p-6 rounded-2xl shadow-2xl max-w-sm z-20 border border-outline-variant/30">
              <p className="font-bold text-primary mb-1">Shri Vyankatesha Ayurved Pratishthan</p>
              <p className="text-sm text-on-surface-variant mb-2">Gitanjali Housing Society, 19, near Beedkar Heart Clinic, Manish Nagar, Nagpur, Maharashtra 440037</p>
              <p className="text-sm text-on-surface-variant mb-4 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">call</span>
                <a href="tel:08830395840" className="hover:text-secondary transition-colors">08830395840</a>
              </p>
              <a
                className="inline-flex items-center text-primary font-bold text-sm hover:underline"
                href="https://maps.app.goo.gl/nfR5sUP8iJvBiGrj9"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
                <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="px-6 py-20 bg-primary text-white text-center relative overflow-hidden rounded-[3rem] mx-6 mb-20">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="grid grid-cols-12 h-full">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="border-r border-white/20" />
            ))}
          </div>
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl mb-6">Schedule Your Consultation</h2>
          <p className="text-lg opacity-80 mb-10 leading-relaxed">
            Personalized Ayurvedic healing plans designed by Dr. Rachnil Kamavisdar to restore your natural vitality and peace of mind.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:08830395840" className="px-10 py-5 bg-secondary-container text-on-secondary-container rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-xl">
              Call Now: 08830395840
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
