"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const faqData = [
  {
    q: "What should I expect during my first Nadi Pariksha?",
    a: "Nadi Pariksha is a non-invasive pulse diagnosis. The doctor will read three levels of your pulse to identify imbalances in Vata, Pitta, and Kapha, providing a blueprint of your physical and mental health.",
  },
  {
    q: "How long does a typical Panchakarma cycle last?",
    a: "A standard Panchakarma program runs between 7 to 21 days depending on the severity of the condition and the specific treatments prescribed by the Vaidya after the initial consultation.",
  },
  {
    q: "Is Ayurvedic treatment compatible with modern medicine?",
    a: "In many cases, yes. Ayurvedic treatments can complement allopathic medicine. However, it is crucial to inform both your Ayurvedic doctor and your physician about all treatments to ensure safe integration.",
  },
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Hero Section */}
      <section className="relative px-8 pt-24 pb-32 max-w-7xl mx-auto">
        <div className="absolute -top-12 -right-24 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined text-[20rem] text-primary rotate-12">spa</span>
        </div>
        <div className="max-w-4xl">
          <span className="text-secondary font-label uppercase tracking-[0.3em] text-xs font-bold block mb-4">Our Methodology</span>
          <h1 className="font-headline text-5xl md:text-7xl text-primary leading-tight mb-8">
            Science meets the soul&apos;s <span className="italic font-normal">ancient wisdom.</span>
          </h1>
          <p className="font-body text-xl text-on-surface-variant max-w-2xl leading-relaxed">
            At Shri Vyankatesha Ayurved Pratishthan, our clinical practice transcends traditional wellness. We curate biological harmony through high-precision Ayurvedic therapies and advanced diagnostics.
          </p>
        </div>
      </section>

      {/* Specialized Clinics */}
      <section className="px-8 py-20 bg-surface-container">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 flex justify-between items-end">
            <div>
              <h2 className="font-headline text-4xl text-primary mb-2">Clinical Excellence Centers</h2>
              <p className="text-on-surface-variant">Focusing on high-impact, specialized healthcare protocols.</p>
            </div>
            <div className="hidden md:block">
              <span className="material-symbols-outlined text-primary text-4xl opacity-20">biotech</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Autism Specialty */}
            <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-10 relative overflow-hidden group">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <span className="bg-primary text-white px-3 py-1 text-[10px] uppercase font-bold tracking-widest rounded-full mb-6 inline-block">Global Authority</span>
                  <h3 className="font-headline text-3xl text-primary mb-4">Integrated Neuro-Developmental Clinic</h3>
                  <p className="text-on-surface-variant max-w-md mb-8">Our signature practice specializing in <strong>Autism Spectrum Disorders (ASD)</strong>. We combine Gut-Brain Axis restoration with Panchakarma-based detox to support neuroplasticity and behavioral balance.</p>
                </div>
                <a className="inline-flex items-center text-secondary font-bold group-hover:gap-4 gap-2 transition-all" href="#">
                  View Protocol <span className="material-symbols-outlined">arrow_forward</span>
                </a>
              </div>
              <div className="absolute bottom-0 right-0 w-1/2 h-full hidden lg:block opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[15rem] translate-y-20 translate-x-20">psychology</span>
              </div>
            </div>

            {/* Fertility */}
            <div className="bg-primary text-white rounded-xl p-8 flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-4xl text-secondary-fixed mb-6">family_history</span>
                <h3 className="font-headline text-2xl mb-2">Ayurvedic Fertility</h3>
                <p className="text-on-primary-container text-sm leading-relaxed">Pre-conception detoxification (Shuddhi) and metabolic optimization for natural conception.</p>
              </div>
              <button className="mt-8 border border-outline-variant/30 py-3 rounded-lg text-sm font-label hover:bg-white/5 transition-colors text-white">Book Consult</button>
            </div>

            {/* Metabolic Care */}
            <div className="bg-surface-container-low rounded-xl p-8 flex flex-col justify-between group">
              <div>
                <span className="material-symbols-outlined text-4xl text-primary mb-6">monitor_heart</span>
                <h3 className="font-headline text-2xl text-primary mb-2">Metabolic Precision</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">Managing chronic conditions like Diabetes and Hyperlipidemia through personalized Ahara and Vihara.</p>
              </div>
              <a className="mt-8 text-secondary text-sm font-bold flex items-center gap-2" href="#">Learn more <span className="material-symbols-outlined text-sm">open_in_new</span></a>
            </div>

            {/* Skin & Aesthetics */}
            <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 flex items-center gap-8 group">
              <div className="w-1/3 h-48 bg-surface-container rounded-lg overflow-hidden shrink-0 relative">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRBqtq8_mgPd2Zi3D-DD5XDvA5i2VZUsUJdhj3CjSu_Vj-4lYDOJxdRsc4Vkt3dRR886XIDb0g2A_5PvnNiF2HGBOxbLOCHHz85-E33jJ17vPDFQuCp9IC8rjQftyioJOzMehaNFdcYpaWwWheMQ0KkxlX4-Krsn2SN7El82ZSFa1BBScJfeEInWIf10wU1rW_VEsL_4-F8Q3nnYKYZ5EvmjrrV-9WORJCa8jX3smiuhpjlgSaMZTEIT8LSEiHcCV4INLLO7koBZhg"
                  alt="Herbal oil"
                  fill
                  className="object-cover grayscale-[100%] opacity-80 group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div>
                <h3 className="font-headline text-2xl text-primary mb-2">Varnya Skin Wellness</h3>
                <p className="text-on-surface-variant text-sm mb-4">Dermatological care using active botanical serums and traditional Lepas for eczema, psoriasis, and anti-aging.</p>
                <span className="text-xs uppercase tracking-widest text-secondary font-bold">12 Specializations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Menu */}
      <section className="px-8 py-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/3">
            <div className="sticky top-32">
              <h2 className="font-headline text-4xl text-primary mb-6">Service Menu</h2>
              <p className="text-on-surface-variant leading-relaxed mb-8">Each treatment is curated after a thorough <strong>Nadi Pariksha</strong> (Pulse Diagnosis) to determine your unique Prakriti.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-secondary">
                  <span className="material-symbols-outlined">verified</span>
                  <span className="text-sm font-label uppercase tracking-widest font-bold">Ayush Certified</span>
                </div>
                <div className="flex items-center gap-4 text-secondary">
                  <span className="material-symbols-outlined">eco</span>
                  <span className="text-sm font-label uppercase tracking-widest font-bold">Organic Herbs</span>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-2/3 space-y-12">
            {/* Panchakarma */}
            <div>
              <h3 className="text-xs font-label uppercase tracking-[0.4em] text-secondary mb-6 border-b border-outline-variant/20 pb-2">01. Panchakarma (The Five Pillars)</h3>
              <div className="space-y-8">
                {[
                  { name: "Vamana & Virechana", desc: "Therapeutic emesis and purgation to eliminate excess Kapha and Pitta toxins from the deep tissues.", time: "90m" },
                  { name: "Basti Karma", desc: "Enema therapy using herbal decoctions to balance Vata, the root of 80% of systemic disorders.", time: "60m" },
                  { name: "Nasya", desc: "Nasal administration of medicated oils to cleanse the sinuses and stimulate cognitive function.", time: "30m" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-start group">
                    <div className="max-w-md">
                      <h4 className="font-headline text-xl text-primary mb-1">{item.name}</h4>
                      <p className="text-sm text-on-surface-variant">{item.desc}</p>
                    </div>
                    <span className="font-headline text-primary/30 text-lg">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Rasayana */}
            <div>
              <h3 className="text-xs font-label uppercase tracking-[0.4em] text-secondary mb-6 border-b border-outline-variant/20 pb-2">02. Rasayana (Rejuvenation)</h3>
              <div className="space-y-8">
                {[
                  { name: "Shirodhara", desc: "A rhythmic flow of warm medicated oil on the forehead to induce deep nervous system rest.", time: "45m" },
                  { name: "Abhyanga", desc: "Full-body synchronized massage with customized herbal oils to improve lymphatic drainage.", time: "60m" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-start group">
                    <div className="max-w-md">
                      <h4 className="font-headline text-xl text-primary mb-1">{item.name}</h4>
                      <p className="text-sm text-on-surface-variant">{item.desc}</p>
                    </div>
                    <span className="font-headline text-primary/30 text-lg">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-8 py-24 bg-surface-container-low">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-secondary font-label uppercase tracking-widest text-xs font-bold block mb-4">Curiosity &amp; Guidance</span>
            <h2 className="font-headline text-4xl text-primary">Common Inquiries</h2>
          </div>
          <div className="space-y-4">
            {faqData.map((item, i) => (
              <div
                key={i}
                className={`bg-surface-container-lowest rounded-lg p-6 hover:shadow-sm transition-all cursor-pointer border-l-4 ${openFaq === i ? "border-secondary" : "border-secondary/20 hover:border-secondary"}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-body font-bold text-primary">{item.q}</h4>
                  <span className="material-symbols-outlined text-secondary shrink-0 ml-4">
                    {openFaq === i ? "remove" : "add"}
                  </span>
                </div>
                {openFaq === i && (
                  <div className="mt-4 text-on-surface-variant text-sm leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-24 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-headline text-3xl text-primary mb-8">Begin your journey to clinical wellness.</h2>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link href="/contact" className="bg-primary text-white px-10 py-4 rounded-lg font-label font-bold text-sm tracking-widest uppercase hover:bg-primary-container transition-all">Schedule Consultation</Link>
            <button className="border border-secondary text-secondary px-10 py-4 rounded-lg font-label font-bold text-sm tracking-widest uppercase hover:bg-secondary hover:text-white transition-all">Download Brochure</button>
          </div>
        </div>
      </section>
    </>
  );
}
