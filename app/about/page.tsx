import Image from "next/image";

export const metadata = {
  title: "About Us | Shri Vyankatesha Ayurved Pratishthan",
  description: "Discover our sacred lineage, heritage roots, and modern clinical sanctuary.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center pt-20 pb-32 px-8 max-w-7xl mx-auto jaali-pattern">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 z-10">
            <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">Our Sacred Lineage</span>
            <h1 className="font-headline text-5xl lg:text-7xl text-primary leading-tight mb-8">
              Ancient wisdom, <br />
              <span className="italic text-secondary">modern precision.</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Shri Vyankatesha Ayurved Pratishthan is more than a clinic; it is a sanctuary where the profound traditions of Ayurveda meet the rigors of modern clinical science. Founded on generations of healing, we curate wellness for the contemporary soul.
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/doctor-rachnil.jpg"
                alt="Dr. Rachnil Kamavisdar"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-12 -left-12 w-48 h-48 opacity-20 botanical-overlay hidden md:block">
              <span className="material-symbols-outlined text-[10rem] text-primary">potted_plant</span>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage & Lineage */}
      <section className="bg-surface-container-low py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3">
              <h2 className="font-headline text-4xl text-primary mb-6">The Journey of a Healer</h2>
              <div className="w-20 h-1 bg-secondary mb-8" />
              <blockquote className="italic text-xl text-on-surface-variant leading-relaxed">
                &ldquo;Healing is not merely the absence of disease, but the harmonious flow of consciousness within the body.&rdquo;
              </blockquote>
            </div>
            <div className="lg:w-2/3 space-y-8 text-on-surface-variant leading-relaxed text-lg">
              <p>
                The story of Shri Vyankatesha Ayurved Pratishthan began with Dr. Rachnil Kamavisdar&apos;s vision to bridge the gap between traditional Ayurvedic wisdom and modern clinical needs. Located in Manish Nagar, Nagpur, the clinic has become a trusted sanctuary where patients receive personalized care rooted in authentic Ayurvedic principles.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                <div className="bg-surface p-8 rounded-lg shadow-sm">
                  <span className="material-symbols-outlined text-secondary mb-4 block text-3xl">history_edu</span>
                  <h3 className="font-headline text-xl text-primary mb-2">Heritage Roots</h3>
                  <p className="text-base">Rooted in four generations of traditional Ayurvedic practice, preserving rare manuscripts and authentic formulations.</p>
                </div>
                <div className="bg-surface p-8 rounded-lg shadow-sm">
                  <span className="material-symbols-outlined text-secondary mb-4 block text-3xl">public</span>
                  <h3 className="font-headline text-xl text-primary mb-2">Global Growth</h3>
                  <p className="text-base">Taking Indian wisdom to the international stage, participating in global summits and clinical research collaborations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Sanctuary (Gallery) */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl text-primary mb-4">The Sanctuary</h2>
          <p className="text-on-surface-variant uppercase tracking-widest text-sm font-medium">Explore Our Clinical Space</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[800px]">
          <div className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-xl group min-h-[300px]">
            <Image src="/ayurvedic-treatment.png" alt="Traditional Ayurvedic treatment" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors" />
          </div>
          <div className="md:col-span-2 relative overflow-hidden rounded-xl group min-h-[200px]">
            <Image src="/ayurvedic-herbs.png" alt="Herbs and spices" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
          <div className="relative overflow-hidden rounded-xl group min-h-[200px]">
            <Image src="/clinic-interior.png" alt="Clinic interior" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
          <div className="relative overflow-hidden rounded-xl group min-h-[200px]">
            <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfMnL9vdyGx7XljS4dLEMC5byWs2gbW-dFBGgMasKaaDqvZ48ZG0S3BK_TFfi00K7Syz0ypsu1GWlCeHAnmRWFgpFeEgMA08WdCjhtitpUUxq9tvnx7GkDxQr0NG741UQ8KvCy_imVEuNIqu_rJpgS3zbN7ecxsLGsQ-KIpyz27a0xlVD0eTuGpl-rrBdqBW_kim2EDroqHQPzEr8ew0xpmrYKaO1um848kX5EiK3FOrPPsl2iQA5zEfjU-DCoNnuxBzGC2FQ5NYMP" alt="Doctor consulting" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
        </div>
      </section>

      {/* Social Media — Instagram & YouTube */}
      <section className="bg-primary py-32 px-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined text-[30rem] text-surface">eco</span>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="font-headline text-4xl text-surface mb-4">Follow Dr. Rachnil&apos;s Journey</h2>
              <p className="text-on-primary-container text-lg">Daily Ayurvedic insights, patient stories, and wellness tips on Instagram.</p>
            </div>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/vd.rachnil/" target="_blank" rel="noopener noreferrer" className="text-surface hover:text-secondary-fixed transition-colors flex items-center gap-2">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                <span className="font-label font-bold text-sm uppercase tracking-wider">@vd.rachnil</span>
              </a>
            </div>
          </div>

          {/* Instagram Embeds Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Instagram Post Embed 1 */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden border border-white/20 group hover:bg-white/15 transition-all">
              <div className="p-4">
                <iframe
                  src="https://www.instagram.com/vd.rachnil/embed"
                  className="w-full rounded-lg border-0"
                  style={{ minHeight: '480px' }}
                  loading="lazy"
                  title="Dr. Rachnil Instagram"
                  allowTransparency
                />
              </div>
            </div>

            {/* Instagram Profile CTA */}
            <a href="https://www.instagram.com/vd.rachnil/" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] rounded-xl p-8 flex flex-col justify-between group hover:scale-[1.02] transition-transform border border-white/20">
              <div>
                <svg className="w-12 h-12 text-white mb-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                <h3 className="font-headline text-3xl text-white mb-3">@vd.rachnil</h3>
                <p className="text-white/80 text-sm leading-relaxed mb-6">Daily posts on Ayurvedic remedies, patient success stories, treatment reels, and wellness tips from Dr. Rachnil Kamavisdar.</p>
              </div>
              <div className="flex items-center gap-2 text-white font-label font-bold text-sm uppercase tracking-widest">
                Follow on Instagram
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </div>
            </a>

            {/* YouTube / Content Card */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-full overflow-hidden relative border-2 border-secondary-fixed">
                    <Image src="/doctor-rachnil.jpg" alt="Dr. Rachnil" fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-surface font-bold">Dr. Rachnil Kamavisdar</p>
                    <p className="text-on-primary-container text-xs">Ayurvedic Practitioner</p>
                  </div>
                </div>
                <div className="space-y-4 mb-6">
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-symbols-outlined text-[#FF0000] text-sm">play_circle</span>
                      <span className="text-white/60 text-xs uppercase tracking-wider">Reels</span>
                    </div>
                    <p className="text-white/90 text-sm">Ayurvedic tips, treatment processes, and patient recovery journeys — shared regularly as Instagram Reels</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-symbols-outlined text-secondary-fixed text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>article</span>
                      <span className="text-white/60 text-xs uppercase tracking-wider">Posts</span>
                    </div>
                    <p className="text-white/90 text-sm">Educational carousel posts on seasonal routines, diet tips, and child health awareness</p>
                  </div>
                </div>
              </div>
              <a
                href="https://www.instagram.com/vd.rachnil/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg transition-colors font-label font-bold text-sm uppercase tracking-widest"
              >
                View All Content
                <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
