
import {
  BriefcaseBusiness,
  Users,
  Presentation,
  CalendarDays,
  Sparkles,
  MessageCircle,
  MapPin,
  ArrowRight,
} from 'lucide-react';

export default function ConferenceRoomPage() {
  const whatsappMessage = encodeURIComponent(
    'Hello Hotel Green Garden, I would like to enquire about your conference room in Ludhiana. Please share availability, facilities and booking details.'
  );

  const whatsappLink = `https://wa.me/917814391779?text=${whatsappMessage}`;

  const facilities = [
    {
      icon: <Users size={30} />,
      title: 'Business Meetings',
      description:
        'Enquire about using our conference room for business meetings and professional discussions.',
    },
    {
      icon: <Presentation size={30} />,
      title: 'Conferences',
      description:
        'A venue option for conferences, presentations and business gatherings in Ludhiana.',
    },
    {
      icon: <BriefcaseBusiness size={30} />,
      title: 'Corporate Gatherings',
      description:
        'Contact our team to discuss arrangements for corporate and professional events.',
    },
    {
      icon: <CalendarDays size={30} />,
      title: 'Meeting Enquiries',
      description:
        'Get in touch with us to discuss your preferred date and conference room availability.',
    },
  ];

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#24372D]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#123B2D] px-4 py-20 text-center text-white md:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, #D8B66A 0, transparent 35%), radial-gradient(circle at 85% 80%, #D8B66A 0, transparent 30%)',
          }}
        />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-6 flex items-center justify-center gap-3 text-[#D8B66A]">
            <Sparkles size={18} />
            <p className="text-xs font-bold uppercase tracking-[0.25em]">
              Hotel Green Garden · Ludhiana
            </p>
            <Sparkles size={18} />
          </div>

          <p className="mb-5 text-sm uppercase tracking-[0.2em] text-[#E5D6B5]">
            Tajpur Road · Punjab
          </p>

          <h1 className="font-serif text-3xl font-bold leading-tight md:text-6xl">
            Conference Room in Ludhiana
            <span className="mt-3 block text-[#D8B66A]">
              A Space for Business Gatherings
            </span>
          </h1>

          <div className="mx-auto my-7 h-1 w-24 rounded-full bg-[#D8B66A]" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-[#E6E9E4] md:text-lg">
            Explore the conference room at Hotel Green Garden,
            opposite HDFC Bank, Tajpur Road, Ludhiana. Contact our
            team for information about business meetings, conferences,
            professional gatherings and availability.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D8B66A] px-8 py-4 font-bold text-[#173B2D] shadow-lg transition hover:bg-[#E6C987]"
          >
            <MessageCircle size={20} />
            Enquire About Conference Room
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
              Meetings · Conferences · Business Events
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight text-[#173B2D] md:text-4xl">
              Conference Facilities at Hotel Green Garden
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#C5A15D]" />

            <p className="mt-6 leading-8 text-gray-600">
              Looking for a conference room in Ludhiana? Hotel Green
              Garden offers a conference room for business meetings,
              professional discussions, conferences and corporate
              gatherings.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Located on Tajpur Road, Ludhiana, our property provides
              a venue option for businesses and professionals planning
              meetings and gatherings. Contact our team to discuss
              your requirements and availability.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#DCC99F] bg-white p-3 shadow-xl">
            <img
              src="/CONFERENCE%20ROOM.jpg.PNG"
              alt="Conference room at Hotel Green Garden in Ludhiana"
              className="h-72 w-full rounded-2xl object-cover md:h-96"
            />
          </div>
        </div>
      </section>

      {/* Business Facilities */}
      <section className="bg-[#EDE7D9] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
              Professional Gatherings
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
              Business Meeting and Conference Enquiries
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C5A15D]" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E3D7C0] bg-[#FFFEFA] p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E5D6B5] bg-[#F5F1E8] text-[#174B36]">
                  {item.icon}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#173B2D]">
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

      {/* Conference Room Image */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
            Our Venue
          </p>

          <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
            Conference Room at Hotel Green Garden
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#DCC99F] bg-white p-3 shadow-xl">
          <img
            src="/CONFERENCE%20ROOM.jpg.PNG"
            alt="Business conference room at Hotel Green Garden Tajpur Road Ludhiana"
            className="max-h-[520px] w-full rounded-2xl object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* Location and Enquiry */}
      <section className="bg-[#123B2D] px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8B66A] text-[#173B2D]">
            <BriefcaseBusiness size={30} />
          </div>

          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Enquire About Our Conference Room
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#E6E9E4]">
            Contact Hotel Green Garden for conference room availability,
            business meeting enquiries and booking information in Ludhiana.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D8B66A] px-8 py-4 font-bold text-[#173B2D] shadow-lg transition hover:bg-[#E6C987]"
          >
            <MessageCircle size={20} />
            Enquire on WhatsApp
            <ArrowRight size={18} />
          </a>

          <div className="mt-9 flex items-center justify-center gap-2 text-sm text-[#E5D6B5]">
            <MapPin size={18} />
            Opposite HDFC Bank, Tajpur Road, Ludhiana, Punjab – 141015
          </div>

          <p className="mt-4 text-sm text-[#E5D6B5]">
            Phone: 78143-91779
          </p>
        </div>
      </section>
    </main>
  );
}
