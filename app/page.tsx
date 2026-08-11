"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const googleReviews = [
  {
    text: "Tremendous knowledgeable doctor and nature of doctor is also very very friendly and helping and calm nature. Specialities in children diseases. Dr is best for child issues treatment like food intolerance, milk intolerance and wheat allergy.",
    name: "Abhay Namdev Pande",
    initials: "AP",
    time: "2 days ago",
    bgColor: "bg-primary",
  },
  {
    text: "The treatment method is very good. Dr. Rachnil Kamavisdar is very sincere and has good knowledge of Ayurvedic treatment. He also guides with diet according to Prakriti.",
    name: "Anand Nawale",
    initials: "AN",
    time: "4 months ago",
    bgColor: "bg-secondary",
  },
  {
    text: "One of the appreciable point is that, Dr. Rachnil Kamavisdar takes the time to listen to the patient's concerns and never makes them feel rushed.",
    name: "Antara Deshkar",
    initials: "AD",
    time: "3 months ago",
    bgColor: "bg-tertiary-container",
  },
];

const slides = [
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNw4-Gr6vPe_8uR44WAciKsdhm0SjADJbxwunH-YjM8XA90uwTFutC22wanAzJf1htWHFhdZRzp651bC3F3jhsO8M_P5QrtU1YwxEEADkn3ybUgRdip57HaSUoJmWnDhxYO6j4SRO-Nk60h005YtS_aYrJxGfoqKDxAeCqdu-2Nl6dCtcY-oNvtOXRPWMzSFMmsAdCwWU6zszj_39kk7aVVAl0H2P_w_aedrErcC5rPK_kmVxyWWmq5x8AeqKABjVOIN7ifJQM1tft",
    alt: "Dr. Rachnil in a professional Ayurvedic setting",
    type: "hero" as const,
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCbewB6U2Ps-btk0zwQ10Hi79oq6jMv4ke3xp_iJ5Lh9r6pEuK8iYOEuVShQuN9ODaOn19sAgCu-xTUWCD0sFhU5xFz-yJ3Q69yCMyHP-4OwumROjMFi-q1Hug45558kEAaFUxPiQrzWS8ZQm8TWDU8u1SZufaQbUwA7Vj4ocZXvCVc_By4oW1_yGxVBMiMyyx1frb3u8fAtnt7jb6YavE3cv2r7qccDopj6rWgQZAorohRgRxkpLOPd8p02fpKXB1-v8tJCmrOw36",
    alt: "National Award Ceremony for Ayurveda Excellence",
    label: "Distinguished Recognition",
    title: "National Award Ceremony",
    desc: "Celebrating our commitment to preserving Ayurvedic heritage with the National Excellence Award for Traditional Medicine.",
    type: "award" as const,
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuACyxML6CHmbV8B5LfpY4hYVSpyOKwLdZ2usVmkgGdEZmnIUEWGRdo2co1n0Oy6orN7jUHoYNivj--9fi2mzmkg9w2QbVzr5Kb1F_L5Wd8MNiQShM00oxEZRvHaiUGi0DDIN84h_LVe7heSWrJ_cWRSNXUH5OBMc_625hOLYN7uxTTVZhAPV5G_Ezt1dc4Jq0gSCGNjendT9FsWmuf6shIAJv2Il4jGR0eBKuj0_dzLmJKgDtbi9PP6uXj6k2m5hn8IuBHFQQO8DA1y",
    alt: "International Clinical Summit of Integrative Medicine",
    label: "Global Leadership",
    title: "International Clinical Summit",
    desc: "Leading the global dialogue on integrating Vedic diagnostic protocols with contemporary clinical standards.",
    type: "summit" as const,
  },
  {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBR_jkr2VN4MGCpnm44jrFHI5uogSjVAz-LcvL70ohANo7LTDdNourgu2g2j0c1rH0uQQA_R1exto_5m2zhclF9xykusumoRq-FZGNLNTC9OtTAp3c3FGU9IVMEA5DsO1-AoNUiAvgKIyuwU3PIXfKc_Gh9VZtu-RMZx1x3eTlqpQSvwJuOTS6QJy13AcqUxuATSLBczCMx62tWBb-Vjc4PXuU87Q6MU8YdJ7phbwZa-1UxpJWnfBpylyvf9EoN_1tCTJe0nN35o2R",
    alt: "Ayurvedic Community Health Outreach",
    label: "Social Stewardship",
    title: "Community Health Excellence",
    desc: "Extending the reach of authentic Ayurveda through dedicated community outreach and holistic wellness programs.",
    type: "community" as const,
  },
];



export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <>
      {/* Hero Carousel */}
      <section className="relative h-[600px] md:h-[800px] lg:h-[921px] bg-surface carousel-container">
        <div
          className="carousel-track h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* Slide 1 - Hero */}
          <div className="carousel-slide relative h-full flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <Image
                src={slides[0].image}
                alt={slides[0].alt}
                fill
                className="object-cover opacity-90"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/30 to-transparent" />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-8 w-full grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container/30 text-secondary rounded-full border border-secondary/10">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  <span className="font-label text-xs font-bold uppercase tracking-widest">Clinical Excellence</span>
                </div>
                <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl text-primary leading-[1.1] tracking-tight">
                  Ancient <br /> <span className="italic font-normal text-secondary">Wisdom</span> <br /> for Modern Life.
                </h1>
                <p className="text-on-surface-variant text-lg max-w-md font-body leading-relaxed">
                  Under the expert guidance of Dr. Rachnil Kamavisdar, experience the synthesis of Vedic knowledge and clinical precision to restore your natural equilibrium.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Link href="/contact" className="bg-[#283e0d] text-white px-8 py-4 rounded-md font-label font-bold uppercase tracking-widest hover:bg-primary-container active:scale-[0.99] transition-all shadow-lg">
                    Consult Dr. Kamavisdar
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2 - Award */}
          <div className="carousel-slide relative h-full flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <Image src={slides[1].image} alt={slides[1].alt} fill className="object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-8 w-full text-center md:text-left">
              <div className="max-w-3xl space-y-6">
                <span className="font-label text-xs font-bold uppercase tracking-[0.3em] text-secondary-fixed block">{slides[1].label}</span>
                <h2 className="font-headline text-5xl md:text-7xl text-white">{slides[1].title}</h2>
                <p className="text-white/80 text-lg md:text-xl font-body leading-relaxed max-w-2xl">{slides[1].desc}</p>
              </div>
            </div>
          </div>

          {/* Slide 3 - Summit */}
          <div className="carousel-slide relative h-full flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <Image src={slides[2].image} alt={slides[2].alt} fill className="object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/40 to-transparent" />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
              <div className="max-w-2xl space-y-6">
                <span className="font-label text-xs font-bold uppercase tracking-[0.3em] text-secondary-fixed block">{slides[2].label}</span>
                <h2 className="font-headline text-5xl md:text-7xl text-white">{slides[2].title}</h2>
                <p className="text-white/80 text-lg md:text-xl font-body leading-relaxed">{slides[2].desc}</p>
              </div>
            </div>
          </div>

          {/* Slide 4 - Community */}
          <div className="carousel-slide relative h-full flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <Image src={slides[3].image} alt={slides[3].alt} fill className="object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-l from-surface via-surface/40 to-transparent" />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-8 w-full flex justify-end">
              <div className="max-w-2xl space-y-6 text-right">
                <span className="font-label text-xs font-bold uppercase tracking-[0.3em] text-secondary block">{slides[3].label}</span>
                <h2 className="font-headline text-5xl md:text-7xl text-primary">{slides[3].title}</h2>
                <p className="text-on-surface-variant text-lg md:text-xl font-body leading-relaxed">{slides[3].desc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-4">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-3 rounded-full transition-all ${i === currentSlide ? "bg-secondary w-8" : "bg-outline-variant w-3"}`}
            />
          ))}
        </div>

        {/* Arrows */}
        <button onClick={prevSlide} className="absolute left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-surface/50 backdrop-blur-sm border border-outline/10 text-primary hover:bg-primary hover:text-white transition-all shadow-md">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <button onClick={nextSlide} className="absolute right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-surface/50 backdrop-blur-sm border border-outline/10 text-primary hover:bg-primary hover:text-white transition-all shadow-md">
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </section>

      {/* Modern Vaidya Philosophy */}
      <section className="py-24 bg-surface-container-low relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-5 relative">
              <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl relative">
                <Image
                  src="/ayurvedic-treatment.png"
                  alt="Traditional Ayurvedic treatment room"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-surface-container-lowest p-8 rounded-xl shadow-xl max-w-xs border-l-4 border-secondary">
                <h4 className="font-headline text-2xl text-primary mb-2 italic">Scientific Precision</h4>
                <p className="text-on-surface-variant text-sm font-body">Merging 5000-year-old Vedic scripts with contemporary clinical protocols for measurable outcomes.</p>
              </div>
            </div>
            <div className="md:col-span-7 pt-12">
              <h2 className="font-headline text-5xl text-primary mb-8">The Modern Vaidya Philosophy</h2>
              <div className="space-y-12">
                {[
                  { icon: "menu_book", title: "Authentic Lineage", desc: "Our practice is rooted in the sacred texts, preserved through generations and applied with unwavering integrity to the modern patient's needs." },
                  { icon: "biotech", title: "Evidence-Based Care", desc: "We don't just treat symptoms; we decode your unique Prakriti using Nadi Pariksha and validate progress through clinical markers." },
                  { icon: "diversity_3", title: "Holistic Stewardship", desc: "Your journey is supported by personalized dietetics, yoga, and herbal formulations crafted from high-potency raw herbs." },
                ].map((item) => (
                  <div key={item.title} className="grid grid-cols-[auto,1fr] gap-6">
                    <span className="material-symbols-outlined text-secondary text-4xl">{item.icon}</span>
                    <div>
                      <h3 className="font-headline text-2xl text-primary mb-2">{item.title}</h3>
                      <p className="text-on-surface-variant font-body leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Heritage Therapies */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="font-label text-xs font-bold uppercase tracking-[0.3em] text-secondary block mb-4">Our Specializations</span>
              <h2 className="font-headline text-5xl text-primary">Curated Heritage Therapies</h2>
            </div>
            <Link href="/services" className="text-secondary font-label text-sm font-bold uppercase tracking-widest flex items-center gap-2 group">
              Explore All Services
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Panchakarma - Large */}
            <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-xl bg-surface-container-low min-h-[400px]">
              <div className="absolute inset-0">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqhULJWUW9dJ9ytipKQL788dLwDNNcVTNK5sweIBq-NvXq0Ehkkm6hjjRmS504kPaYORJinVWeFLS0OozR095Fj8WxywCOKwxDQG3lDFp_5cn6D5CLmDhAzK70udcYgxopW6RnmQp0smG1hULeis3DKT0-hSC4aURAaIiBOg7fpUGQ2LaBtnsqgru7yIeB7gEk_qnzBZ0WMsUHpjCJK8FFWdiLvcy4hiUMUdb7UX9fWoNsIEJH7NrA5bNWFZDYV5sg5eVd2DrUN1qj"
                  alt="Traditional Panchakarma oil therapy"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 p-8">
                <h3 className="font-headline text-3xl text-white mb-3">Panchakarma Detox</h3>
                <p className="text-white/80 font-body mb-6 max-w-sm">The five-fold purification process designed to remove deep-seated toxins and restore constitutional balance.</p>
                <span className="material-symbols-outlined text-white text-4xl">water_drop</span>
              </div>
            </div>

            {/* Nadi Pariksha */}
            <div className="bg-surface-container-high p-8 rounded-xl flex flex-col justify-between group hover:bg-secondary transition-colors duration-500">
              <div>
                <span className="material-symbols-outlined text-secondary text-4xl mb-6 group-hover:text-white">vital_signs</span>
                <h3 className="font-headline text-2xl text-primary group-hover:text-white mb-3">Nadi Pariksha</h3>
                <p className="text-on-surface-variant group-hover:text-white/80 text-sm font-body">Ancient pulse diagnosis to identify imbalances before they manifest as disease.</p>
              </div>
            </div>

            {/* Vedic Pharmacy */}
            <div className="bg-surface-container-high p-8 rounded-xl flex flex-col justify-between group hover:bg-secondary transition-colors duration-500">
              <div>
                <span className="material-symbols-outlined text-secondary text-4xl mb-6 group-hover:text-white">medication</span>
                <h3 className="font-headline text-2xl text-primary group-hover:text-white mb-3">Vedic Pharmacy</h3>
                <p className="text-on-surface-variant group-hover:text-white/80 text-sm font-body">Custom-blended herbal formulations using raw, ethically sourced botanicals.</p>
              </div>
            </div>

            {/* Marma Chikitsa */}
            <div className="md:col-span-2 bg-surface-container p-8 rounded-xl flex items-center gap-8 relative overflow-hidden group">
              <div className="relative z-10 flex-1">
                <h3 className="font-headline text-2xl text-primary mb-3">Marma Chikitsa</h3>
                <p className="text-on-surface-variant text-sm font-body max-w-xs">Therapeutic stimulation of 107 vital energy points to release blocked Prana and induce healing.</p>
              </div>
              <div className="relative z-10 w-32 h-32 rounded-lg overflow-hidden shrink-0">
                <Image
                  src="/ayurvedic-herbs.png"
                  alt="Traditional Ayurvedic herbs and brass vessels"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="absolute -right-4 -bottom-4 material-symbols-outlined text-8xl text-primary/5 group-hover:rotate-12 transition-transform">self_improvement</span>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews - Real Testimonials */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
          <span className="material-symbols-outlined text-[60rem]">filter_vintage</span>
        </div>
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <svg className="w-7 h-7" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg>
              <span className="font-headline text-4xl font-bold">5.0</span>
              <div className="flex text-[#FBBC05]">
                {[...Array(5)].map((_, i) => (
                  <span key={`h-${i}`} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
            </div>
            <span className="font-label text-xs font-bold uppercase tracking-[0.4em] text-secondary-fixed mb-4 block">Patient Testimonials</span>
            <h2 className="font-headline text-5xl text-white">What Our Patients Say</h2>
            <p className="text-white/60 text-sm mt-2">Verified reviews from <a href="https://maps.app.goo.gl/nfR5sUP8iJvBiGrj9" target="_blank" rel="noopener noreferrer" className="text-secondary-fixed hover:underline">Google Maps</a></p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {googleReviews.map((t) => (
              <div key={t.name} className="bg-primary-container p-8 rounded-xl border border-white/10">
                <div className="flex gap-1 text-[#FBBC05] mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={`s-${t.initials}-${i}`} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="font-body text-lg italic mb-8 text-white/90 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${t.bgColor} flex items-center justify-center text-white font-bold text-sm`}>
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="font-label font-bold text-sm uppercase">{t.name}</h4>
                    <p className="text-xs text-secondary-fixed uppercase tracking-wider">{t.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Review CTA */}
          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 mb-1 justify-center md:justify-start">
                <svg className="w-6 h-6" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg>
                <span className="font-bold text-xl">5.0/5</span>
              </div>
              <p className="text-xs font-label uppercase tracking-widest opacity-70">Based on 6 Google Reviews</p>
            </div>
            <div className="h-12 w-px bg-white/20 hidden md:block" />
            <a
              href="https://maps.app.goo.gl/nfR5sUP8iJvBiGrj9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-secondary-fixed font-label text-sm font-bold uppercase tracking-widest hover:underline"
            >
              <span className="material-symbols-outlined">open_in_new</span>
              View All Reviews on Google
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <h2 className="font-headline text-5xl md:text-6xl text-primary mb-8">
            Begin Your Path to <span className="italic">Equilibrium</span>
          </h2>
          <p className="text-on-surface-variant text-xl font-body mb-12 max-w-2xl mx-auto leading-relaxed">
            Consultations are available both in-person at our clinic and via secure global video conference. Take the first step toward lasting wellness.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/contact" className="w-full sm:w-auto bg-[#283e0d] text-white px-12 py-5 rounded-md font-label font-bold uppercase tracking-widest shadow-xl hover:bg-primary-container active:scale-[0.99] transition-all">
              Schedule Consultation
            </Link>
            <Link href="/contact" className="w-full sm:w-auto bg-transparent text-secondary border-b-2 border-secondary/20 hover:border-secondary px-4 py-2 font-label font-bold uppercase tracking-widest transition-all">
              Contact Support
            </Link>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-transparent pointer-events-none" />
      </section>
    </>
  );
}
