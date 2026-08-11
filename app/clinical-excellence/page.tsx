"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function ClinicalExcellencePage() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = sliderRef.current;
    const overlay = overlayRef.current;
    const handle = handleRef.current;
    if (!slider || !overlay || !handle) return;

    const moveSlider = (e: MouseEvent | TouchEvent) => {
      const rect = slider.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const x = clientX - rect.left;
      const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
      overlay.style.width = `${percent}%`;
      handle.style.left = `${percent}%`;
    };

    slider.addEventListener("mousemove", moveSlider);
    slider.addEventListener("touchmove", moveSlider as EventListener);
    return () => {
      slider.removeEventListener("mousemove", moveSlider);
      slider.removeEventListener("touchmove", moveSlider as EventListener);
    };
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-5/12 relative">
            <div className="absolute -top-12 -left-12 w-48 h-48 opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-primary text-9xl">nature</span>
            </div>
            <div className="aspect-[4/5] bg-surface-container-low rounded-lg overflow-hidden relative z-10">
              <Image
                src="/doctor-rachnil.jpg"
                alt="Dr. Rachnil Kamavisdar"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
          <div className="w-full md:w-7/12">
            <span className="text-secondary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">Founding Practitioner</span>
            <h1 className="font-headline text-5xl md:text-7xl text-primary leading-tight mb-8">
              The Intersection of <br />Ancient Wisdom &amp; <span className="italic text-secondary">Clinical Rigor.</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed mb-10">
              Led by Dr. Rachnil Kamavisdar, whose specialized clinical research in Ayurveda has transformed lives across India. Our approach treats the root cause through evidence-based Panchakarma and specialized herbal compounds, especially in children&apos;s health and developmental disorders.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-outline-variant/20 pt-10">
              <div>
                <p className="font-headline text-2xl text-primary mb-1">25+</p>
                <p className="text-sm uppercase tracking-widest text-on-surface-variant">Years Excellence</p>
              </div>
              <div>
                <p className="font-headline text-2xl text-primary mb-1">5000+</p>
                <p className="text-sm uppercase tracking-widest text-on-surface-variant">Autism Cases</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Treatments Grid */}
      <section className="py-24 px-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <span className="text-secondary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">Our Specialties</span>
            <h2 className="font-headline text-4xl md:text-5xl text-primary mb-6">Various Types of Specialized Treatments</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Combining traditional protocol with clinical measurement for precise therapeutic outcomes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "neurology", title: "Neuro-Regeneration", desc: "Targeted protocols for ASD, ADHD, and Cerebral Palsy using Medhya Rasayanas." },
              { icon: "self_care", title: "Panchakarma Detox", desc: "Clinical-grade Five-fold detoxification to reset metabolic and cellular health." },
              { icon: "elderly", title: "Geriatric Care", desc: "Age-reversal and degenerative management for Parkinson's and Alzheimer's." },
              { icon: "shield_moon", title: "Preventive Veda", desc: "Personalized lifestyle and immunity protocols based on Prakriti analysis." },
            ].map((item) => (
              <div key={item.title} className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 hover:shadow-lg transition-all duration-300">
                <span className="material-symbols-outlined text-secondary text-4xl mb-6">{item.icon}</span>
                <h3 className="font-headline text-xl text-primary mb-3">{item.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{item.desc}</p>
                <a className="text-secondary text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all" href="#">Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Slider */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-secondary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">Clinical Results</span>
            <h2 className="font-headline text-4xl md:text-5xl text-primary mb-8">Visualizing Recovery: Autism Treatment</h2>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-8">
              Our data-driven approach shows measurable improvements in social interaction and cognitive response. Use the slider to view the transformation in neural engagement markers over a 6-month specialized protocol.
            </p>
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-secondary-container">show_chart</span>
                </div>
                <div>
                  <h4 className="font-headline text-lg text-primary font-bold">85% Improvement</h4>
                  <p className="text-sm text-on-surface-variant">In eye contact and non-verbal social cues.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-secondary-container">brain</span>
                </div>
                <div>
                  <h4 className="font-headline text-lg text-primary font-bold">Cognitive Re-wiring</h4>
                  <p className="text-sm text-on-surface-variant">Enhanced synaptic connectivity observed in EEG screenings.</p>
                </div>
              </div>
            </div>
            <button className="bg-primary text-white px-8 py-4 rounded-lg font-bold hover:scale-95 transition-all">Full Research Access</button>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <div className="comparison-slider" ref={sliderRef}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc4n6-jG5Q7qj4B228U9yi5teBHF-GYbpPOwUXgOHH1JdjaMqw75C06t4mCdc1JxOPTpYee52CJXQksGwIbcelhkiuxJt7D7e8I1FljLywWNF6uGvajwd7nNLovoS4IyhG6UA__zrUG_TgFptdvaHwf25y_loRWJSYg861RUVIFiCeRh7TBILeBFixnW3cW8k7RxD8xDy6RSbwT9V3t0qgQ0hGN4jHMgGuYr4c1Do-7NqegopNneXFixHb3lsFdA2lcGQGQM_DYTh7" alt="Post-treatment" className="comparison-image" />
              <div className="comparison-overlay" ref={overlayRef}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhJwUk3_nBCojrkPHwod5gJjoBFj9vM1aygNr29gOH13OIoirO11Rgn9r9WNPPBzy7powv1wdpFGHqzY4GT21OuieIiE7sKRxgKYUX5CyjA0O_BFOZyQFPuW6PGVj975QhBP4iIg8LmE59J1KU_hFUwc6BvOWWXJlpUZh3v-H0YOu5peaOmeEUGKpOKxI9yoa59b8x1hq5ju8yjrC1YiRryGhcvqQHVXmJL_VLWx0gVs326eNLHlapz_ZAo8tSoUvYfIAp9kTPorl0" alt="Pre-treatment" className="comparison-image" />
              </div>
              <div className="comparison-handle" ref={handleRef}>
                <span className="material-symbols-outlined text-primary">unfold_more</span>
              </div>
              <div className="absolute bottom-6 left-6 z-20 px-4 py-2 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-primary uppercase tracking-widest">Pre-Treatment</div>
              <div className="absolute bottom-6 right-6 z-20 px-4 py-2 bg-secondary/90 backdrop-blur rounded-full text-xs font-bold text-white uppercase tracking-widest">After 6 Months</div>
            </div>
          </div>
        </div>
      </section>

      {/* National Awards */}
      <section className="bg-surface-container-low py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-headline text-4xl text-primary mb-4">National Accolades</h2>
            <p className="text-on-surface-variant max-w-lg">Honoring decades of contribution to public health and clinical research in Ayurveda.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-1 md:col-span-2 bg-surface-container-lowest p-10 rounded-xl relative group hover:bg-surface-container transition-colors duration-500">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <span className="material-symbols-outlined text-secondary text-4xl mb-6">workspace_premium</span>
                  <h3 className="font-headline text-2xl text-primary mb-4">President&apos;s Excellence in Healthcare Award</h3>
                  <p className="text-on-surface-variant leading-relaxed">Recognized for groundbreaking implementation of Ayurvedic protocols in rural neurological healthcare initiatives, reaching over 50,000 families across three states.</p>
                </div>
                <div className="mt-12 text-sm font-medium text-secondary flex items-center gap-2">
                  <span>Awarded 2022</span>
                  <span className="w-12 h-[1px] bg-secondary/30" />
                  <span>New Delhi, India</span>
                </div>
              </div>
            </div>
            <div className="bg-primary text-white p-10 rounded-xl flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-on-primary-container text-4xl mb-6">stars</span>
                <h3 className="font-headline text-2xl mb-4">Best Clinical Researcher</h3>
                <p className="text-on-primary-container leading-relaxed">Ayush National Council recognition for Autism-Spectrum stabilization through Snehana protocols.</p>
              </div>
              <div className="mt-8 text-xs tracking-tighter uppercase font-label text-on-primary-container">Ministry of AYUSH</div>
            </div>
          </div>
        </div>
      </section>

      {/* Public Health Camps */}
      <section className="bg-primary py-24 px-8 relative overflow-hidden">
        <div className="absolute -right-20 -bottom-20 w-96 h-96 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined text-white text-[20rem]">spa</span>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-xl">
              <span className="text-secondary-fixed text-sm uppercase tracking-widest font-medium mb-4 block">Community Outreach</span>
              <h2 className="font-headline text-4xl md:text-5xl text-white">Taking Ayurveda to the People.</h2>
            </div>
            <button className="text-white border border-white/30 px-8 py-3 rounded-lg hover:bg-white hover:text-primary transition-all duration-300">
              View Mission Archives
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 aspect-video bg-surface-container-high rounded-xl overflow-hidden group relative">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKTHBSuVN0cmSWaqk9P6Bh1-V0ktqjvhClYipH9-Aa2hBLcdpTCQIZ19p7hBZNMyqb08jtQ_4JSKrjE5NwAivWwJYT8WemRPQezNKWdVHc6TV0KLX1mKiD2gV1rnnFAtVCUFeZtXle1D4o_nnHVc25JkR8HY3lrsfkBccESIhTIto5oQ3rNo5d4PipAfWmFZiK40Wg-FTCgE87rTZ6bBEo7pZVk390YfATHipt7wknbC2nBZiNfuaYkauQ6wfmgrt6lIea3qilcNJN" alt="Medical camp" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-8">
                <p className="text-white font-headline text-xl mb-1">Maha-Kumbh Health Mission</p>
                <p className="text-on-primary-container text-sm">Serving 12,000+ pilgrims in 10 days.</p>
              </div>
            </div>
            <div className="aspect-square bg-surface-container-high rounded-xl overflow-hidden relative group">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYIBnWn7bLBJDMa8jX5EvSXpqshplOz4clVwVGEEVOzXOagCviuuGdCipSMDh5ZnRcxqvN-324cdQcbIZ91Li0ewLh6eApf4e1cE_Su8-xdiDOY5apbaiD9Z4_3NSmmxpeZUlcekFzmI2JcoO2SxgjAQXY2r8qg3Tk8Mba_7X5Tkyhld0rPzj4hR759rBsH8CeVLlFFtlq7hIvgMxblTI-NQb071wlp39MgQIPRZpEL5sLd1On6SsyF2is6KJeXMXLDvlK0I60aV0D" alt="Doctor checking child" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
            </div>
            <div className="aspect-square bg-surface-container-high rounded-xl overflow-hidden relative group">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5-BotYGf4WxPwsWALa8BfdGO-hYWfLZoLO3Z8r8gCZz1ifq2sji_j-7cSErbCJHH4MyBlQZR5eC8ObsaczRWSxMv4oedlRBn1o5JauTBLZWHoWvRN9D-KMvTzBWAzoiC5z5Bn-wSzMjKAO2hakzHx5PcnSHeV7oovV28GgM9ZhIkgKHiqdAiBrGHmqFHrchMp9-kys8r9hRlOIvysshnHaBk1fQmk_0qctXXUieownQaqatR3Q2l9d9vcZxVXjMQPjJWcAbEyCV4T" alt="Volunteers distributing medicine" fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-8 text-center max-w-4xl mx-auto">
        <span className="material-symbols-outlined text-secondary text-6xl mb-8" style={{ fontVariationSettings: "'FILL' 1" }}>medical_information</span>
        <h2 className="font-headline text-4xl text-primary mb-6">Partnering in Your Path to Health.</h2>
        <p className="text-on-surface-variant text-lg leading-relaxed mb-10">Our clinical results are the foundation of our reputation. We invite you to schedule a consultation with Dr. Rachnil Kamavisdar to discuss data-driven Ayurvedic pathways for your unique health needs.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="bg-primary text-white px-10 py-4 rounded-lg font-bold shadow-xl hover:translate-y-[-2px] transition-all">Start Consultation</Link>
          <a className="border-2 border-primary/20 text-primary px-10 py-4 rounded-lg font-bold hover:bg-surface-container-low transition-all" href="#">Download Research Papers</a>
        </div>
      </section>
    </>
  );
}
