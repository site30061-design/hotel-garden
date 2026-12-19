import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  BedDouble,
  Utensils,
  Waves,
  Trees,
  CarFront,
  CalendarDays,
  Presentation,
  Home,
  ArrowUpRight,
  Navigation,
} from 'lucide-react';

interface FooterProps {
  onNavigate?: (section: string) => void;
}

const phoneNumber = '917814391779';
const displayPhone = '78143-91779';
const email = 'hotelgreengarden0112@gmail.com';

const whatsappLink =
  'https://wa.me/917814391779?text=' +
  encodeURIComponent(
    'Hello Hotel Green Garden! I would like to enquire about room availability, booking rates and hotel facilities in Ludhiana.'
  );

const mapsDirectionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Hotel+Green+Garden%2C+Opp.+HDFC+Bank%2C+Tajpur+Road%2C+Bhamian+Khurd%2C+Ludhiana%2C+Punjab+141015';

const mapsSearchUrl =
  'https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Opp+HDFC+Bank+Tajpur+Road+Bhamian+Khurd+Ludhiana+Punjab+141015';

const quickLinks = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'About Hotel Green Garden', href: '/about/' },
  { label: 'Hotel Rooms in Ludhiana', href: '/rooms/' },
  { label: 'Hotel Facilities', href: '/facilities/' },
  { label: 'Places Around Our Hotel', href: '/around-us/' },
  { label: 'Contact & Location', href: '/contact/' },
];

const serviceLinks = [
  {
    label: 'Banquet Hall in Ludhiana',
    href: '/banquet-hall-ludhiana/',
    icon: CalendarDays,
  },
  {
    label: 'Conference Room in Ludhiana',
    href: '/conference-room-ludhiana/',
    icon: Presentation,
  },
  {
    label: 'Wedding & Events in Ludhiana',
    href: '/wedding-and-events/',
    icon: CalendarDays,
  },
];

const facilities = [
  { label: '17 Comfortable Hotel Rooms', icon: BedDouble },
  { label: 'In-House Pure Vegetarian Restaurant', icon: Utensils },
  { label: 'Swimming Pool', icon: Waves },
  { label: 'Garden and Lawn Area', icon: Trees },
  { label: 'Indoor Parking Facility', icon: CarFront },
];

export default function Footer(_props: FooterProps = {}) {
  return (
    <footer
      className="mt-20 bg-[#123B2D] text-white"
      aria-label="Hotel Green Garden website footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* HOTEL BRAND AND LOCAL SEO DESCRIPTION */}
          <div>
            <a
              href="/"
              aria-label="Hotel Green Garden Ludhiana Home"
              className="inline-flex items-center gap-4 mb-6"
            >
              <img
                src="/GREEN%20GARDEN%20LOGO%20PNG.png"
                alt="Hotel Green Garden Ludhiana official logo"
                width="80"
                height="80"
                loading="lazy"
                className="h-20 w-20 object-contain"
              />

              <div>
                <span className="block text-lg font-bold tracking-wide leading-tight">
                  HOTEL GREEN GARDEN
                </span>
                <span className="block text-xs font-semibold text-[#D8B66A] tracking-[0.2em] mt-1">
                  LUDHIANA, PUNJAB
                </span>
              </div>
            </a>

            <p className="text-sm leading-7 text-gray-300 mb-5">
              Hotel Green Garden is a hotel in Ludhiana, located on
              Tajpur Road near HDFC Bank in Bhamian Khurd. Our property
              offers comfortable accommodation, a pure vegetarian
              restaurant, swimming pool, banquet hall, conference room
              and spaces for family and social events.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire with Hotel Green Garden on WhatsApp"
              className="inline-flex items-center gap-2 rounded-md bg-[#D8B66A] px-4 py-3 text-sm font-bold text-[#123B2D] hover:bg-[#E7CB8B] transition-colors"
            >
              <MessageCircle size={18} />
              WhatsApp Enquiry
              <ArrowUpRight size={15} />
            </a>

            {/* SOCIAL MEDIA */}
            <div className="mt-7">
              <h3 className="text-sm font-bold text-white mb-3">
                Follow Hotel Green Garden
              </h3>

              <div className="flex items-center gap-5">

                <a
                  href="https://www.facebook.com/share/1GeLCVSrS9/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hotel Green Garden on Facebook"
                  className="text-gray-300 hover:text-[#D8B66A] transition-colors"
                >
                  <Facebook size={21} />
                </a>

                <a
                  href="https://www.instagram.com/hotelgreengarden_?igsh=MWhkMWVuOHFpaHhtaQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hotel Green Garden on Instagram"
                  className="text-gray-300 hover:text-[#D8B66A] transition-colors"
                >
                  <Instagram size={21} />
                </a>

                <a
                  href="https://www.linkedin.com/in/hotel-green-garden-8311703ba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hotel Green Garden on LinkedIn"
                  className="text-gray-300 hover:text-[#D8B66A] transition-colors"
                >
                  <Linkedin size={21} />
                </a>

              </div>
            </div>
          </div>

          {/* QUICK INTERNAL LINKS */}
          <nav aria-label="Quick navigation">
            <h2 className="text-lg font-bold mb-6 text-[#D8B66A]">
              Explore Our Hotel
            </h2>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-[#D8B66A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* HOTEL FACILITIES AND SERVICES */}
          <div>
            <h2 className="text-lg font-bold mb-6 text-[#D8B66A]">
              Hotel Facilities
            </h2>

            <ul className="space-y-4 mb-7">
              {facilities.map((facility) => {
                const Icon = facility.icon;

                return (
                  <li
                    key={facility.label}
                    className="flex items-start gap-3 text-sm text-gray-300"
                  >
                    <Icon
                      size={17}
                      className="mt-0.5 flex-shrink-0 text-[#D8B66A]"
                      aria-hidden="true"
                    />
                    <span>{facility.label}</span>
                  </li>
                );
              })}
            </ul>

            <h3 className="text-base font-bold mb-4 text-[#D8B66A]">
              Events & Business
            </h3>

            <ul className="space-y-4">
              {serviceLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="flex items-start gap-3 text-sm text-gray-300 hover:text-[#D8B66A] transition-colors"
                    >
                      <Icon
                        size={17}
                        className="mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* HOTEL CONTACT DETAILS */}
          <address className="not-italic">
            <h2 className="text-lg font-bold mb-6 text-[#D8B66A]">
              Contact Hotel Green Garden
            </h2>

            <ul className="space-y-5">

              {/* PHONE */}
              <li className="flex items-start gap-3">
                <Phone
                  size={19}
                  className="mt-1 flex-shrink-0 text-[#D8B66A]"
                  aria-hidden="true"
                />

                <div>
                  <span className="block text-xs text-gray-400 mb-1">
                    Call for Room Booking & Enquiries
                  </span>

                  <a
                    href={`tel:+${phoneNumber}`}
                    className="text-sm text-gray-200 hover:text-[#D8B66A] transition-colors"
                  >
                    {displayPhone}
                  </a>
                </div>
              </li>

              {/* EMAIL */}
              <li className="flex items-start gap-3">
                <Mail
                  size={19}
                  className="mt-1 flex-shrink-0 text-[#D8B66A]"
                  aria-hidden="true"
                />

                <div>
                  <span className="block text-xs text-gray-400 mb-1">
                    Email
                  </span>

                  <a
                    href={`mailto:${email}`}
                    className="text-sm text-gray-200 hover:text-[#D8B66A] break-all transition-colors"
                  >
                    {email}
                  </a>
                </div>
              </li>

              {/* ADDRESS AND GOOGLE MAPS */}
              <li className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="mt-1 flex-shrink-0 text-[#D8B66A]"
                  aria-hidden="true"
                />

                <div>
                  <span className="block text-xs text-gray-400 mb-1">
                    Hotel Address
                  </span>

                  <p className="text-sm leading-6 text-gray-200">
                    Hotel Green Garden, Opp. HDFC Bank,
                    Tajpur Road, Guru Ram Das Nagar,
                    Bhamian Khurd, Ludhiana,
                    Punjab 141015, India.
                  </p>

                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Get directions to Hotel Green Garden on Google Maps"
                    className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-[#D8B66A] hover:text-white transition-colors"
                  >
                    <Navigation size={16} />
                    Get Directions
                    <ArrowUpRight size={14} />
                  </a>

                  <a
                    href={mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 mt-3 text-sm text-gray-300 hover:text-[#D8B66A] transition-colors"
                  >
                    <MapPin size={16} />
                    View on Google Maps
                  </a>
                </div>
              </li>

            </ul>
          </address>

        </div>

        {/* LOCAL SEO LOCATION LINE */}
        <div className="mt-12 border-t border-white/15 pt-7">
          <p className="text-center text-sm leading-7 text-gray-300">
            Visit Hotel Green Garden on Tajpur Road, Bhamian Khurd,
            Ludhiana, Punjab. Enquire about hotel rooms, restaurant
            dining, banquet bookings, conference facilities and
            wedding events.
          </p>

          <div className="flex justify-center mt-5">
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D8B66A] px-6 py-3 text-sm font-bold text-[#123B2D] hover:bg-[#E7CB8B] transition-colors"
            >
              <Navigation size={18} />
              Get Directions to Our Hotel
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* COPYRIGHT AND PRIMARY NAVIGATION */}
        <div className="mt-7 border-t border-white/15 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} Hotel Green Garden, Ludhiana.
            All Rights Reserved.
          </p>

          <a
            href="/"
            className="text-xs text-gray-400 hover:text-[#D8B66A] transition-colors"
          >
            Hotel in Ludhiana | Hotel Green Garden
          </a>

        </div>

      </div>
    </footer>
  );
}
