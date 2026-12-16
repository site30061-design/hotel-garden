
import {
  Briefcase,
  Users,
  Presentation,
  CalendarDays,
  Sparkles,
  MessageCircle,
  MapPin,
  ArrowRight,
} from 'lucide-react';

const whatsappLink =
  'https://wa.me/917814391779?text=' +
  encodeURIComponent(
    'Hello Hotel Green Garden! I want to enquire about your conference room in Ludhiana. Please share availability and booking details.'
  );

const facilities = [
  {
    icon: <Presentation className="h-7 w-7" />,
    title: 'Business Meetings',
    description:
      'A dedicated space for professional discussions, team meetings and business interactions.',
  },
  {
    icon: <Users className="h-7 w-7" />,
    title: 'Corporate Gatherings',
    description:
      'Enquire about hosting corporate gatherings and professional group sessions.',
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

const handleImageError = (
  event: React.SyntheticEvent<HTMLImageElement>
) => {
  console.error(
    'Conference room image failed to load:',
    event.currentTarget.src
  );
};

export default function ConferenceRoomPage() {
  return (
    <main className="bg-[#faf9f5] text-[#26352b]">

      {/* Hero Section */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#173b2b]">
        <img
          src="/CONFERENCE%20ROOM.jpg.PNG"
          alt="Conference room at Hotel Green Garden Ludhiana"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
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
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/90 md:text-lg">
              Looking for a conference room in Ludhiana? Explore the
              conference facilities at Hotel Green Garden, Tajpur Road,
              for business meetings, corporate gatherings and professional
              events.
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
                href="tel:7814391779"
                className="rounded-full border border-white/70 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#193729]"
              >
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
            Hotel Green Garden
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#193729] md:text-4xl">
            A Conference Venue for Professional Gatherings
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Hotel Green Garden offers conference facilities in Ludhiana
            for business meetings, professional discussions and corporate
            gatherings. Contact our team to discuss your event requirements
            and available arrangements.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Our location on Tajpur Road makes Hotel Green Garden an option
            to consider when planning a business gathering in Ludhiana.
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

        <div className="overflow-hidden rounded-3xl shadow-xl">
          <img
            src="/CONFERENCE%20ROOM.jpg.PNG"
            alt="Conference room facilities at Hotel Green Garden"
            className="h-[350px] w-full object-cover md:h-[430px]"
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            onError={handleImageError}
          />
        </div>

      </section>

      {/* Facilities */}
      <section className="bg-[#f0eee5] px-6 py-20 md:px-12">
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
              arrangements for your upcoming professional event.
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

      {/* Conference Image */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="grid items-center gap-10 md:grid-cols-2">

          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img
              src="/CONFERENCE%20ROOM.jpg.PNG"
              alt="Hotel Green Garden conference room in Ludhiana"
              className="h-[320px] w-full object-cover md:h-[400px]"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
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
              Whether you are planning a business meeting, corporate
              gathering or professional presentation, contact our team
              to discuss your requirements, preferred date and availability.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#193729] px-7 py-4 font-semibold text-white transition hover:bg-[#28543d]"
            >
              <MessageCircle className="h-5 w-5" />
              Send Conference Enquiry
            </a>
          </div>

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

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#d8bd83] px-8 py-4 font-bold text-[#193729] transition hover:bg-[#ead7ad]"
          >
            <MessageCircle className="h-5 w-5" />
            Enquire Now
            <ArrowRight className="h-5 w-5" />
          </a>

        </div>
      </section>

    </main>
  );
}
