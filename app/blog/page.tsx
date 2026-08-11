"use client";

import Image from "next/image";
import { useState } from "react";

const categories = ["All Perspectives", "Panchakarma", "Autism Care", "Dietary Wisdom", "Clinical Trials"];

const articles = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtahA_CfEK7gVTPfz6EZ3LszEC2yA_91DRfRMfwGOXqfo6rmGGF9gPhcNE2RasagaSAmJhmvo_CTkiCKMlFj9FCAUfAFFAM_ShjN441slKvjoTZ48UAXxCy8JOB1lKtvUEZlf-vtWANwkQ44Jj4hyplrx8sq_xPVVv7E4W9cYPFT6bWqrtfuXYl_yQmIS4vu0ib_7_SMG0GSwhDKK5_F2ehTqI6_8zuKdWus5F-X0dKs5_BMkd0hQ9NLccBstHbmbZ48Qf1RbJewbp",
    alt: "Yoga and meditation",
    category: "Dietary Wisdom",
    title: "The Alchemy of Ahara: Food as Medicine",
    desc: "How the six tastes (Rasas) influence cellular metabolism and mental clarity.",
    read: "8 Min Read",
    date: "14 Oct 2024",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFJfCsmfYgypZ2lcDafhlN6eZnLElH4DzVBe3nQR1-o47Pq_5dEhY6r4x9WQYy2LMt_2tWZrH66ama-Bd03pILR7HrRM_EYSUOBFXm8-487aCW-_3SYgAFB9bGL7yiDYtDYQwzQKto5A5lp5pL52E1k0UoOqyeYVG7Z0UDBh2xIQmAGnQ4XpGQinRKFxjDss9YEvqinQR4KWBvCW_qAdiRKx4q0PFRQk2_onPJ1xBMrE05B44XsF_KPk_epvR72sfSVuSx7iBtDAnc",
    alt: "Herbal bowl and spices",
    category: "Autism Care",
    title: "Gut-Brain Connection in Pediatric Ayurveda",
    desc: "Understanding the role of Agni in neurodevelopmental progress.",
    read: "12 Min Read",
    date: "02 Oct 2024",
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfomTs_WZx-Y3dPaMDpAc9t1z7xQMNg1qhBM1sFsqUoHn6o9xzPxhu8lWk1PgGUz8kXRDunt6lJhjl-0BwMlXo2Oa2mSHT1mtuaTqYsVSbqOw31i-C-7sEvFpqqlM91WAtWjJcGSioPlo05kObEocctO0o7MkhCTGn3NQdH-CCucIgaJaaes-fBL5LwA_FfE1MPVp3bxBCEXieFE3OPBOXob8lvb9Ki1g2Tk0-KRH3BpK3GGeMmwkyk6BXRaexilVM5ZmytNhSoMYt",
    alt: "Pulse reading",
    category: "Panchakarma",
    title: "Detoxification Beyond the Physical Body",
    desc: "The emotional release observed during classical Vamana and Virechana protocols.",
    read: "10 Min Read",
    date: "25 Sep 2024",
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <>
      {/* Hero */}
      <header className="max-w-7xl mx-auto px-8 pt-24 mb-20 relative">
        <div className="absolute -top-10 -right-10 opacity-10 pointer-events-none">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAudOBhyu-TBc0ewJe9Jc5-_9-mVklPdolH4HyNBtJm-3vg5xaVSEyGvWFg_VXUhMRH7zRLY7odfijDY1nJVYo7qc1E9mg02vIMLTCoYKpLrB570hhubAIKLZ6_The7to89cse06V_s37fG7ROVj3CNRnAZrl28_8Bs5aa74W6GzABCc9WkyTM1LFLZ2vBnSM0A-o3xZW-IKNzpgz-0-HmxtWs9e-4GVNgZhu4Whxzz2B6QkIczzWlGM0fVv6C2FMjspyI2Bp9Qu60"
            alt="Botanical sketch"
            width={256}
            height={256}
            className="w-64 rotate-12"
          />
        </div>
        <div className="max-w-3xl">
          <span className="font-label text-secondary font-bold text-xs tracking-[0.2em] uppercase mb-4 block">Ancient Wisdom &amp; Clinical Science</span>
          <h1 className="font-headline text-5xl md:text-7xl text-primary leading-tight mb-8">
            Journal of <br /><span className="italic">Heritage Healing.</span>
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl font-body">
            A collection of clinical insights, traditional manuscripts interpreted for the modern age, and the transformative power of Ayurvedic clinical practice.
          </p>
        </div>
      </header>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-8 mb-24">
        <div className="flex flex-wrap gap-4">
          {categories.map((cat, i) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(i)}
              className={`px-6 py-3 rounded-md font-label text-sm font-bold tracking-wide transition-all active:scale-[0.98] ${
                i === activeCategory
                  ? "bg-primary text-white"
                  : "bg-surface-container-low hover:bg-surface-container-high text-on-surface"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Article */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <article className="grid md:grid-cols-12 gap-0 bg-surface-container-low overflow-hidden rounded-xl group">
          <div className="md:col-span-7 relative h-[400px] md:h-full overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjiGKxVCkyIW_dNGzOHLORmkkgrIFT3U0lRwcWPSOEWIIgFMg2tmwPO20nPyksJpVirOXZ333QKDiQXE0iKzP9N-nMMqm76du6a3XUqwtuET_9F3aFxwUtcA5QEh1v_H6YabipftwnfHwnuNGgd6hgV5NiLfxoFNlsmclXM_KN6Ic8q0tv5jZBuUQsqnlPEBbapULfeNMPqiFdEIV2AN2gCanCcJM_aYKLT8SuzC5twProG3OfQ1-ryP6v-MJhWwh0OI3rgQuDQbDO"
              alt="Shirodhara ceremony"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
          </div>
          <div className="md:col-span-5 p-12 md:p-16 flex flex-col justify-center">
            <div className="flex items-center space-x-3 mb-6">
              <span className="w-8 h-[1px] bg-secondary" />
              <span className="font-label text-secondary font-bold text-xs tracking-widest uppercase">Clinical Case Study</span>
            </div>
            <h2 className="font-headline text-3xl md:text-4xl text-primary mb-6 leading-tight">
              Neurological Restoration: An Ayurvedic Approach to Post-Stroke Care
            </h2>
            <p className="text-on-surface-variant mb-8 leading-relaxed font-body">
              Exploring the synthesis of Vata-calming therapies and modern physiotherapy in restoring motor functions over a 120-day clinical observation period.
            </p>
            <a className="inline-flex items-center text-tertiary font-bold tracking-tight border-b-2 border-tertiary-fixed-dim pb-1 w-fit group-hover:border-tertiary transition-all" href="#">
              Read Investigation
              <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
            </a>
          </div>
        </article>
      </section>

      {/* Heritage vs Clinical */}
      <section className="mb-32">
        <div className="grid md:grid-cols-2">
          <div className="bg-primary-container p-12 md:p-24 relative overflow-hidden">
            <div className="jaali-pattern absolute inset-0" />
            <div className="relative z-10">
              <span className="font-label text-on-primary-container/80 font-bold text-xs tracking-[0.2em] uppercase mb-6 block">Veda Heritage</span>
              <h3 className="font-headline text-4xl text-white mb-8">The Forgotten Rhythms of Ritucharya</h3>
              <p className="text-white/70 text-lg mb-10 leading-relaxed max-w-lg">
                An exploration of seasonal shifts and how ancient manuscripts dictate our biological alignment with the earth&apos;s transition.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="border-l border-white/20 pl-6">
                  <span className="block text-secondary-fixed text-2xl font-headline mb-2">Summer</span>
                  <span className="text-white/60 text-sm font-label uppercase">Grishma Charya</span>
                </div>
                <div className="border-l border-white/20 pl-6">
                  <span className="block text-secondary-fixed text-2xl font-headline mb-2">Monsoon</span>
                  <span className="text-white/60 text-sm font-label uppercase">Varsha Charya</span>
                </div>
              </div>
              <button className="text-white font-bold tracking-tight border-b-2 border-secondary pb-1 hover:border-white transition-colors">Enter the Archives</button>
            </div>
          </div>
          <div className="bg-surface-container-high p-12 md:p-24 relative overflow-hidden">
            <div className="relative z-10">
              <span className="font-label text-secondary font-bold text-xs tracking-[0.2em] uppercase mb-6 block">Clinical Studies</span>
              <h3 className="font-headline text-4xl text-primary mb-8">Efficacy of Brahmi in Pediatric Cognitive Support</h3>
              <p className="text-on-surface-variant text-lg mb-10 leading-relaxed max-w-lg">
                A double-blind clinical trial summary on neuroplasticity and Ayurvedic supplementation in children on the Autism Spectrum.
              </p>
              <div className="space-y-6 mb-12">
                <div className="flex items-start space-x-4">
                  <span className="material-symbols-outlined text-secondary mt-1">biotech</span>
                  <div>
                    <h4 className="font-bold text-primary">Biochemical Analysis</h4>
                    <p className="text-sm text-on-surface-variant">Tracing the interaction of Bacosides with synaptic receptors.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <span className="material-symbols-outlined text-secondary mt-1">monitoring</span>
                  <div>
                    <h4 className="font-bold text-primary">Patient Outcomes</h4>
                    <p className="text-sm text-on-surface-variant">Observed improvement in 74% of participants over 6 months.</p>
                  </div>
                </div>
              </div>
              <button className="text-primary font-bold tracking-tight border-b-2 border-outline pb-1 hover:border-primary transition-colors">Download Paper</button>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Insights */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-headline text-4xl text-primary mb-4">Latest Insights</h2>
            <p className="text-on-surface-variant">Fresh perspectives from our practitioners.</p>
          </div>
          <div className="hidden md:flex space-x-4">
            <button className="p-2 border border-outline-variant rounded-full text-outline hover:text-primary transition-colors active:scale-95">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="p-2 border border-outline-variant rounded-full text-outline hover:text-primary transition-colors active:scale-95">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {articles.map((article) => (
            <div key={article.title} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden rounded-lg mb-6 relative">
                <Image src={article.image} alt={article.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded text-[10px] font-bold tracking-widest uppercase text-secondary">{article.category}</div>
              </div>
              <h3 className="font-headline text-2xl text-primary mb-3 group-hover:text-secondary transition-colors">{article.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-4">{article.desc}</p>
              <span className="text-xs font-label text-outline uppercase tracking-widest">{article.read} • {article.date}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-5xl mx-auto px-8 mb-20">
        <div className="bg-surface-container-low p-12 md:p-20 text-center rounded-2xl relative overflow-hidden">
          <div className="absolute -bottom-20 -left-20 opacity-5">
            <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="material-symbols-outlined text-secondary text-4xl mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span>
            <h2 className="font-headline text-4xl text-primary mb-4">Scribe to Our Weekly Insights</h2>
            <p className="text-on-surface-variant mb-10 leading-relaxed">
              Join 5,000+ individuals receiving clinical Ayurvedic wisdom, traditional recipes, and scientific research summaries directly in their inbox.
            </p>
            <form className="flex flex-col md:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input className="flex-1 bg-surface-container-highest border-b border-outline-variant focus:border-secondary transition-colors px-6 py-4 focus:ring-0 outline-none text-primary placeholder:text-outline font-body" placeholder="Your email address" required type="email" />
              <button className="bg-secondary text-white px-10 py-4 font-label font-bold tracking-widest uppercase hover:bg-primary transition-all rounded-md shadow-lg shadow-secondary/10 active:scale-[0.98]" type="submit">
                Subscribe
              </button>
            </form>
            <p className="mt-6 text-[10px] text-outline uppercase tracking-widest">No Spam. Only Authentic Wisdom.</p>
          </div>
        </div>
      </section>
    </>
  );
}
