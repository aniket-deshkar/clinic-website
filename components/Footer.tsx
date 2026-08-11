import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#182a0b] text-[#fcf9f0] border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full px-8 lg:px-12 py-16 max-w-7xl mx-auto">
        {/* Brand */}
        <div className="space-y-6">
          <div className="text-lg font-headline text-[#775a19]">
            Shri Vyankatesha Ayurved Pratishthan
          </div>
          <p className="text-[#fcf9f0]/60 font-body text-sm leading-relaxed mb-2">
            Preserving the sanctity of Ayurveda through clinical excellence and
            ancient lineage.
          </p>
          <p className="text-[#fcf9f0]/40 font-body text-xs leading-relaxed">
            Gitanjali Housing Society, Manish Nagar, Nagpur, Maharashtra 440037
          </p>
          <p className="text-[#fcf9f0]/40 font-body text-xs">
            <a href="tel:08830395840" className="hover:text-[#775a19] transition-colors">08830395840</a>
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-[#fcf9f0]/80 hover:text-[#775a19] transition-colors"
            >
              <span className="material-symbols-outlined">public</span>
            </a>
            <a
              href="#"
              className="text-[#fcf9f0]/80 hover:text-[#775a19] transition-colors"
            >
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[#775a19] font-label text-xs font-bold uppercase tracking-widest mb-6">
            Quick Links
          </h4>
          <ul className="space-y-4">
            <li>
              <Link
                href="/contact"
                className="text-[#fcf9f0]/80 hover:text-[#775a19] transition-colors font-label text-xs uppercase tracking-widest"
              >
                Clinic Location
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-[#fcf9f0]/80 hover:text-[#775a19] transition-colors font-label text-xs uppercase tracking-widest"
              >
                Contact Info
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-[#fcf9f0]/80 hover:text-[#775a19] transition-colors font-label text-xs uppercase tracking-widest"
              >
                About Us
              </Link>
            </li>
            <li>
              <a
                href="#"
                className="text-[#fcf9f0]/80 hover:text-[#775a19] transition-colors font-label text-xs uppercase tracking-widest"
              >
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-[#775a19] font-label text-xs font-bold uppercase tracking-widest mb-6">
            Social
          </h4>
          <ul className="space-y-4">
            <li>
              <a
                href="#"
                className="text-[#fcf9f0]/80 hover:text-[#775a19] transition-colors font-label text-xs uppercase tracking-widest"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#fcf9f0]/80 hover:text-[#775a19] transition-colors font-label text-xs uppercase tracking-widest"
              >
                YouTube
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-[#775a19] font-label text-xs font-bold uppercase tracking-widest mb-6">
            Newsletter
          </h4>
          <p className="text-[#fcf9f0]/60 text-xs mb-4 uppercase tracking-wider">
            Join our circle for seasonal Ayurvedic wisdom.
          </p>
          <div className="flex">
            <input
              className="bg-[#2d401f] border-none text-xs w-full focus:ring-1 focus:ring-[#775a19] text-white px-3 py-2 outline-none"
              placeholder="EMAIL"
              type="email"
            />
            <button className="bg-[#775a19] text-white px-4 py-2 shrink-0">
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-8 text-center">
        <p className="text-[#fcf9f0]/40 font-label text-[10px] uppercase tracking-[0.2em]">
          © 2026 Shri Vyankatesha Ayurved Pratishthan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
