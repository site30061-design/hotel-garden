
import {
  CalendarDays,
  Utensils,
  Waves,
  Briefcase,
  Music,
  Trees,
  Users,
  Sparkles,
  ArrowRight,
  MessageCircle,
  MapPin,
} from 'lucide-react';

const facilities = [
  {
    icon: <Utensils className="h-7 w-7" />,
    number: '01',
    title: 'In-House Restaurant',
    subtitle: 'Dining at Hotel Green Garden',
    description:
      'Enjoy convenient dining at the in-house restaurant of Hotel Green Garden, Ludhiana, during your stay.',
    image: '/PROPERTY%20PHOTO.webp',
    imageAlt: 'Hotel Green Garden property and restaurant in Ludhiana',
  },
  {
    icon: <CalendarDays className="h-7 w-7" />,
    number: '02',
    title: 'Banquet Hall for Events',
    subtitle: 'Celebrate Your Special Moments',
    description:
      'Host weddings, birthdays, family functions and special occasions in the banquet hall at Hotel Green Garden, Ludhiana.',
    image: '/banquet-hall-1.jpg.webp',
    imageAlt: 'Banquet hall for weddings and celebrations at Hotel Green Garden Ludhiana',
    link: '/banquet-hall-ludhiana/',
    linkText: 'Explore Banquet Hall in Ludhiana',
  },
  {
    icon: <Briefcase className="h-7 w-7" />,
    number: '03',
    title: 'Conference Room',
    subtitle: 'A Space for Business Gatherings',
    description:
      'Choose our conference room for business meetings, conferences and professional gatherings in Ludhiana.',
    image: '/CONFERENCE%20ROOM.jpg.PNG',
    imageAlt: 'Conference room and business meeting facility at Hotel Green Garden Ludhiana',
    link: '/conference-room-ludhiana/',
    linkText: 'Explore Conference Room in Ludhiana',
  },
  {
    icon: <Waves className="h-7 w-7" />,
    number: '04',
    title: 'Swimming Pool',
    subtitle: 'Enjoy the Pool Area',
    description:
      'Spend time at the pool area of Hotel Green Garden. Please note that pool access is available at an additional charge.',
    image: '/360%20VIEW.webp',
    imageAlt: 'Swimming pool area at Hotel Green Garden Ludhiana',
  },
  {
    icon: <Trees className="h-7 w-7" />,
    number: '05',
    title: 'Garden and Lawn',
    subtitle: 'Relax in Green Surroundings',
    description:
      'Enjoy the garden and lawn surroundings, with an outdoor setting for relaxation and special celebrations.',
    image: '/LAWN.webp',
    imageAlt: 'Garden and lawn at Hotel Green Garden Tajpur Road Ludhiana',
  },
  {
    icon: <Music className="h-7 w-7" />,
    number: '06',
    title: 'Live Singing and Entertainment',
    subtitle: 'Make Occasions Memorable',
    description:
      'Live singing and entertainment arrangements can add a special touch to celebrations and gatherings.',
    image: '/PROPERTY%20PHOTO.webp',
    imageAlt: 'Hotel Green Garden property for celebrations and entertainment',
  },
  {
    icon: <Users className="h-7 w-7" />,
    number: '07',
    title: 'Family Celebrations',
    subtitle: 'Gather and Celebrate Together',
    description:
      'Plan family gatherings, birthdays, weddings and other special occasions at Hotel Green Garden.',
    image: '/LAWN.webp',
    imageAlt: 'Outdoor celebration space at Hotel Green Garden Ludhiana',
    link: '/wedding-and-events/',
    linkText: 'Explore Wedding & Events in Ludhiana',
  },
];

export default function Facilities() {
  const whatsappNumber = '917814391779';
  const whatsappMessage = encodeURIComponent(
    'Hello Hotel Green Garden, I would like to enquire about your facilities and event arrangements.'
  );

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#24372D]">

      {/* Premium Hero */}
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
            <p className="text-xs font-bold uppercase tracking-[0.28em] md:text-sm">
              Hotel Green Garden · Ludhiana
            </p>
            <Sparkles size={18} />
          </div>

          <p className="mb-5 text-sm uppercase tracking-[0.2em] text-[#E5D6B5]">
            Tajpur Road · Punjab
          </p>

          <h1 className="font-serif text-3xl font-bold leading-tight md:text-6xl">
            Hotel Facilities in Ludhiana
            <span className="mt-3 block text-[#D8B66A]">
              Comfort, Dining & Celebrations
            </span>
          </h1>

          <div className="mx-auto my-7 h-1 w-24 rounded-full bg-[#D8B66A]" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-[#E6E9E4] md:text-lg">
            Explore the facilities at Hotel Green Garden, opposite HDFC Bank,
            Tajpur Road, Ludhiana. Discover our in-house restaurant, banquet
            hall, conference room, swimming pool, garden and lawn for stays,
            business gatherings and family celebrations.
          </p>

          <a
            href="#our-facilities"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#D8B66A] px-8 py-4 font-bold text-[#173B2D] shadow-lg transition hover:bg-[#E6C987]"
          >
            Explore Facilities
            <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-4 py-14 md:py-16">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
              Comfort and Convenience
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight text-[#173B2D] md:text-4xl">
              Everything for Your Stay and Special Occasions
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#C5A15D]" />

            <p className="mt-6 text-base leading-8 text-gray-600">
              Whether you are visiting Ludhiana for a comfortable stay,
              planning a family celebration or arranging a business gathering,
              Hotel Green Garden offers a range of facilities under one roof.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              Explore our available facilities and contact our team for
              information about bookings, event arrangements and access.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#DCC99F] bg-[#173B2D] p-3 shadow-xl">
            <img
              src="/PROPERTY%20PHOTO.webp"
              alt="Hotel Green Garden property in Ludhiana"
              className="h-72 w-full rounded-2xl object-cover md:h-80"
              loading="lazy"
            />
            <div className="absolute bottom-7 left-7 right-7 rounded-xl border border-white/20 bg-[#123B2D]/90 p-4 text-white backdrop-blur-sm">
              <p className="font-serif text-xl font-bold text-[#D8B66A]">
                Hotel Green Garden
              </p>
              <p className="mt-1 text-sm text-white/90">
                Tajpur Road, Ludhiana, Punjab
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Cards */}
      <section
        id="our-facilities"
        className="bg-[#EDE7D9] px-4 py-16 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
              Discover What We Offer
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
              Our Hotel Facilities
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Explore the facilities available at Hotel Green Garden,
              Tajpur Road, Ludhiana.
            </p>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C5A15D]" />
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => (
              <article
                key={facility.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3D7C0] bg-[#FFFEFA] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden bg-[#E5E0D5]">
                  <img
                    src={facility.image}
                    alt={facility.imageAlt}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    onError={(event) => {
                      console.error(
                        'Facility image failed to load:',
                        facility.image
                      );
                      event.currentTarget.style.display = 'none';
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                  <span className="absolute left-4 top-4 rounded-full bg-[#173B2D] px-4 py-2 text-xs font-bold tracking-wider text-[#F3D99E] shadow">
                    FACILITY {facility.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5D6B5] bg-[#F5F1E8] text-[#174B36]">
                    {facility.icon}
                  </div>

                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#A17A38]">
                    {facility.subtitle}
                  </p>

                  <h3 className="font-serif text-xl font-bold text-[#173B2D]">
                    {facility.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                    {facility.description}
                  </p>

                  {facility.title === 'Swimming Pool' && (
                    <p className="mt-4 rounded-xl border border-[#E5D6B5] bg-[#F5F1E8] px-4 py-3 text-xs font-semibold text-[#805F29]">
                      Pool access is available at an additional charge.
                    </p>
                  )}

                  {facility.link && (
                    <a
                      href={facility.link}
                      className="mt-5 inline-flex items-center gap-2 border-t border-[#E8E0D0] pt-4 text-sm font-bold text-[#987536] transition-colors hover:text-[#173B2D]"
                    >
                      {facility.linkText}
                      <ArrowRight size={17} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Section */}
      <section className="bg-[#123B2D] px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8B66A] text-[#173B2D]">
            <MessageCircle size={30} />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#D8B66A]">
            Plan Your Visit
          </p>

          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Enquire About Our Facilities
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#E6E9E4]">
            Contact Hotel Green Garden for room bookings, banquet hall
            enquiries, conference room information and event arrangements
            in Ludhiana.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D8B66A] px-8 py-4 font-bold text-[#173B2D] shadow-lg transition hover:bg-[#E6C987]"
          >
            <MessageCircle size={20} />
            Enquire on WhatsApp
            <ArrowRight size={18} />
          </a>

          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-[#E5D6B5]">
            <MapPin size={17} />
            Opposite HDFC Bank, Tajpur Road, Ludhiana, Punjab – 141015
          </div>
        </div>
      </section>
    </main>
  );
}
