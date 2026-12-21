
import { useState } from 'react';
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  ChevronRight,
  CalendarDays,
} from 'lucide-react';

interface HeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

const navigationItems = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About Hotel', href: '/about/' },
  { id: 'hotels', label: 'Hotel Rooms', href: '/rooms/' },
  { id: 'facilities', label: 'Hotel Facilities', href: '/facilities/' },
  { id: 'banquet', label: 'Banquet Hall', href: '/banquet-hall-ludhiana/' },
  { id: 'conference', label: 'Conference Room', href: '/conference-room-ludhiana/' },
  { id: 'wedding', label: 'Wedding & Events', href: '/wedding-and-events/' },
  { id: 'around', label: 'Around Us', href: '/around-us/' },
  { id: 'contact', label: 'Contact', href: '/contact/' },
];

const phoneNumber = '+917814391779';

const whatsappLink =
  'https://wa.me/917814391779?text=' +
  encodeURIComponent(
    'Hello Hotel Green Garden! I would like to enquire about room availability, booking rates and hotel facilities in Ludhiana.'
  );

const bookingLink = '/#booking';

export default function Header({
  currentSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">

      {/* LOCAL BUSINESS INFORMATION STRIP */}
      <div className="hidden bg-[#123B2D] text-white sm:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">

          <p className="font-medium tracking-wide">
            Hotel Green Garden | Tajpur Road, Ludhiana, Punjab
          </p>

          <div className="flex items-center gap-5">

            <a
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#D8B66A]"
              aria-label="Call Hotel Green Garden for hotel room bookings"
            >
              <Phone size={14} aria-hidden="true" />
              78143-91779
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#D8B66A]"
              aria-label="Contact Hotel Green Garden on WhatsApp"
            >
              <MessageCircle size={14} aria-hidden="true" />
              WhatsApp Enquiry
            </a>

          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <nav
        className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >

        <div className="flex min-h-20 items-center justify-between gap-2 py-3 sm:min-h-24">

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen((previous) => !previous)
            }
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-[#123B2D] transition-colors hover:bg-emerald-50 md:hidden"
            aria-label={
              mobileMenuOpen
                ? 'Close main navigation'
                : 'Open main navigation'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="hotel-main-mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>

          {/* HOTEL LOGO AND BRAND */}
          <a
            href="/"
            onClick={closeMobileMenu}
            className="group flex min-w-0 shrink-0 items-center gap-2 sm:gap-3"
            aria-label="Hotel Green Garden Ludhiana homepage"
          >
            <img
              src="/GREEN%20GARDEN%20LOGO%20PNG.png"
              alt="Hotel Green Garden official logo, Ludhiana"
              width="80"
              height="80"
              fetchPriority="high"
              decoding="async"
              className="h-14 w-14 shrink-0 object-contain transition-transform group-hover:scale-105 sm:h-20 sm:w-20"
            />

            <div className="flex min-w-0 flex-col">
              <span className="whitespace-nowrap text-sm font-bold tracking-wide text-[#123B2D] sm:text-xl">
                HOTEL GREEN GARDEN
              </span>

              <span className="mt-1 text-[10px] font-bold tracking-[0.2em] text-[#B38B42] sm:text-xs">
                LUDHIANA, PUNJAB
              </span>

              <span className="hidden text-[10px] text-gray-500 sm:block">
                Tajpur Road
              </span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-2 md:flex lg:gap-3 xl:gap-4">

            {navigationItems.map((item) => {
              const isActive = currentSection === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap border-b-2 pb-2 text-xs font-semibold transition-colors lg:text-sm ${
                    isActive
                      ? 'border-[#B38B42] text-[#123B2D]'
                      : 'border-transparent text-gray-600 hover:border-[#D8B66A] hover:text-[#123B2D]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

          </div>

          {/* DESKTOP BOOK NOW BUTTON */}
          <a
            href={bookingLink}
            className="hidden shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D8B66A] px-3 py-3 text-xs font-extrabold tracking-wide text-[#123B2D] shadow-md transition-all hover:bg-[#E7CB8B] hover:shadow-lg lg:px-4 md:inline-flex"
            aria-label="Book a room at Hotel Green Garden"
          >
            <CalendarDays size={17} aria-hidden="true" />
            BOOK NOW
          </a>

          {/* MOBILE BOOK NOW BUTTON */}
          <a
            href={bookingLink}
            onClick={closeMobileMenu}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#D8B66A] px-3 py-3 text-[11px] font-extrabold tracking-wide text-[#123B2D] shadow-md transition-colors hover:bg-[#E7CB8B] md:hidden"
            aria-label="Book a room at Hotel Green Garden"
          >
            <CalendarDays size={16} aria-hidden="true" />
            BOOK NOW
          </a>

        </div>

        {/* MOBILE NAVIGATION MENU */}
        {mobileMenuOpen && (
          <div
            id="hotel-main-mobile-navigation"
            className="max-h-[75vh] overflow-y-auto border-t border-[#D8B66A]/30 bg-white py-3 md:hidden"
          >

            <div className="flex flex-col gap-1">

              {navigationItems.map((item) => {
                const isActive = currentSection === item.id;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={closeMobileMenu}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg border-l-4 px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border-[#B38B42] bg-emerald-50 text-[#123B2D]'
                        : 'border-transparent text-gray-700 hover:bg-gray-50 hover:text-[#123B2D]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      size={16}
                      className="text-gray-400"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}

            </div>

            {/* MOBILE CALL AND WHATSAPP ACTIONS */}
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 px-2 pt-4">

              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#123B2D] px-3 py-3 text-xs font-bold text-white transition-colors hover:bg-[#1D5943]"
                aria-label="Call Hotel Green Garden Ludhiana"
              >
                <Phone size={16} aria-hidden="true" />
                Call Now
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#D8B66A] px-3 py-3 text-xs font-bold text-[#123B2D] transition-colors hover:bg-[#E7CB8B]"
                aria-label="WhatsApp Hotel Green Garden Ludhiana"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp
              </a>

            </div>

          </div>
        )}

      </nav>

    </header>
  );
}
