import { Link } from 'react-router-dom';
import { Globe, Share2, MessageCircle, MapPin, Mail, Phone } from 'lucide-react';
import { ROUTES } from '@constants/routePaths';

export default function Footer() {
  return (
    <footer className="mt-24 bg-secondary text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-brand text-lg font-black text-white">
              F
            </span>
            <span className="text-lg font-extrabold">
              Food<span className="text-primary">Express</span>
            </span>
          </div>
          <p className="max-w-xs text-sm text-white/60">
            Fresh meals from your favorite local kitchens, delivered fast — every single day.
          </p>
          <div className="mt-5 flex gap-3">
            {[Globe, Share2, MessageCircle].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">Company</h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li><Link to={ROUTES.ABOUT} className="hover:text-primary">About us</Link></li>
            <li><Link to={ROUTES.CONTACT} className="hover:text-primary">Contact</Link></li>
            <li><a href="#" className="hover:text-primary">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">Support</h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li><Link to={ROUTES.ORDERS} className="hover:text-primary">Track order</Link></li>
            <li><a href="#" className="hover:text-primary">Help center</a></li>
            <li><a href="#" className="hover:text-primary">Refund policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">Reach us</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Chennai, India</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> support@foodexpress.app</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +91 98765 43210</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Food Express. All rights reserved.
      </div>
    </footer>
  );
}
