
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react';

interface FooterProps {
  onNavigate?: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps = {}) {
  return (
    <footer className="bg-slate-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* HOTEL LOGO AND DESCRIPTION */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <img
                src="/GREEN%20GARDEN%20LOGO%20PNG.png"
                alt="Hotel Green Garden Ludhiana Logo"
                className="h-20 w-20 object-contain"
              />

              <div className="flex flex-col justify-center">
                <span className="text-lg font-bold text-white tracking-wide leading-tight">
                  HOTEL GREEN GARDEN
                </span>

                <span className="text-xs font-medium text-emerald-400 tracking-widest">
                  LUDHIANA
                </span>
              </div>
            </div>

            <p className="text-gray-400 mb-5">
              Experience comfortable accommodations in Ludhiana.
              Your comfort is our priority.
            </p>

            {/* SOCIAL MEDIA LINKS */}
            <div className="flex flex-wrap items-center gap-4">

              <a
                href="https://www.facebook.com/share/1GeLCVSrS9/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-400 hover:text-emerald-400 transition-colors"
              >
                <Facebook size={21} />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-gray-400 hover:text-emerald-400 transition-colors"
              >
                <Twitter size={21} />
              </a>

              <a
                href="https://www.instagram.com/hotelgreengarden_?igsh=MWhkMWVuOHFpaHhtaQ=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hotel Green Garden Instagram"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors"
              >
                <Instagram size={21} />
                <span className="text-sm font-medium">
                  @hotelgreengarden_
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/hotel-green-garden-8311703ba/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-emerald-400 transition-colors"
              >
                <Linkedin size={21} />
              </a>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-400">

              <li>
                <button
                  onClick={() => onNavigate?.('about')}
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  About Us
                </button>
              </li>

              <li>
                <button
                  onClick={() => onNavigate?.('hotels')}
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Our Rooms
                </button>
              </li>

              <li>
                <button
                  onClick={() => onNavigate?.('facilities')}
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Facilities
                </button>
              </li>

              <li>
                <button
                  onClick={() => onNavigate?.('around')}
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Around Us
                </button>
              </li>

              <li>
                <button
                  onClick={() => onNavigate?.('contact')}
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Contact
                </button>
              </li>

            </ul>
          </div>

          {/* OUR SERVICES AND SEO LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              Our Services
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>In-House Restaurant</li>
              <li>Swimming Pool</li>
              <li>Garden and Lawn</li>
              <li>Live Singing and Entertainment</li>

              <li className="pt-2">
                <a
                  href="/banquet-hall-ludhiana/"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Banquet Hall in Ludhiana
                </a>
              </li>

              <li>
                <a
                  href="/conference-room-ludhiana/"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Conference Room in Ludhiana
                </a>
              </li>

              <li>
                <a
                  href="/wedding-and-events/"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Wedding & Events in Ludhiana
                </a>
              </li>

            </ul>
          </div>

          {/* CONTACT INFORMATION */}
          <div>
            <h3 className="text-lg font-bold mb-4">
              Contact Us
            </h3>

            <ul className="space-y-4 text-gray-400">

              {/* PHONE */}
              <li className="flex items-start gap-2">
                <Phone
                  size={18}
                  className="mt-1 flex-shrink-0"
                />

                <a
                  href="tel:+917814391779"
                  className="hover:text-emerald-400 transition-colors"
                >
                  78143-91779
                </a>
              </li>

              {/* EMAIL */}
              <li className="flex items-start gap-2">
                <Mail
                  size={18}
                  className="mt-1 flex-shrink-0"
                />

                <a
                  href="mailto:hotelgreengarden0112@gmail.com"
                  className="hover:text-emerald-400 transition-colors break-all"
                >
                  hotelgreengarden0112@gmail.com
                </a>
              </li>

              {/* ADDRESS */}
              <li className="flex items-start gap-2">
                <MapPin
                  size={18}
                  className="mt-1 flex-shrink-0"
                />

                <span>
                  Hotel Green Garden, Opp. HDFC Bank,
                  Tajpur Road, Guru Ram Das Nagar,
                  Bhamian Khurd, Ludhiana,
                  Punjab 141015, India
                </span>
              </li>

            </ul>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            &copy; 2026 HOTEL GREEN GARDEN. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
