
import type { ReactNode } from 'react';

import {
  ShoppingBag,
  Bus,
  MapPin,
  Building2,
  Utensils,
  Landmark,
  Music,
  HeartPulse,
  Navigation,
  ArrowUpRight,
  TrainFront,
  TreePine,
  Hotel,
  ArrowRight,
} from 'lucide-react';

interface LocationItem {
  icon: ReactNode;
  text: string;
}

interface LocationSection {
  title: string;
  subtitle: string;
  icon: ReactNode;
  items: LocationItem[];
}

export default function AroundUs() {
  const locations: LocationSection[] = [
    {
      title: 'Shopping and Dining in Ludhiana',
      subtitle: 'Explore shopping and food options around the city',
      icon: <ShoppingBag className="w-6 h-6" />,
      items: [
        {
          icon: <ShoppingBag className="w-5 h-5" />,
          text: 'Shopping areas and malls across Ludhiana',
        },
        {
          icon: <Utensils className="w-5 h-5" />,
          text: 'Local restaurants, cafes and dining options',
        },
        {
          icon: <Building2 className="w-5 h-5" />,
          text: 'Local markets and shopping streets',
        },
      ],
    },
    {
      title: 'Transportation and Connectivity',
      subtitle: 'Important travel and transport points in Ludhiana',
      icon: <Bus className="w-6 h-6" />,
      items: [
        {
          icon: <Bus className="w-5 h-5" />,
          text: 'Ludhiana Bus Stand',
        },
        {
          icon: <TrainFront className="w-5 h-5" />,
          text: 'Ludhiana Railway Station',
        },
        {
          icon: <MapPin className="w-5 h-5" />,
          text: 'Road connectivity through Tajpur Road',
        },
      ],
    },
    {
      title: 'Places to Visit in Ludhiana',
      subtitle: 'Explore local attractions and recreational places',
      icon: <Landmark className="w-6 h-6" />,
      items: [
        {
          icon: <Landmark className="w-5 h-5" />,
          text: 'Maharaja Ranjit Singh War Museum',
        },
        {
          icon: <TreePine className="w-5 h-5" />,
          text: 'Rakh Bagh Park',
        },
        {
          icon: <Building2 className="w-5 h-5" />,
          text: 'Punjab Agricultural University Museum',
        },
        {
          icon: <Music className="w-5 h-5" />,
          text: 'Entertainment and leisure options',
        },
      ],
    },
    {
      title: 'Business and Essential Services',
      subtitle: 'Useful destinations for work and everyday needs',
      icon: <Building2 className="w-6 h-6" />,
      items: [
        {
          icon: <HeartPulse className="w-5 h-5" />,
          text: 'Medical and healthcare facilities',
        },
        {
          icon: <Building2 className="w-5 h-5" />,
          text: 'Business and commercial areas',
        },
        {
          icon: <Building2 className="w-5 h-5" />,
          text: 'Transport Nagar and Focal Point area',
        },
      ],
    },
  ];

  const mapUrl =
    'https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden%2C+Opposite+HDFC+Bank%2C+Tajpur+Road%2C+Ludhiana%2C+Punjab%2C+India';

  return (
    <main className="bg-[#f7f5ef] text-[#183b2d]">

      {/* SEO Hero Section */}
      <section className="relative overflow-hidden bg-[#102d23] py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-20 h-80 w-80 rounded-full border border-[#d5b779]" />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-[#d5b779]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c9ad72]/40 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#e0c58d]">
            <MapPin className="h-4 w-4" />
            Discover Ludhiana
          </span>

          <h1 className="mx-auto max-w-4xl font-serif text-4xl font-medium leading-tight text-[#fffdf7] sm:text-5xl lg:text-6xl">
            Places to Visit in Ludhiana
            <span className="mt-2 block text-[#d8bd83]">
              Around Hotel Green Garden
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">
            Discover shopping areas, transport connections, local attractions
            and business destinations while staying at Hotel Green Garden
            on Tajpur Road, Ludhiana, Punjab. Use our location information
            to plan your visit around the city.
          </p>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#d8bd83] px-7 py-4 text-sm font-bold text-[#183b2d] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#e8d3a5]"
          >
            <Navigation className="h-5 w-5" />
            Explore Our Location
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a4874f]">
            Around the Hotel
          </span>

          <h2 className="mt-4 font-serif text-3xl font-medium text-[#183b2d] sm:text-4xl">
            Explore Ludhiana During Your Stay
          </h2>

          <p className="mt-5 text-base leading-8 text-[#68766d]">
            Whether you are visiting Ludhiana for business, leisure or a
            family trip, Hotel Green Garden on Tajpur Road offers a place
            to stay while you explore different parts of the city.
          </p>

          <p className="mt-4 text-base leading-8 text-[#68766d]">
            From shopping and dining to local attractions, transport points
            and business areas, discover useful information to help plan
            your time in Ludhiana.
          </p>
        </div>
      </section>

      {/* Location Categories */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a4874f]">
            Explore the City
          </span>

          <h2 className="mt-4 font-serif text-3xl font-medium text-[#183b2d] sm:text-4xl">
            Shopping, Transport and Attractions in Ludhiana
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-[#68766d]">
            Explore different categories of places and services across
            Ludhiana. Check maps for current routes, distances and travel
            times before starting your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {locations.map((section, index) => (
            <article
              key={section.title}
              className="group rounded-3xl border border-[#e8e2d4] bg-white p-7 shadow-[0_8px_30px_rgba(24,59,45,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c9ad72]/60 hover:shadow-[0_18px_45px_rgba(24,59,45,0.10)] sm:p-9"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#183b2d] text-[#dfc58e] transition-colors duration-300 group-hover:bg-[#a4874f] group-hover:text-white">
                  {section.icon}
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a4874f]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#183b2d]">
                    {section.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#7a857e]">
                    {section.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-0">
                {section.items.map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-4 border-t border-[#eeeae1] py-4 first:border-t-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f2e9] text-[#987d49]">
                      {item.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-6 text-[#344d40] sm:text-base">
                        {item.text}
                      </p>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#b29a6b] opacity-60 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Hotel Location Section */}
      <section className="bg-[#183b2d] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8bd83]">
              Find Hotel Green Garden
            </span>

            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
              Hotel on Tajpur Road, Ludhiana
              <span className="block text-[#d8bd83]">
                Plan Your Stay
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-white/70">
              Visit Hotel Green Garden, opposite HDFC Bank on Tajpur Road,
              Ludhiana. Explore our hotel rooms, in-house restaurant,
              banquet hall, conference room and other facilities during
              your visit.
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-white/15 bg-white/5 p-5">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-[#d8bd83]" />

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8bd83]">
                  Hotel Address
                </p>

                <p className="mt-2 text-sm leading-7 text-white sm:text-base">
                  Hotel Green Garden, Opposite HDFC Bank,
                  Tajpur Road, Guru Ram Das Nagar,
                  Bhamian Khurd, Ludhiana, Punjab, India – 141015.
                </p>
              </div>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d8bd83] px-7 py-4 text-sm font-bold text-[#183b2d] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ead6aa]"
            >
              <Navigation className="h-5 w-5" />
              Get Directions on Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#d8bd83]/30 bg-[#244b3b] p-8 sm:p-10">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#d8bd83]/20" />
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#d8bd83]/20" />

            <div className="relative">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d8bd83] text-[#183b2d]">
                <Hotel className="h-8 w-8" />
              </div>

              <h3 className="font-serif text-3xl text-white">
                Hotel Green Garden
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/65">
                A hotel in Ludhiana for families, couples and business
                travellers visiting the city.
              </p>

              <div className="my-8 h-px bg-white/15" />

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <Building2 className="h-5 w-5 text-[#d8bd83]" />
                  <span className="text-sm text-white/85">
                    17 Hotel Rooms
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <Utensils className="h-5 w-5 text-[#d8bd83]" />
                  <span className="text-sm text-white/85">
                    In-House Restaurant
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <Music className="h-5 w-5 text-[#d8bd83]" />
                  <span className="text-sm text-white/85">
                    Banquet and Event Facilities
                  </span>
                </div>
              </div>

              <a
                href="/rooms/"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#e4ca91] transition hover:text-white"
              >
                Explore Our Hotel Rooms
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-xs leading-6 text-white/45">
          Travel distances and journey times depend on your route and
          traffic conditions. Please check Google Maps for current
          directions and travel information.
        </p>
      </section>

      {/* Internal Links */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#e8e2d4] bg-white p-7 shadow-sm sm:p-10">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#a4874f]">
            Discover More
          </span>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#183b2d]">
            Explore Hotel Green Garden
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-8 text-[#68766d]">
            Find more information about our accommodation, hotel facilities,
            event spaces and contact details before planning your visit
            to Ludhiana.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href="/rooms/"
              className="flex items-center justify-between rounded-xl border border-[#e8e2d4] bg-[#f7f5ef] p-4 font-semibold text-[#183b2d] transition hover:border-[#c9ad72] hover:bg-[#f0eadc]"
            >
              Hotel Rooms
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href="/facilities/"
              className="flex items-center justify-between rounded-xl border border-[#e8e2d4] bg-[#f7f5ef] p-4 font-semibold text-[#183b2d] transition hover:border-[#c9ad72] hover:bg-[#f0eadc]"
            >
              Hotel Facilities
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href="/banquet-hall-ludhiana/"
              className="flex items-center justify-between rounded-xl border border-[#e8e2d4] bg-[#f7f5ef] p-4 font-semibold text-[#183b2d] transition hover:border-[#c9ad72] hover:bg-[#f0eadc]"
            >
              Banquet Hall
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href="/conference-room-ludhiana/"
              className="flex items-center justify-between rounded-xl border border-[#e8e2d4] bg-[#f7f5ef] p-4 font-semibold text-[#183b2d] transition hover:border-[#c9ad72] hover:bg-[#f0eadc]"
            >
              Conference Room
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href="/wedding-and-events/"
              className="flex items-center justify-between rounded-xl border border-[#e8e2d4] bg-[#f7f5ef] p-4 font-semibold text-[#183b2d] transition hover:border-[#c9ad72] hover:bg-[#f0eadc]"
            >
              Weddings and Events
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href="/contact/"
              className="flex items-center justify-between rounded-xl border border-[#e8e2d4] bg-[#f7f5ef] p-4 font-semibold text-[#183b2d] transition hover:border-[#c9ad72] hover:bg-[#f0eadc]"
            >
              Contact Hotel
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
