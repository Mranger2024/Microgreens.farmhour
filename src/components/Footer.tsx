import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck, Award } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0c2415] text-emerald-100/70 border-t border-emerald-950/40">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="space-y-5">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logob.png" alt="FarmHour Logo" className="w-36 object-contain" />
          </Link>
          <p className="text-xs text-emerald-100/60 leading-relaxed">
            FarmHour is Andhra Pradesh's premium D2C health-tech food brand. We grow nutrient-dense microgreens in hygenic, soil-free indoor farms and deliver them to your doorstep within hours of harvest.
          </p>

          {/* Trust badges */}
          <div className="flex gap-2 pt-2">
            <div className="flex items-center gap-2.5 bg-white px-2 py-2 rounded-xl border border-slate-200 shadow-sm">
              <img src="/fssai.png" alt="FSSAI Logo" className="h-7 object-contain" />
              <div className="flex flex-col">
                <span className="text-[7px] text-slate-500 leading-none uppercase tracking-wider font-bold">License No.</span>
                <span className="text-[9px] font-extrabold text-slate-900 leading-none mt-1">xxxxxxxxxxxxxx</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 bg-white px-2 py-2 rounded-xl border border-slate-200 shadow-sm">
              <img src="/msme.png" alt="MSME Logo" className="h-7 object-contain" />
              <div className="flex flex-col">
                <span className="text-[7px] text-slate-500 leading-none uppercase tracking-wider font-bold">MSME Reg No.</span>
                <span className="text-[9px] font-extrabold text-slate-900 leading-none mt-1">UDYAM-AP-01-XXXX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sitemap */}
        <div>
          <h4 className="font-heading text-sm font-extrabold text-white uppercase tracking-wider mb-6">
            Quick Links
          </h4>
          <ul className="space-y-3.5 text-xs">
            <li>
              <Link href="/" className="hover:text-brand-secondary transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-brand-secondary transition-colors">Shop Fresh Packs</Link>
            </li>
            <li>
              <Link href="/subscriptions" className="hover:text-brand-secondary transition-colors">Subscription Plans</Link>
            </li>
            <li>
              <Link href="/what-are-microgreens" className="hover:text-brand-secondary transition-colors">What are Microgreens?</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand-secondary transition-colors">Our Story & Mission</Link>
            </li>
            <li>
              <Link href="/blogs" className="hover:text-brand-secondary transition-colors">Wellness Blogs</Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-brand-secondary transition-colors">Frequently Asked Questions</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-heading text-sm font-extrabold text-white uppercase tracking-wider mb-6">
            Contact & Location
          </h4>
          <ul className="space-y-4 text-xs">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1.5">
                <span>
                  <strong className="text-white">Nellore Office:</strong>
                  <br />
                  Mini Bypass Road, Nellore, AP - 524003
                </span>
                <span>
                  <strong className="text-white">Kavali Hub:</strong>
                  <br />
                  GNT Road, Kavali, AP - 524201
                </span>
              </div>
            </li>
            <li className="flex  items-start gap-3">
              <Phone className="w-4 h-4 text-brand-secondary" />
              <div className="flex flex-col  gap-1.5">
                <a href="tel:+918688440114" className="hover:text-brand-secondary transition-colors">
                  +91 86884 40114
                </a>
                <a href="tel:+916303101409" className="hover:text-brand-secondary transition-colors">
                  +91 63031 01409
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-brand-secondary" />
              <a href="mailto:microgreens@farmhour.in" className="hover:text-brand-secondary transition-colors">
                microgreens@farmhour.in
              </a>
            </li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="font-heading text-sm font-extrabold text-white uppercase tracking-wider mb-6">
            Legal & Support
          </h4>
          <ul className="space-y-3.5 text-xs">
            <li>
              <Link href="/privacy-policy" className="hover:text-brand-secondary transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-brand-secondary transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/delivery-policy" className="hover:text-brand-secondary transition-colors">
                Shipping & Delivery Policy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-secondary transition-colors">
                Support Desk
              </Link>
            </li>
            <li className="pt-4 text-[10px] text-emerald-100/40 leading-normal">
              Note: All our greens are cultivated in soil-free water medium with zero pesticides or growth hormones. Tested regularly for biological impurities.
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="border-t border-emerald-950/40 bg-[#06140b] py-6 text-center text-xs text-emerald-100/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {currentYear} FarmHour Microgreens. All Rights Reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-brand-secondary transition-colors cursor-pointer">Nellore</span>
            <span>•</span>
            <span className="hover:text-brand-secondary transition-colors cursor-pointer">Kavali</span>
            <span>•</span>
            <span className="hover:text-slate-400">Andhra Pradesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
