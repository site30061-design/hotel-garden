
import type { SyntheticEvent } from 'react';

import {
  CalendarDays,
  Users,
  Sparkles,
  MessageCircle,
  MapPin,
  ArrowRight,
  Heart,
  Hotel,
  Phone,
  ChevronDown,
  Building2,
  Navigation,
  Camera,
} from 'lucide-react';

const WHATSAPP_NUMBER = '917814391779';
const PHONE_NUMBER = '7814391779';

const HOTEL_ADDRESS =
  'Hotel Green Garden, Opposite HDFC Bank, Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015, India';

const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Hotel%20Green%20Garden%2C%20Tajpur%20Road%2C%20Ludhiana%2C%20Punjab%20141015';

const whatsappMessage = encodeURIComponent(
  'Hello Hotel Green Garden, I would like to enquire about your banquet hall in Ludhiana. Please share availability, pricing and event arrangements. Event type: ____. Event date: ____. Approximate guests: ____.'
);

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

const events = [
  {
    icon: <Heart size={28} />,
    title: 'Wedding & Marriage Functions',
    description:
      'Enquire about wedding celebrations, marriage functions and special family occasions at Hotel Green Garden in Ludhiana.',
  },
  {
    icon: <Sparkles size={28} />,
    title: 'Haldi & Mehndi Ceremonies',
    description:
      'Discuss arrangements for Haldi, Mehndi and other pre-wedding celebrations.',
  },
  {
    icon: <Users size={28} />,
    title: 'Family Functions',
    description:
      'Enquire about a venue for family gatherings and special celebrations.',
  },
  {
    icon: <CalendarDays size={28} />,
    title: 'Birthday Parties',
    description:
      'Plan a birthday celebration and contact our team to discuss your requirements.',
  },
  {
    icon: <Heart size={28} />,
    title: 'Engagement & Reception',
    description:
      'Discuss arrangements for engagement ceremonies, ring ceremonies and wedding receptions.',
  },
  {
    icon: <Building2 size={28} />,
    title: 'Corporate Events',
    description:
      'Contact our team to discuss your business functions and corporate event requirements.',
  },
];

const faqs = [
  {
    question: 'Where can I find a banquet hall near me in Ludhiana?',
    answer:
      'Hotel Green Garden has a banquet hall on Tajpur Road, opposite HDFC Bank, near Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015. Contact our team to discuss your event requirements and arrange a venue visit.',
  },
  {
    question: 'Where is Hotel Green Garden banquet hall located?',
    answer:
      'Hotel Green Garden is located opposite HDFC Bank, Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015, India.',
  },
  {
    question: 'Can I enquire about a wedding venue in Ludhiana?',
    answer:
      'Yes. You can enquire about the Hotel Green Garden banquet hall and lawn area for wedding-related functions, marriage celebrations and receptions. Contact us with your event date and requirements to discuss arrangements.',
  },
  {
    question: 'What types of functions can I enquire about?',
    answer:
      'You can enquire about weddings, marriage functions, Haldi, Mehndi, engagement ceremonies, ring ceremonies, receptions, birthday parties, family gatherings and corporate events.',
  },
  {
    question: 'How can I check banquet hall availability?',
    answer:
      'Call 78143-91779 or contact Hotel Green Garden on WhatsApp. Share your preferred event date, function type and approximate guest count to discuss availability.',
  },
  {
    question: 'How can I enquire about banquet hall prices?',
    answer:
      'Contact our team with your event date, function type and approximate guest count to discuss applicable pricing and arrangements.',
  },
  {
    question: 'Can I visit the banquet hall before booking?',
    answer:
      'You can contact Hotel Green Garden to discuss your event requirements and arrange a visit to see the venue.',
  },
  {
    question: 'Are guest rooms also available at the hotel?',
    answer:
      'Yes. Hotel Green Garden also offers guest accommodation. Visit our Rooms page to explore room categories and enquire about room availability.',
  },
  {
    question: 'Does Hotel Green Garden have a lawn for functions?',
    answer:
      'Hotel Green Garden has a lawn area for wedding-related functions and family celebrations. Contact our team to discuss your event requirements and available arrangements.',
  },
  {
    question: 'How do I book a banquet hall enquiry?',
    answer:
      'You can call 78143-91779 or send an enquiry on WhatsApp. Share your event date, function type and approximate guest count so our team can discuss availability and pricing.',
  },
];

export default function BanquetHallPage() {
  const handleImageError = (
    event: SyntheticEvent<HTMLImageElement>
  ) => {
    console.error(
      'Banquet image failed to load:',
      event.currentTarget.src
    );
  };

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#24372D]">

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-6xl px-4 py-4 text-sm text-gray-600"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a href="/" className="hover:text-[#A17A38]">
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-[#173B2D]" aria-current="page">
            Banquet Hall in Ludhiana
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#123B2D] px-4 py-20 text-center text-white md:py-28">
        <div
          className="absolute inset-0 opacity-10"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, #D8B66A 0, transparent 35%), radial-gradient(circle at 85% 80%, #D8B66A 0, transparent 30%)',
          }}
        />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-6 flex items-center justify-center gap-3 text-[#D8B66A]">
            <Sparkles size={18} aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.25em]">
              Hotel Green Garden · Ludhiana
            </p>
            <Sparkles size={18} aria-hidden="true" />
          </div>

          <p className="mb-5 text-sm uppercase tracking-[0.2em] text-[#E5D6B5]">
            Tajpur Road · Bhamian Khurd · Punjab
          </p>

          <h1 className="font-serif text-3xl font-bold leading-tight md:text-6xl">
            Banquet Hall in Ludhiana
            <span className="mt-3 block text-[#D8B66A]">
              Wedding & Marriage Function Venue
            </span>
          </h1>

          <div className="mx-auto my-7 h-1 w-24 rounded-full bg-[#D8B66A]" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-[#E6E9E4] md:text-lg">
            Looking for a banquet hall near you in Ludhiana?
            Explore Hotel Green Garden on Tajpur Road, opposite
            HDFC Bank, for wedding functions, marriage celebrations,
            Haldi, Mehndi, engagement ceremonies, birthday parties
            and receptions. Contact our team for venue visits,
            availability, pricing enquiries and event arrangements.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#D8B66A] px-8 py-4 font-bold text-[#173B2D] shadow-lg transition hover:bg-[#E6C987]"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Enquire About Banquet Hall
              <ArrowRight size={18} aria-hidden="true" />
            </a>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center gap-3 rounded-full border border-[#D8B66A] px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              <Phone size={19} aria-hidden="true" />
              Call 78143-91779
            </a>
          </div>

          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#E5D6B5] underline underline-offset-4 hover:text-white"
          >
            <Navigation size={17} aria-hidden="true" />
            Find Hotel Green Garden on Google Maps
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
              Weddings · Marriage · Celebrations
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight text-[#173B2D] md:text-4xl">
              Wedding and Marriage Function Banquet Hall in Ludhiana
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#C5A15D]" />

            <p className="mt-6 leading-8 text-gray-600">
              Hotel Green Garden has a banquet hall for customers
              planning weddings, marriage functions, birthday parties,
              engagement ceremonies, receptions and other special
              occasions in Ludhiana.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              If you are searching online for a wedding venue,
              marriage hall or party hall in Ludhiana, contact our
              team to discuss your event date, guest requirements
              and available arrangements. We welcome enquiries for
              wedding receptions, Haldi, Mehndi, ring ceremonies
              and family celebrations.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Our hotel is situated opposite HDFC Bank on Tajpur Road,
              Guru Ram Das Nagar, Bhamian Khurd, Ludhiana,
              Punjab 141015. Guests looking for a banquet hall near
              Tajpur Road or Bhamian Khurd can contact us for venue
              details and a visit.
            </p>

            <a
              href="/wedding-and-events/"
              className="mt-6 inline-flex items-center gap-2 font-bold text-[#A17A38] hover:text-[#173B2D]"
            >
              Explore Wedding & Event Facilities
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#DCC99F] bg-white p-3 shadow-xl">
            <img
              src="/banquet-hall-1.jpg.webp"
              alt="Hotel Green Garden banquet hall for wedding and marriage functions in Ludhiana"
              className="h-72 w-full rounded-2xl object-cover md:h-96"
              width={1200}
              height={800}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onError={handleImageError}
            />
          </div>
        </div>
      </section>

      {/* Local Search Information */}
      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
                Our Location
              </p>

              <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
                Banquet Hall on Tajpur Road, Ludhiana
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Hotel Green Garden is located in Bhamian Khurd,
                near Guru Ram Das Nagar on Tajpur Road, Ludhiana.
                The hotel is opposite HDFC Bank. Contact us if you
                are looking for a wedding function venue or banquet
                hall in this part of Ludhiana.
              </p>

              <div className="mt-6 rounded-2xl border border-[#E3D7C0] bg-[#F5F1E8] p-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 shrink-0 text-[#A17A38]"
                    size={23}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-bold text-[#173B2D]">
                      Hotel Green Garden Address
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-gray-600">
                      {HOTEL_ADDRESS}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#173B2D] px-7 py-3 font-semibold text-white transition hover:bg-[#24533E]"
              >
                <MapPin size={18} aria-hidden="true" />
                Get Directions
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-3xl bg-[#F5F1E8] p-7 md:p-9">
              <h3 className="font-serif text-2xl font-bold text-[#173B2D]">
                Planning an Event in Ludhiana?
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                Whether you are exploring banquet halls in Ludhiana
                or looking for a venue near Tajpur Road, our team
                can discuss your event requirements.
              </p>

              <ul className="mt-5 space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-3">
                  <Heart size={18} className="mt-0.5 text-[#A17A38]" />
                  Wedding and marriage functions
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles size={18} className="mt-0.5 text-[#A17A38]" />
                  Haldi and Mehndi ceremonies
                </li>
                <li className="flex items-start gap-3">
                  <CalendarDays size={18} className="mt-0.5 text-[#A17A38]" />
                  Birthdays and family celebrations
                </li>
                <li className="flex items-start gap-3">
                  <Building2 size={18} className="mt-0.5 text-[#A17A38]" />
                  Corporate event enquiries
                </li>
              </ul>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 font-bold text-[#A17A38] hover:text-[#173B2D]"
              >
                Send Event Enquiry
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="bg-[#EDE7D9] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
              Special Occasions
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
              Wedding, Marriage, Birthday and Party Hall Enquiries
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C5A15D]" />

            <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-600">
              Planning a special occasion in Ludhiana? Contact
              Hotel Green Garden to discuss the venue and
              arrangements for your function, including weddings,
              family celebrations and corporate events.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.title}
                className="rounded-2xl border border-[#E3D7C0] bg-[#FFFEFA] p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E5D6B5] bg-[#F5F1E8] text-[#174B36]">
                  {event.icon}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#173B2D]">
                  {event.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
            Our Venue
          </p>

          <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
            Hotel Green Garden Banquet Hall Photos
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            View photographs of our banquet hall in Ludhiana.
            Contact us to discuss your wedding, party or event
            requirements and arrange a venue visit.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <img
            src="/banquet-hall-1.jpg.webp"
            alt="Wedding and marriage function banquet hall at Hotel Green Garden, Tajpur Road, Ludhiana"
            className="h-72 w-full rounded-2xl border border-[#DCC99F] object-cover shadow-md md:h-96"
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            onError={handleImageError}
          />

          <img
            src="/BANQUET%20HALL.webp"
            alt="Hotel Green Garden banquet hall interior in Bhamian Khurd, Ludhiana"
            className="h-72 w-full rounded-2xl border border-[#DCC99F] object-cover shadow-md md:h-96"
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            onError={handleImageError}
          />
        </div>

        <p className="mt-5 text-center text-sm text-gray-500">
          <Camera size={16} className="mr-1 inline" aria-hidden="true" />
          Contact us to arrange a visit and discuss your event requirements.
        </p>
      </section>

      {/* Related Facilities */}
      <section className="bg-[#EDE7D9] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
              Explore Hotel Green Garden
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
              Hotel Rooms and Other Facilities in Ludhiana
            </h2>

            <p className="mx-auto mt-4 max-w-3xl leading-7 text-gray-600">
              Explore accommodation, conference facilities,
              restaurant and other services at Hotel Green Garden.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <a
              href="/rooms/"
              className="rounded-2xl border border-[#E3D7C0] bg-[#FFFEFA] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Hotel size={30} className="mb-4 text-[#A17A38]" />

              <h3 className="text-xl font-bold text-[#173B2D]">
                Hotel Rooms
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Explore Standard, Deluxe, Luxury Suite and Premium
                room categories for guest accommodation.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-bold text-[#A17A38]">
                View Rooms <ArrowRight size={17} />
              </span>
            </a>

            <a
              href="/wedding-and-events/"
              className="rounded-2xl border border-[#E3D7C0] bg-[#FFFEFA] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Heart size={30} className="mb-4 text-[#A17A38]" />

              <h3 className="text-xl font-bold text-[#173B2D]">
                Wedding & Events
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Explore wedding celebrations, family functions
                and event enquiries.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-bold text-[#A17A38]">
                Explore Events <ArrowRight size={17} />
              </span>
            </a>

            <a
              href="/conference-room-ludhiana/"
              className="rounded-2xl border border-[#E3D7C0] bg-[#FFFEFA] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Users size={30} className="mb-4 text-[#A17A38]" />

              <h3 className="text-xl font-bold text-[#173B2D]">
                Conference Room
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Find out more about conference facilities and
                business event enquiries.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-bold text-[#A17A38]">
                View Conference Room <ArrowRight size={17} />
              </span>
            </a>

            <a
              href="/facilities/"
              className="rounded-2xl border border-[#E3D7C0] bg-[#FFFEFA] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Building2 size={30} className="mb-4 text-[#A17A38]" />

              <h3 className="text-xl font-bold text-[#173B2D]">
                Hotel Facilities
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Discover the restaurant, swimming pool, lawn,
                indoor parking and other hotel facilities.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-bold text-[#A17A38]">
                Explore Facilities <ArrowRight size={17} />
              </span>
            </a>

          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
            Helpful Information
          </p>

          <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
            Banquet Hall in Ludhiana – FAQs
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#C5A15D]" />

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Find answers about banquet hall location, wedding
            functions, venue visits, pricing enquiries and bookings.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[#DCC99F] bg-white p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#173B2D]">
                {faq.question}

                <ChevronDown
                  size={20}
                  className="shrink-0 text-[#A17A38] transition group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>

              <p className="mt-4 border-t border-[#EDE7D9] pt-4 text-sm leading-7 text-gray-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#123B2D] px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8B66A] text-[#173B2D]">
            <MessageCircle size={30} aria-hidden="true" />
          </div>

          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Enquire About Banquet Hall Booking in Ludhiana
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#E6E9E4]">
            Planning a wedding, marriage function, birthday party,
            engagement or reception? Contact Hotel Green Garden
            to discuss your event date, guest count, pricing
            and arrangements.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#D8B66A] px-8 py-4 font-bold text-[#173B2D] shadow-lg transition hover:bg-[#E6C987]"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Enquire on WhatsApp
              <ArrowRight size={18} aria-hidden="true" />
            </a>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center gap-3 rounded-full border border-[#D8B66A] px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              <Phone size={19} aria-hidden="true" />
              Call Hotel
            </a>
          </div>

          <div className="mt-9 flex items-center justify-center gap-2 text-sm text-[#E5D6B5]">
            <MapPin size={18} aria-hidden="true" />
            Opposite HDFC Bank, Tajpur Road, Ludhiana, Punjab 141015
          </div>

          <p className="mt-4 text-sm text-[#E5D6B5]">
            Hotel Green Garden · Phone: 78143-91779
          </p>

          <a
            href="/contact/"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D8B66A] underline underline-offset-4 hover:text-white"
          >
            Visit Contact Page
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
