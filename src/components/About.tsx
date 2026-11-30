
import {
  Leaf,
  Award,
  Users,
  Heart,
  MapPin,
  Shield,
  Hotel,
  Utensils,
  CalendarDays,
  Waves,
  Eye,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const features = [
  {
    icon: <Hotel className="h-7 w-7" />,
    title: '17 Hotel Rooms in Ludhiana',
    description:
      'Choose from 17 comfortable hotel rooms, including luxury room options and garden view accommodation at Hotel Green Garden.',
  },
  {
    icon: <Award className="h-7 w-7" />,
    title: 'Luxury Rooms in Ludhiana',
    description:
      'Explore our luxury room options, designed to offer a comfortable and welcoming stay for guests visiting Ludhiana.',
  },
  {
    icon: <Leaf className="h-7 w-7" />,
    title: 'Garden View Rooms',
    description:
      'Enjoy our garden view room options and a pleasant atmosphere during your stay at Hotel Green Garden.',
  },
  {
    icon: <Utensils className="h-7 w-7" />,
    title: 'Hotel with Restaurant in Ludhiana',
    description:
      'Enjoy dining at our in-house restaurant, conveniently located within Hotel Green Garden on Tajpur Road.',
  },
  {
    icon: <CalendarDays className="h-7 w-7" />,
    title: 'Banquet Hall and Conference Room',
    description:
      'Our banquet hall and conference room facilities are available for family functions, celebrations, events and business meetings.',
  },
  {
    icon: <Waves className="h-7 w-7" />,
    title: 'Pool Area',
    description:
      'Our property also features a pool area. Pool access is available at an additional charge.',
  },
];

const reasons = [
  {
    icon: <Users className="h-6 w-6" />,
    title: 'For Families, Couples and Business Travellers',
    description:
      'Hotel accommodation for families, couples and business travellers visiting Ludhiana.',
  },
  {
    icon: <Heart className="h-6 w-6" />,
    title: 'Comfortable Hospitality',
    description:
      'We aim to provide a welcoming atmosphere and a comfortable experience for every guest.',
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: 'Hotel on Tajpur Road, Ludhiana',
    description:
      'Find Hotel Green Garden opposite HDFC Bank on Tajpur Road, Ludhiana, Punjab.',
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Multiple Facilities Under One Roof',
    description:
      'Explore hotel rooms, restaurant, banquet hall, conference room and pool area facilities at one property.',
  },
];

function About() {
  return (
    <main className="overflow-hidden bg-[#f8f6f0] text-[#24372f]">

      {/* PREMIUM HERO */}
      <section className="relative isolate overflow-hidden bg-[#12372d] py-24 text-white md:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(197,166,107,0.19),transparent_55%)]" />
        <div className="absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full border border-[#c5a66b]/20" />
        <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full border border-[#c5a66b]/20" />

        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c5a66b]/50 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#e4cb99]">
            <Sparkles size={15} />
            Welcome to Hotel Green Garden
          </div>

          <h1 className="mx-auto mb-7 max-w-4xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
            About Hotel Green Garden
            <span className="mt-2 block text-[#d5b779]">Ludhiana</span>
          </h1>

          <div className="mx-auto mb-7 h-1 w-20 rounded-full bg-[#c5a66b]" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-[#e1e9e3] md:text-lg">
            Looking for a hotel in Ludhiana? Hotel Green Garden offers
            17 rooms, luxury room options, garden views, an in-house
            restaurant, banquet hall and conference facilities on
            Tajpur Road, Ludhiana.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-[#e5d4b0]">
            <span className="flex items-center gap-2">
              <Hotel size={17} />
              17 Hotel Rooms
            </span>
            <span className="hidden text-[#c5a66b] sm:inline">✦</span>
            <span className="flex items-center gap-2">
              <Leaf size={17} />
              Garden View
            </span>
            <span className="hidden text-[#c5a66b] sm:inline">✦</span>
            <span className="flex items-center gap-2">
              <Utensils size={17} />
              In-house Restaurant
            </span>
          </div>
        </div>
      </section>

      {/* ABOUT STORY */}
      <section className="relative py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 md:grid-cols-2">

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#a8874f]">
              Our Story
            </p>

            <h2 className="mb-7 font-serif text-3xl font-semibold leading-tight text-[#173d32] md:text-5xl">
              A Comfortable Hotel Stay on Tajpur Road, Ludhiana
            </h2>

            <div className="mb-7 h-1 w-16 rounded-full bg-[#c5a66b]" />

            <p className="mb-5 text-base leading-8 text-[#686b63]">
              Hotel Green Garden is a hotel in Ludhiana, located opposite
              HDFC Bank on Tajpur Road, in Guru Ram Das Nagar, Bhamian
              Khurd, Punjab. We welcome guests visiting the city for
              family visits, leisure stays and business purposes.
            </p>

            <p className="mb-5 text-base leading-8 text-[#686b63]">
              Our property features 17 hotel rooms, including luxury
              room options and garden view rooms. Guests can also
              explore our in-house restaurant, banquet hall, conference
              room and pool area.
            </p>

            <p className="text-base leading-8 text-[#686b63]">
              Whether you are searching for a hotel room in Ludhiana,
              a hotel with restaurant facilities, a banquet hall for a
              family function or a conference room for a business
              meeting, Hotel Green Garden offers multiple facilities
              at one location.
            </p>

            <div className="mt-8 flex items-center gap-3 border-l-2 border-[#c5a66b] pl-5">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#a8874f]" />
              <p className="text-sm font-medium leading-6 text-[#173d32]">
                Rooms, dining and event facilities at one Tajpur Road location.
              </p>
            </div>
          </div>

          {/* PROPERTY HIGHLIGHTS */}
          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl border border-[#c5a66b]/40" />

            <div className="relative rounded-3xl bg-[#173d32] p-6 shadow-2xl md:p-9">
              <div className="mb-7 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d5b779]">
                  Hotel Highlights
                </p>
                <h3 className="mt-3 font-serif text-2xl text-white md:text-3xl">
                  Experience Green Garden
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-colors hover:bg-white/10">
                  <Hotel className="mx-auto mb-4 h-9 w-9 text-[#d5b779]" />
                  <p className="font-serif text-4xl font-semibold text-white">17</p>
                  <p className="mt-2 text-sm text-[#d9e3dc]">Hotel Rooms</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-colors hover:bg-white/10">
                  <Sparkles className="mx-auto mb-4 h-9 w-9 text-[#d5b779]" />
                  <p className="mt-2 font-serif text-2xl font-semibold text-white">
                    Luxury
                  </p>
                  <p className="mt-2 text-sm text-[#d9e3dc]">Room Options</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-colors hover:bg-white/10">
                  <Eye className="mx-auto mb-4 h-9 w-9 text-[#d5b779]" />
                  <p className="mt-2 font-serif text-2xl font-semibold text-white">
                    Garden
                  </p>
                  <p className="mt-2 text-sm text-[#d9e3dc]">View Rooms</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-colors hover:bg-white/10">
                  <Utensils className="mx-auto mb-4 h-9 w-9 text-[#d5b779]" />
                  <p className="mt-2 font-serif text-xl font-semibold text-white">
                    Restaurant
                  </p>
                  <p className="mt-2 text-sm text-[#d9e3dc]">Dining Facility</p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#c5a66b]/30 bg-[#c5a66b]/10 p-4 text-center">
                <p className="text-sm leading-6 text-[#eee4d1]">
                  A welcoming place for family visits, leisure stays and
                  business travel in Ludhiana.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="bg-[#efede5] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#a8874f]">
              Our Facilities
            </p>

            <h2 className="mb-5 font-serif text-3xl font-semibold text-[#173d32] md:text-5xl">
              Hotel Facilities at Green Garden, Ludhiana
            </h2>

            <div className="mx-auto mb-6 h-1 w-20 rounded-full bg-[#c5a66b]" />

            <p className="text-base leading-8 text-[#686b63]">
              From comfortable hotel rooms to dining and event facilities,
              explore what Hotel Green Garden offers on Tajpur Road, Ludhiana.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={index}
                className="group rounded-2xl border border-[#e3ddcf] bg-[#fbfaf6] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c5a66b]/70 hover:shadow-xl md:p-8"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#173d32] text-[#d5b779] transition-colors duration-300 group-hover:bg-[#c5a66b] group-hover:text-[#173d32]">
                  {feature.icon}
                </div>

                <h3 className="mb-3 font-serif text-xl font-semibold leading-snug text-[#173d32]">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-[#70736c]">
                  {feature.description}
                </p>

                <div className="mt-6 h-px w-12 bg-[#c5a66b] transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#fbfaf6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#a8874f]">
              Why Choose Us
            </p>

            <h2 className="mb-5 font-serif text-3xl font-semibold text-[#173d32] md:text-5xl">
              Why Stay at Hotel Green Garden Ludhiana?
            </h2>

            <div className="mx-auto mb-6 h-1 w-20 rounded-full bg-[#c5a66b]" />

            <p className="text-base leading-8 text-[#686b63]">
              Discover a hotel with rooms, dining and event facilities
              at a convenient Tajpur Road location in Ludhiana.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <article
                key={index}
                className="rounded-2xl border border-[#e6e0d4] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#c5a66b] hover:shadow-lg"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#173d32] text-[#d5b779]">
                  {reason.icon}
                </div>

                <h3 className="mb-3 font-serif text-lg font-semibold leading-snug text-[#173d32]">
                  {reason.title}
                </h3>

                <p className="text-sm leading-7 text-[#70736c]">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="relative overflow-hidden bg-[#173d32] py-20 text-white md:py-24">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#c5a66b]/20" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-[#c5a66b]/20" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#c5a66b]/50 bg-white/5 text-[#d5b779]">
            <MapPin className="h-8 w-8" />
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#d5b779]">
            Find Us
          </p>

          <h2 className="mb-6 font-serif text-3xl font-semibold md:text-5xl">
            Find Our Hotel on Tajpur Road, Ludhiana
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-base leading-8 text-[#d9e3dc]">
            Hotel Green Garden, Opposite HDFC Bank, Tajpur Road,
            Guru Ram Das Nagar, Bhamian Khurd, Ludhiana,
            Punjab, India.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Tajpur+Road+Ludhiana"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Find Hotel Green Garden on Google Maps"
            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#c5a66b] px-7 py-4 font-semibold text-[#173d32] transition-all duration-300 hover:bg-[#dfc58f] hover:shadow-lg"
          >
            View Location on Google Maps
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#f0ede4] px-4 py-20 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#a8874f]">
            <Sparkles size={16} />
            Your Stay Starts Here
          </div>

          <h2 className="mb-6 font-serif text-3xl font-semibold leading-tight text-[#173d32] md:text-5xl">
            Plan Your Stay at Hotel Green Garden, Ludhiana
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-base leading-8 text-[#686b63] md:text-lg">
            Explore our 17 hotel rooms, luxury room options and garden
            view accommodation. Discover our restaurant and event
            facilities on Tajpur Road.
          </p>

          <a
            href="/"
            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#173d32] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#245746] hover:shadow-xl"
          >
            Explore Our Hotel
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}

export default About;
