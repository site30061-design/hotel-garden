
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
  CarFront,
  Camera,
} from 'lucide-react';

const facilities = [
  {
    icon: <Utensils className="h-7 w-7" />,
    number: '01',
    title: 'In-House Restaurant in Ludhiana',
    subtitle: 'Convenient Dining at the Hotel',
    description:
      'Enjoy convenient dining at the in-house restaurant of Hotel Green Garden, Ludhiana. A dining option for hotel guests, families and visitors during their time at our Tajpur Road property.',
    image: '/PROPERTY%20PHOTO.webp',
    imageAlt:
      'Hotel Green Garden property and in-house restaurant in Ludhiana, Punjab',
  },
  {
    icon: <CalendarDays className="h-7 w-7" />,
    number: '02',
    title: 'Banquet Hall for Weddings and Events in Ludhiana',
    subtitle: 'Celebrate Your Special Moments',
    description:
      'Looking for a banquet hall in Ludhiana for weddings, birthday parties, family functions or special celebrations? Explore the banquet hall at Hotel Green Garden, Tajpur Road. Watch our banquet hall video and visit our Google Maps listing to read guest reviews and customer feedback. Contact our team for event enquiries and booking details.',
    image: '/banquet-hall-1.jpg.webp',
    imageAlt:
      'Banquet hall at Hotel Green Garden, a wedding and event venue on Tajpur Road, Ludhiana',
    video: '/banquet-hall-video.mp4.mp4',
    link: '/banquet-hall-ludhiana/',
    linkText: 'Explore Banquet Hall in Ludhiana',
  },
  {
    icon: <Briefcase className="h-7 w-7" />,
    number: '03',
    title: 'Conference Room in Ludhiana',
    subtitle: 'A Space for Business Gatherings',
    description:
      'Our conference room provides a venue for business meetings, conferences and professional gatherings at Hotel Green Garden, Tajpur Road, Ludhiana.',
    image: '/conference-room-ludhiana.webp',
    imageAlt:
      'Conference room facility for business meetings at Hotel Green Garden Ludhiana',
    link: '/conference-room-ludhiana/',
    linkText: 'Explore Conference Room in Ludhiana',
  },
  {
    icon: <Waves className="h-7 w-7" />,
    number: '04',
    title: 'Swimming Pool Area',
    subtitle: 'Enjoy the Pool Area',
    description:
      'Spend some time at the swimming pool area of Hotel Green Garden, Ludhiana. Please note that pool access is available at an additional charge.',
    image: '/swimming-pool-ludhiana.jpeg',
    imageAlt:
      'Swimming pool area at Hotel Green Garden, Tajpur Road, Ludhiana',
  },
  {
    icon: <Trees className="h-7 w-7" />,
    number: '05',
    title: 'Garden and Lawn',
    subtitle: 'Relax in Green Surroundings',
    description:
      'Enjoy the garden and lawn surroundings at Hotel Green Garden. The outdoor setting offers space for relaxation and selected celebrations in Ludhiana.',
    image: '/LAWN.webp',
    imageAlt:
      'Green garden and outdoor lawn at Hotel Green Garden in Ludhiana',
  },
  {
    icon: <Music className="h-7 w-7" />,
    number: '06',
    title: 'Live Singing and Entertainment',
    subtitle: 'Add Something Special to Your Occasion',
    description:
      'Live singing and entertainment arrangements can add a special touch to celebrations and gatherings at Hotel Green Garden, Ludhiana. Contact our team to enquire about arrangements.',
    image: '/PROPERTY%20PHOTO.webp',
    imageAlt:
      'Hotel Green Garden property for celebrations and entertainment in Ludhiana',
  },
  {
    icon: <Users className="h-7 w-7" />,
    number: '07',
    title: 'Family Celebrations and Events',
    subtitle: 'Gather and Celebrate Together',
    description:
      'Plan birthdays, weddings, family gatherings and other special occasions at Hotel Green Garden, Ludhiana. Contact our team to discuss your event requirements.',
    image: '/LAWN.webp',
    imageAlt:
      'Garden and lawn celebration space at Hotel Green Garden Ludhiana',
    link: '/wedding-and-events/',
    linkText: 'Explore Wedding and Events',
  },
  {
    icon: <CarFront className="h-7 w-7" />,
    number: '08',
    title: 'Indoor Parking Facility in Ludhiana',
    subtitle: 'Convenient Parking for Hotel Guests',
    description:
      'Hotel Green Garden offers an indoor parking facility for the convenience of guests visiting our property on Tajpur Road, Ludhiana. Enjoy added convenience during your hotel stay, family visit or special occasion.',
    image: '/indoor-parking-ludhiana.webp',
    imageAlt:
      'Indoor parking facility at Hotel Green Garden, Tajpur Road, Ludhiana, Punjab',
  },
  {
    icon: <Camera className="h-7 w-7" />,
    number: '09',
    title: 'Film City & Photoshoot Location in Ludhiana',
    subtitle: 'Creative Backdrops for Photoshoots',
    description:
      'Discover Film City at Hotel Green Garden, Ludhiana, a creative location for photoshoots and video shoots. The photo-friendly backdrops offer an interesting setting for pre-wedding photography, couple shoots, fashion photography, bridal shoots, reels and memorable pictures. Contact our team to enquire about available setups, permissions, charges and booking details.',
    image: '/film-city-ludhiana.webp',
    imageAlt:
      'Film City photoshoot location and photography backdrop at Hotel Green Garden, Ludhiana',
  },
];

export default function Facilities() {
  const whatsappNumber = '917814391779';

  const whatsappMessage = encodeURIComponent(
    'Hello Hotel Green Garden, I would like to enquire about your hotel facilities, banquet hall, Film City photoshoot location, indoor parking and event arrangements in Ludhiana.'
  );

  const googleMapsReviewsUrl =
    'https://g.page/r/CY15yI-6IZi4EAE/review';

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#24372D]">

      {/* SEO Hero Section */}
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
              Dining, Business, Events & Photoshoots
            </span>
          </h1>

          <div className="mx-auto my-7 h-1 w-24 rounded-full bg-[#D8B66A]" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-[#E6E9E4] md:text-lg">
            Discover the facilities at Hotel Green Garden, opposite HDFC Bank
            on Tajpur Road, Ludhiana. Explore our in-house restaurant, indoor
            parking facility, banquet hall, conference room, swimming pool
            area, garden, lawn and Film City photoshoot location. Whether you
            are planning a hotel stay, business gathering, family celebration
            or photoshoot, find out more about what our property offers.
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
              Explore the Facilities at Hotel Green Garden
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#C5A15D]" />

            <p className="mt-6 text-base leading-8 text-gray-600">
              Whether you are visiting Ludhiana for a hotel stay, planning
              a family celebration, arranging a business gathering or looking
              for a photoshoot location, Hotel Green Garden offers a range
              of facilities at its Tajpur Road property.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              From comfortable accommodation and dining to indoor parking,
              event spaces, outdoor surroundings and Film City backdrops,
              explore the facilities and contact our team for booking details,
              availability and access information.
            </p>

            <a
              href="/rooms/"
              className="mt-6 inline-flex items-center gap-2 font-bold text-[#987536] transition hover:text-[#173B2D]"
            >
              Explore Hotel Rooms in Ludhiana
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#DCC99F] bg-[#173B2D] p-3 shadow-xl">
            <img
              src="/PROPERTY%20PHOTO.webp"
              alt="Hotel Green Garden hotel property on Tajpur Road in Ludhiana"
              width={1200}
              height={800}
              className="h-72 w-full rounded-2xl object-cover md:h-80"
              loading="lazy"
              fetchPriority="low"
              decoding="async"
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
              Our Hotel Facilities in Ludhiana
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Explore the dining, indoor parking, event, business, photoshoot
              and outdoor facilities available at Hotel Green Garden,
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
                {/* Facility Photo */}
                <div className="relative h-60 overflow-hidden bg-[#E5E0D5]">
                  <img
                    src={facility.image}
                    alt={facility.imageAlt}
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    onError={(event) => {
                      console.error(
                        'Facility image failed to load:',
                        facility.image
                      );
                      event.currentTarget.style.visibility = 'hidden';
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                  <span className="absolute left-4 top-4 rounded-full bg-[#173B2D] px-4 py-2 text-xs font-bold tracking-wider text-[#F3D99E] shadow">
                    FACILITY {facility.number}
                  </span>
                </div>

                {/* Banquet Hall Video and Google Reviews */}
                {'video' in facility && typeof facility.video === 'string' && (
                  <div className="border-t border-[#E8E0D0] bg-[#FFFEFA] p-4">
                    <p className="mb-3 font-serif text-lg font-bold text-[#173B2D]">
                      Watch Our Banquet Hall Video
                    </p>

                    <video
                      className="w-full rounded-xl bg-black shadow-md"
                      controls
                      playsInline
                      preload="metadata"
                      poster={facility.image}
                    >
                      <source src={facility.video} type="video/mp4" />
                      Your browser does not support HTML5 video.
                    </video>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      Explore our banquet hall in Ludhiana through this video.
                      You can also visit our Google Reviews page to read guest
                      reviews and customer feedback about Hotel Green Garden,
                      Tajpur Road.
                    </p>

                    <a
                      href={googleMapsReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D8B66A] bg-[#F5F1E8] px-5 py-3 text-sm font-bold text-[#173B2D] transition hover:bg-[#EDE7D9]"
                    >
                      Read Guest Reviews on Google
                      <ArrowRight size={17} />
                    </a>
                  </div>
                )}

                {/* Facility Details */}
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

                  {facility.title === 'Swimming Pool Area' && (
                    <p className="mt-4 rounded-xl border border-[#E5D6B5] bg-[#F5F1E8] px-4 py-3 text-xs font-semibold text-[#805F29]">
                      Pool access is available at an additional charge.
                    </p>
                  )}

                  {facility.title ===
                    'Film City & Photoshoot Location in Ludhiana' && (
                    <div className="mt-4 rounded-xl border border-[#E5D6B5] bg-[#F5F1E8] px-4 py-3 text-xs font-semibold leading-6 text-[#805F29]">
                      Photoshoot and video shoot enquiries are subject to
                      availability, permissions and applicable charges.
                    </div>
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

      {/* Internal Links */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-3xl border border-[#DCC99F] bg-[#FFFEFA] p-7 shadow-sm md:p-10">
          <h2 className="font-serif text-2xl font-bold text-[#173B2D] md:text-3xl">
            Explore More at Hotel Green Garden
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-gray-600">
            Find more information about accommodation, event venues and
            services at our hotel in Ludhiana.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href="/rooms/"
              className="flex items-center justify-between rounded-xl border border-[#E5D6B5] bg-[#F5F1E8] p-4 font-semibold text-[#173B2D] transition hover:bg-[#EDE7D9]"
            >
              Hotel Rooms
              <ArrowRight size={18} />
            </a>

            <a
              href="/banquet-hall-ludhiana/"
              className="flex items-center justify-between rounded-xl border border-[#E5D6B5] bg-[#F5F1E8] p-4 font-semibold text-[#173B2D] transition hover:bg-[#EDE7D9]"
            >
              Banquet Hall
              <ArrowRight size={18} />
            </a>

            <a
              href="/conference-room-ludhiana/"
              className="flex items-center justify-between rounded-xl border border-[#E5D6B5] bg-[#F5F1E8] p-4 font-semibold text-[#173B2D] transition hover:bg-[#EDE7D9]"
            >
              Conference Room
              <ArrowRight size={18} />
            </a>

            <a
              href="/wedding-and-events/"
              className="flex items-center justify-between rounded-xl border border-[#E5D6B5] bg-[#F5F1E8] p-4 font-semibold text-[#173B2D] transition hover:bg-[#EDE7D9]"
            >
              Weddings and Events
              <ArrowRight size={18} />
            </a>

            <a
              href="/around-us/"
              className="flex items-center justify-between rounded-xl border border-[#E5D6B5] bg-[#F5F1E8] p-4 font-semibold text-[#173B2D] transition hover:bg-[#EDE7D9]"
            >
              Nearby Places
              <ArrowRight size={18} />
            </a>

            <a
              href="/contact/"
              className="flex items-center justify-between rounded-xl border border-[#E5D6B5] bg-[#F5F1E8] p-4 font-semibold text-[#173B2D] transition hover:bg-[#EDE7D9]"
            >
              Contact Hotel
              <ArrowRight size={18} />
            </a>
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
            Enquire About Hotel Facilities in Ludhiana
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#E6E9E4]">
            Contact Hotel Green Garden for room bookings, indoor parking,
            banquet hall enquiries, conference room information, swimming
            pool access, Film City photoshoot enquiries and event arrangements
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
