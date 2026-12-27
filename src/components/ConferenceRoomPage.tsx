
import type { SyntheticEvent } from 'react';

import {
  Briefcase,
  Users,
  Presentation,
  CalendarDays,
  Sparkles,
  MessageCircle,
  MapPin,
  ArrowRight,
  Hotel,
  Phone,
  ChevronDown,
  Building2,
} from 'lucide-react';

const whatsappLink =
  'https://wa.me/917814391779?text=' +
  encodeURIComponent(
    'Hello Hotel Green Garden! I want to enquire about your conference room in Ludhiana. Please share availability, pricing and booking details.'
  );

const phoneNumber = '7814391779';

const conferenceImage = '/conference-room-ludhiana.webp';

const facilities = [
  {
    icon: <Presentation className="h-7 w-7" />,
    title: 'Business Meetings',
    description:
      'Enquire about a venue for professional discussions, team meetings and business interactions.',
  },
  {
    icon: <Users className="h-7 w-7" />,
    title: 'Corporate Gatherings',
    description:
      'Discuss arrangements for corporate gatherings and professional group sessions.',
  },
  {
    icon: <Briefcase className="h-7 w-7" />,
    title: 'Professional Events',
    description:
      'A venue option for presentations, business discussions and professional events.',
  },
  {
    icon: <CalendarDays className="h-7 w-7" />,
    title: 'Advance Enquiries',
    description:
      'Contact our team to discuss your event date, requirements and availability.',
  },
];

const faqs = [
  {
    question: 'Where is the conference room at Hotel Green Garden?',
    answer:
      'Hotel Green Garden is located opposite HDFC Bank, Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015.',
  },
  {
    question: 'What types of events can I enquire about?',
    answer:
      'You can enquire about business meetings, corporate gatherings, professional discussions and presentations.',
  },
  {
    question: 'How can I check conference room availability?',
    answer:
      'Contact Hotel Green Garden by WhatsApp or phone at 78143-91779 to discuss your preferred date and requirements.',
  },
  {
    question: 'How can I enquire about conference room pricing?',
    answer:
      'Contact our team with your event date and requirements to discuss applicable pricing and arrangements.',
  },
  {
    question: 'Does Hotel Green Garden also offer guest rooms?',
    answer:
      'Yes. Hotel Green Garden offers guest accommodation. Visit our Rooms page to explore room categories and enquire about availability.',
  },
];

const handleImageError = (
  event: SyntheticEvent<HTMLImageElement>
) => {
  console.error(
    'Conference room image failed to load:',
    event.currentTarget.src
  );
};

export default function ConferenceRoomPage() {
  return (
    <main className="bg-[#F5F1E8] text-[#26352b]">

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-7xl px-6 py-4 text-sm text-gray-600 md:px-12"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a href="/" className="hover:text-[#A17A38]">
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li
            className="font-semibold text-[#193729]"
            aria-current="page"
          >
            Conference Room in Ludhiana
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#173b2b]">
        <img
          src={conferenceImage}
          alt="Conference room at Hotel Green Garden, Tajpur Road, Ludhiana"
          className="absolute inset-0 h-full w-full object-cover"
          width={1086}
          height={1448}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          onError={handleImageError}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102b20]/95 via-[#102b20]/75 to-[#102b20]/35" />

        <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-6 py-20 md:px-12">
          <div className="max-w-3xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d8bd83]/50 bg-white/10 px-5 py-2 text-sm font-medium text-[#f3dfb1]">
              <Sparkles className="h-4 w-4" />
              Meetings & Corporate Gatherings
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Conference Room in Ludhiana
              <span className="mt-3 block text-[#D8B66A]">
                Business Meetings & Professional Events
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/90 md:text-lg">
              Looking for a conference room in Ludhiana?
              Explore the conference facilities at Hotel Green Garden,
              Tajpur Road, for business meetings, corporate gatherings,
              professional discussions and presentations. Contact our
              team to discuss your requirements and availability.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#d8bd83] px-7 py-4 font-semibold text-[#193729] transition hover:bg-[#ead7ad]"
              >
                <MessageCircle className="h-5 w-5" />
                Enquire on WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={`tel:${phoneNumber}`}
                className="inline-flex items-center gap-3 rounded-full border border-white/70 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#193729]"
              >
                <Phone className="h-5 w-5" />
                Call 78143-91779
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12">

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#a7864f]">
            Hotel Green Garden · Tajpur Road
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#193729] md:text-4xl">
            A Conference Venue for Professional Gatherings in Ludhiana
          </h2>

          <div className="mt-5 h-1 w-20 rounded-full bg-[#C5A15D]" />

          <p className="mt-6 leading-8 text-gray-600">
            Hotel Green Garden offers conference facilities in
            Ludhiana for business meetings, professional discussions
            and corporate gatherings. If you are looking for a
            meeting venue in Ludhiana, contact our team to discuss
            your event requirements and available arrangements.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Located on Tajpur Road, opposite HDFC Bank, Hotel Green
            Garden is an option to consider when planning a business
            gathering in Ludhiana.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-[#98763f] hover:text-[#193729]"
          >
            Discuss Your Requirements
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#DCC99F] bg-white p-3 shadow-xl">
          <img
            src={conferenceImage}
            alt="Conference room facilities at Hotel Green Garden in Ludhiana"
            className="h-[350px] w-full rounded-2xl object-cover md:h-[430px]"
            width={1086}
            height={1448}
            loading="lazy"
            decoding="async"
            onError={handleImageError}
          />
        </div>

      </section>

      {/* Facilities */}
      <section className="bg-[#EDE7D9] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#a7864f]">
              Our Conference Facilities
            </p>

            <h2 className="text-3xl font-bold text-[#193729] md:text-4xl">
              Plan Your Next Business Gathering
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Get in touch with Hotel Green Garden to discuss the
              arrangements for your upcoming business meeting,
              corporate gathering or professional event.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#e3dccb] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#193729] text-[#e5ca91]">
                  {item.icon}
                </div>

                <h3 className="text-lg font-bold text-[#193729]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Conference Image and CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="grid items-center gap-10 md:grid-cols-2">

          <div className="overflow-hidden rounded-3xl border border-[#DCC99F] bg-white p-3 shadow-xl">
            <img
              src={conferenceImage}
              alt="Hotel Green Garden conference room on Tajpur Road, Ludhiana"
              className="h-[320px] w-full rounded-2xl object-cover md:h-[400px]"
              width={1086}
              height={1448}
              loading="lazy"
              decoding="async"
              onError={handleImageError}
            />
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#a7864f]">
              Business Events
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#193729] md:text-4xl">
              Discuss Your Conference Requirements With Us
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you are planning a business meeting,
              corporate gathering or professional presentation,
              contact our team to discuss your requirements,
              preferred date and availability.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#193729] px-7 py-4 font-semibold text-white transition hover:bg-[#28543d]"
            >
              <MessageCircle className="h-5 w-5" />
              Send Conference Enquiry
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

        </div>
      </section>

      {/* Internal Links */}
      <section className="bg-[#EDE7D9] px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#a7864f]">
              Explore Hotel Green Garden
            </p>

            <h2 className="text-3xl font-bold text-[#193729] md:text-4xl">
              Hotel Rooms, Banquet Hall and Other Facilities
            </h2>

            <p className="mx-auto mt-4 max-w-3xl leading-7 text-gray-600">
              Explore accommodation, wedding and event facilities
              and other services at Hotel Green Garden, Tajpur Road,
              Ludhiana.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <a
              href="/rooms/"
              className="rounded-2xl border border-[#e3dccb] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Hotel className="mb-4 h-8 w-8 text-[#a7864f]" />

              <h3 className="text-xl font-bold text-[#193729]">
                Hotel Rooms in Ludhiana
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Explore Standard, Deluxe, Luxury Suite and Premium
                room categories at Hotel Green Garden.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[#98763f]">
                View Rooms <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="/banquet-hall-ludhiana/"
              className="rounded-2xl border border-[#e3dccb] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Users className="mb-4 h-8 w-8 text-[#a7864f]" />

              <h3 className="text-xl font-bold text-[#193729]">
                Banquet Hall in Ludhiana
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Enquire about weddings, birthday parties and
                family celebrations at our banquet hall.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[#98763f]">
                Explore Banquet Hall <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="/wedding-and-events/"
              className="rounded-2xl border border-[#e3dccb] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <CalendarDays className="mb-4 h-8 w-8 text-[#a7864f]" />

              <h3 className="text-xl font-bold text-[#193729]">
                Wedding & Events
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Explore wedding functions, family occasions
                and event enquiries.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[#98763f]">
                Explore Events <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="/facilities/"
              className="rounded-2xl border border-[#e3dccb] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Building2 className="mb-4 h-8 w-8 text-[#a7864f]" />

              <h3 className="text-xl font-bold text-[#193729]">
                Hotel Facilities in Ludhiana
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Discover the restaurant, swimming pool, lawn,
                indoor parking and other hotel facilities.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[#98763f]">
                Explore Facilities <ArrowRight className="h-4 w-4" />
              </span>
            </a>

          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#a7864f]">
            Helpful Information
          </p>

          <h2 className="text-3xl font-bold text-[#193729] md:text-4xl">
            Conference Room FAQs
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#C5A15D]" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[#DCC99F] bg-white p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#193729]">
                {faq.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-[#A17A38] transition group-open:rotate-180" />
              </summary>

              <p className="mt-4 border-t border-[#EDE7D9] pt-4 text-sm leading-7 text-gray-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Location */}
      <section className="bg-[#193729] px-6 py-16 text-white md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <div className="mb-4 flex items-center gap-3 text-[#e5ca91]">
              <MapPin className="h-6 w-6" />
              <span className="font-semibold uppercase tracking-widest">
                Visit Hotel Green Garden
              </span>
            </div>

            <h2 className="text-2xl font-bold md:text-3xl">
              Conference Room in Ludhiana
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-white/75">
              Opp. HDFC Bank, Tajpur Road, Guru Ram Das Nagar,
              Bhamian Khurd, Ludhiana, Punjab 141015, India.
            </p>

            <p className="mt-3 font-semibold text-[#e5ca91]">
              Phone: 78143-91779
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#d8bd83] px-8 py-4 font-bold text-[#193729] transition hover:bg-[#ead7ad]"
            >
              <MessageCircle className="h-5 w-5" />
              Enquire on WhatsApp
            </a>

            <a
              href={`tel:${phoneNumber}`}
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full border border-[#d8bd83] px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              <Phone className="h-5 w-5" />
              Call Hotel
            </a>
          </div>

        </div>
      </section>

    </main>
  );
}
