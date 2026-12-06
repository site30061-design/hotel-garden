
import React from 'react';
import {
  Hotel,
  Utensils,
  CalendarDays,
  Waves,
  Leaf,
  Users,
  MapPin,
  Briefcase,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface FacilityItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

interface FacilitySection {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: FacilityItem[];
}

export default function Facilities() {
  const facilities: FacilitySection[] = [
    {
      title: 'Hotel Rooms in Ludhiana',
      subtitle: 'Accommodation at Hotel Green Garden, Tajpur Road',
      icon: <Hotel className="h-6 w-6" />,
      items: [
        {
          icon: <Hotel className="h-5 w-5" />,
          title: '17 Hotel Rooms in Ludhiana',
          description:
            'Choose from 17 hotel rooms at Hotel Green Garden for your stay in Ludhiana.',
        },
        {
          icon: <Briefcase className="h-5 w-5" />,
          title: 'Luxury Rooms',
          description:
            'Explore our luxury room options for a comfortable stay on Tajpur Road, Ludhiana.',
        },
        {
          icon: <Leaf className="h-5 w-5" />,
          title: 'Garden View Rooms',
          description:
            'Enjoy garden view room options at Hotel Green Garden in Ludhiana.',
        },
      ],
    },
    {
      title: 'Restaurant in Ludhiana',
      subtitle: 'In-house dining at Hotel Green Garden',
      icon: <Utensils className="h-6 w-6" />,
      items: [
        {
          icon: <Utensils className="h-5 w-5" />,
          title: 'In-House Restaurant',
          description:
            'Enjoy dining at the in-house restaurant located within Hotel Green Garden, Tajpur Road, Ludhiana.',
        },
        {
          icon: <Users className="h-5 w-5" />,
          title: 'Dining for Guests and Visitors',
          description:
            'Restaurant dining is available for hotel guests and visitors at our Ludhiana property.',
        },
      ],
    },
    {
      title: 'Banquet Hall in Ludhiana',
      subtitle: 'A venue for family functions and celebrations',
      icon: <CalendarDays className="h-6 w-6" />,
      items: [
        {
          icon: <CalendarDays className="h-5 w-5" />,
          title: 'Banquet Hall for Events',
          description:
            'Explore the banquet hall at Hotel Green Garden for family functions, celebrations and special occasions in Ludhiana.',
        },
        {
          icon: <Users className="h-5 w-5" />,
          title: 'Family Functions and Gatherings',
          description:
            'Contact our team to enquire about hosting family gatherings and events at our Tajpur Road property.',
        },
      ],
    },
    {
      title: 'Conference Room and Pool Area',
      subtitle: 'Additional facilities at our Ludhiana hotel',
      icon: <Waves className="h-6 w-6" />,
      items: [
        {
          icon: <Briefcase className="h-5 w-5" />,
          title: 'Conference Room in Ludhiana',
          description:
            'Our conference room provides a venue option for business meetings and professional gatherings at Hotel Green Garden.',
          image: '/CONFERENCE%20ROOM.jpg.PNG',
          imageAlt: 'Conference room at Hotel Green Garden, Ludhiana',
        },
        {
          icon: <Waves className="h-5 w-5" />,
          title: 'Hotel Pool Area',
          description:
            'Hotel Green Garden features a pool area. Pool access is available at an additional charge.',
        },
      ],
    },
  ];

  return (
    <main className="overflow-hidden bg-[#f8f6f0] text-[#24372f]">
      {/* PREMIUM HERO */}
      <section className="relative isolate overflow-hidden bg-[#12372d] py-24 text-white md:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(197,166,107,0.2),transparent_55%)]" />
        <div className="absolute -left-28 top-10 -z-10 h-80 w-80 rounded-full border border-[#c5a66b]/20" />
        <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full border border-[#c5a66b]/20" />

        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c5a66b]/50 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#e4cb99]">
            <Sparkles size={15} />
            Hotel Green Garden, Ludhiana
          </div>

          <h1 className="mx-auto mb-7 max-w-4xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
            Hotel Facilities
            <span className="mt-2 block text-[#d5b779]">in Ludhiana</span>
          </h1>

          <div className="mx-auto mb-7 h-1 w-20 rounded-full bg-[#c5a66b]" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-[#e1e9e3] md:text-lg">
            Discover the facilities at Hotel Green Garden on Tajpur Road,
            Ludhiana. Our property features 17 hotel rooms, luxury room
            options, garden view rooms, an in-house restaurant, banquet
            hall, conference room and pool area.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-[#e5d4b0]">
            <span className="flex items-center gap-2">
              <Hotel size={17} /> Hotel Rooms
            </span>
            <span className="hidden text-[#c5a66b] sm:inline">✦</span>
            <span className="flex items-center gap-2">
              <Utensils size={17} /> Restaurant
            </span>
            <span className="hidden text-[#c5a66b] sm:inline">✦</span>
            <span className="flex items-center gap-2">
              <CalendarDays size={17} /> Event Facilities
            </span>
          </div>
        </div>
      </section>

      {/* FACILITIES INTRODUCTION */}
      <section className="bg-[#f8f6f0] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#a8874f]">
              Explore Our Property
            </p>

            <h2 className="mb-5 font-serif text-3xl font-semibold leading-tight text-[#173d32] md:text-5xl">
              Facilities at Hotel Green Garden, Tajpur Road
            </h2>

            <div className="mx-auto mb-6 h-1 w-20 rounded-full bg-[#c5a66b]" />

            <p className="text-base leading-8 text-[#686b63] md:text-lg">
              Looking for hotel accommodation, a restaurant, banquet hall
              or conference room in Ludhiana? Explore the facilities
              available at Hotel Green Garden.
            </p>
          </div>

          {/* FACILITY CARDS */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
            {facilities.map((section, index) => (
              <section
                key={index}
                className="group rounded-2xl border border-[#e3ddcf] bg-[#fbfaf6] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c5a66b]/70 hover:shadow-xl md:p-9"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#173d32] text-[#d5b779] transition-colors duration-300 group-hover:bg-[#c5a66b] group-hover:text-[#173d32]">
                    {section.icon}
                  </div>

                  <h2 className="font-serif text-xl font-semibold leading-snug text-[#173d32] md:text-2xl">
                    {section.title}
                  </h2>
                </div>

                <p className="mb-7 text-sm leading-6 text-[#a8874f]">
                  {section.subtitle}
                </p>

                <div className="space-y-6">
                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      <div className="flex items-start gap-4">
                        <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#efe8d8] text-[#8d7040]">
                          {item.icon}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="mb-2 font-serif text-lg font-semibold text-[#173d32]">
                            {item.title}
                          </h3>

                          <p className="text-sm leading-7 text-[#70736c]">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {item.image && (
                        <div className="mt-5 overflow-hidden rounded-xl border border-[#e3ddcf] shadow-sm">
                          <img
                            src={item.image}
                            alt={item.imageAlt || item.title}
                            loading="lazy"
                            className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105 md:h-72"
                          />
                        </div>
                      )}

                      {itemIndex < section.items.length - 1 && (
                        <div className="mt-6 h-px bg-[#e9e3d7]" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-7 h-px w-14 bg-[#c5a66b] transition-all duration-300 group-hover:w-24" />
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY HIGHLIGHTS */}
      <section className="bg-[#173d32] py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#d5b779]">
              At a Glance
            </p>

            <h2 className="font-serif text-3xl font-semibold md:text-4xl">
              One Property, Multiple Facilities
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              { icon: <Hotel size={27} />, title: '17 Rooms', text: 'Hotel Accommodation' },
              { icon: <Utensils size={27} />, title: 'Restaurant', text: 'In-house Dining' },
              { icon: <CalendarDays size={27} />, title: 'Banquet Hall', text: 'Family Functions' },
              { icon: <Briefcase size={27} />, title: 'Conference', text: 'Meeting Facility' },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center transition-colors hover:bg-white/10 md:p-7"
              >
                <div className="mb-4 flex justify-center text-[#d5b779]">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg font-semibold text-white md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#d9e3dc] md:text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm leading-6 text-[#d9e3dc]">
            Pool access is available at an additional charge.
          </p>
        </div>
      </section>

      {/* LOCATION */}
      <section className="relative overflow-hidden bg-[#efede5] py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#c5a66b]/50 bg-white text-[#a8874f] shadow-sm">
            <MapPin className="h-8 w-8" />
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#a8874f]">
            Visit Us
          </p>

          <h2 className="mb-6 font-serif text-3xl font-semibold text-[#173d32] md:text-4xl">
            Hotel on Tajpur Road, Ludhiana
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-base leading-8 text-[#686b63]">
            Visit Hotel Green Garden, opposite HDFC Bank, Tajpur Road,
            Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab, India.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Opposite+HDFC+Bank+Tajpur+Road+Ludhiana"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Find Hotel Green Garden on Google Maps"
            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#173d32] px-7 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#245746] hover:shadow-lg"
          >
            View Location on Google Maps
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#12372d] px-4 py-20 text-white md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#d5b779]">
            <Sparkles size={16} />
            Hotel Green Garden
          </div>

          <h2 className="mb-6 font-serif text-3xl font-semibold leading-tight md:text-5xl">
            Contact Hotel Green Garden, Ludhiana
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-base leading-8 text-[#d9e3dc] md:text-lg">
            Enquire about our 17 hotel rooms, restaurant, banquet hall,
            conference room and pool area on Tajpur Road, Ludhiana.
          </p>

          <a
            href="/"
            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#c5a66b] px-8 py-4 font-semibold text-[#173d32] transition-all duration-300 hover:bg-[#dfc58f] hover:shadow-lg"
          >
            Explore Our Hotel
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}

import React from 'react';
import {
  Hotel,
  Utensils,
  CalendarDays,
  Waves,
  Leaf,
  Users,
  MapPin,
  Briefcase,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface FacilityItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface FacilitySection {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: FacilityItem[];
}

export default function Facilities() {
  const facilities: FacilitySection[] = [
    {
      title: 'Hotel Rooms in Ludhiana',
      subtitle: 'Accommodation at Hotel Green Garden, Tajpur Road',
      icon: <Hotel className="h-6 w-6" />,
      items: [
        {
          icon: <Hotel className="h-5 w-5" />,
          title: '17 Hotel Rooms in Ludhiana',
          description:
            'Choose from 17 hotel rooms at Hotel Green Garden for your stay in Ludhiana.',
        },
        {
          icon: <Briefcase className="h-5 w-5" />,
          title: 'Luxury Rooms',
          description:
            'Explore our luxury room options for a comfortable stay on Tajpur Road, Ludhiana.',
        },
        {
          icon: <Leaf className="h-5 w-5" />,
          title: 'Garden View Rooms',
          description:
            'Enjoy garden view room options at Hotel Green Garden in Ludhiana.',
        },
      ],
    },
    {
      title: 'Restaurant in Ludhiana',
      subtitle: 'In-house dining at Hotel Green Garden',
      icon: <Utensils className="h-6 w-6" />,
      items: [
        {
          icon: <Utensils className="h-5 w-5" />,
          title: 'In-House Restaurant',
          description:
            'Enjoy dining at the in-house restaurant located within Hotel Green Garden, Tajpur Road, Ludhiana.',
        },
        {
          icon: <Users className="h-5 w-5" />,
          title: 'Dining for Guests and Visitors',
          description:
            'Restaurant dining is available for hotel guests and visitors at our Ludhiana property.',
        },
      ],
    },
    {
      title: 'Banquet Hall in Ludhiana',
      subtitle: 'A venue for family functions and celebrations',
      icon: <CalendarDays className="h-6 w-6" />,
      items: [
        {
          icon: <CalendarDays className="h-5 w-5" />,
          title: 'Banquet Hall for Events',
          description:
            'Explore the banquet hall at Hotel Green Garden for family functions, celebrations and special occasions in Ludhiana.',
        },
        {
          icon: <Users className="h-5 w-5" />,
          title: 'Family Functions and Gatherings',
          description:
            'Contact our team to enquire about hosting family gatherings and events at our Tajpur Road property.',
        },
      ],
    },
    {
      title: 'Conference Room and Pool Area',
      subtitle: 'Additional facilities at our Ludhiana hotel',
      icon: <Waves className="h-6 w-6" />,
      items: [
        {
          icon: <Briefcase className="h-5 w-5" />,
          title: 'Conference Room in Ludhiana',
          description:
            'Our conference room provides a venue option for business meetings and professional gatherings at Hotel Green Garden.',
        },
        {
          icon: <Waves className="h-5 w-5" />,
          title: 'Hotel Pool Area',
          description:
            'Hotel Green Garden features a pool area. Pool access is available at an additional charge.',
        },
      ],
    },
  ];

  return (
    <main className="overflow-hidden bg-[#f8f6f0] text-[#24372f]">

      {/* PREMIUM HERO */}
      <section className="relative isolate overflow-hidden bg-[#12372d] py-24 text-white md:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(197,166,107,0.2),transparent_55%)]" />
        <div className="absolute -left-28 top-10 -z-10 h-80 w-80 rounded-full border border-[#c5a66b]/20" />
        <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full border border-[#c5a66b]/20" />

        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c5a66b]/50 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#e4cb99]">
            <Sparkles size={15} />
            Hotel Green Garden, Ludhiana
          </div>

          <h1 className="mx-auto mb-7 max-w-4xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
            Hotel Facilities
            <span className="mt-2 block text-[#d5b779]">in Ludhiana</span>
          </h1>

          <div className="mx-auto mb-7 h-1 w-20 rounded-full bg-[#c5a66b]" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-[#e1e9e3] md:text-lg">
            Discover the facilities at Hotel Green Garden on Tajpur Road,
            Ludhiana. Our property features 17 hotel rooms, luxury room
            options, garden view rooms, an in-house restaurant, banquet
            hall, conference room and pool area.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-[#e5d4b0]">
            <span className="flex items-center gap-2">
              <Hotel size={17} /> Hotel Rooms
            </span>
            <span className="hidden text-[#c5a66b] sm:inline">✦</span>
            <span className="flex items-center gap-2">
              <Utensils size={17} /> Restaurant
            </span>
            <span className="hidden text-[#c5a66b] sm:inline">✦</span>
            <span className="flex items-center gap-2">
              <CalendarDays size={17} /> Event Facilities
            </span>
          </div>
        </div>
      </section>

      {/* FACILITIES INTRODUCTION */}
      <section className="bg-[#f8f6f0] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#a8874f]">
              Explore Our Property
            </p>

            <h2 className="mb-5 font-serif text-3xl font-semibold leading-tight text-[#173d32] md:text-5xl">
              Facilities at Hotel Green Garden, Tajpur Road
            </h2>

            <div className="mx-auto mb-6 h-1 w-20 rounded-full bg-[#c5a66b]" />

            <p className="text-base leading-8 text-[#686b63] md:text-lg">
              Looking for hotel accommodation, a restaurant, banquet hall
              or conference room in Ludhiana? Explore the facilities
              available at Hotel Green Garden.
            </p>
          </div>

          {/* FACILITY CARDS */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
            {facilities.map((section, index) => (
              <section
                key={index}
                className="group rounded-2xl border border-[#e3ddcf] bg-[#fbfaf6] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c5a66b]/70 hover:shadow-xl md:p-9"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#173d32] text-[#d5b779] transition-colors duration-300 group-hover:bg-[#c5a66b] group-hover:text-[#173d32]">
                    {section.icon}
                  </div>

                  <h2 className="font-serif text-xl font-semibold leading-snug text-[#173d32] md:text-2xl">
                    {section.title}
                  </h2>
                </div>

                <p className="mb-7 text-sm leading-6 text-[#a8874f]">
                  {section.subtitle}
                </p>

                <div className="space-y-6">
                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      <div className="flex items-start gap-4">
                        <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#efe8d8] text-[#8d7040]">
                          {item.icon}
                        </div>

                        <div>
                          <h3 className="mb-2 font-serif text-lg font-semibold text-[#173d32]">
                            {item.title}
                          </h3>

                          <p className="text-sm leading-7 text-[#70736c]">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {itemIndex < section.items.length - 1 && (
                        <div className="mt-6 h-px bg-[#e9e3d7]" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-7 h-px w-14 bg-[#c5a66b] transition-all duration-300 group-hover:w-24" />
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY HIGHLIGHTS */}
      <section className="bg-[#173d32] py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#d5b779]">
              At a Glance
            </p>

            <h2 className="font-serif text-3xl font-semibold md:text-4xl">
              One Property, Multiple Facilities
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              { icon: <Hotel size={27} />, title: '17 Rooms', text: 'Hotel Accommodation' },
              { icon: <Utensils size={27} />, title: 'Restaurant', text: 'In-house Dining' },
              { icon: <CalendarDays size={27} />, title: 'Banquet Hall', text: 'Family Functions' },
              { icon: <Briefcase size={27} />, title: 'Conference', text: 'Meeting Facility' },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center transition-colors hover:bg-white/10 md:p-7"
              >
                <div className="mb-4 flex justify-center text-[#d5b779]">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg font-semibold text-white md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#d9e3dc] md:text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm leading-6 text-[#d9e3dc]">
            Pool access is available at an additional charge.
          </p>
        </div>
      </section>

      {/* LOCATION */}
      <section className="relative overflow-hidden bg-[#efede5] py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#c5a66b]/50 bg-white text-[#a8874f] shadow-sm">
            <MapPin className="h-8 w-8" />
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#a8874f]">
            Visit Us
          </p>

          <h2 className="mb-6 font-serif text-3xl font-semibold text-[#173d32] md:text-4xl">
            Hotel on Tajpur Road, Ludhiana
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-base leading-8 text-[#686b63]">
            Visit Hotel Green Garden, opposite HDFC Bank, Tajpur Road,
            Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab, India.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Opposite+HDFC+Bank+Tajpur+Road+Ludhiana"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Find Hotel Green Garden on Google Maps"
            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#173d32] px-7 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#245746] hover:shadow-lg"
          >
            View Location on Google Maps
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#12372d] px-4 py-20 text-white md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#d5b779]">
            <Sparkles size={16} />
            Hotel Green Garden
          </div>

          <h2 className="mb-6 font-serif text-3xl font-semibold leading-tight md:text-5xl">
            Contact Hotel Green Garden, Ludhiana
          </h2>

          <p className="mx-auto mb-9 max-w-2xl text-base leading-8 text-[#d9e3dc] md:text-lg">
            Enquire about our 17 hotel rooms, restaurant, banquet hall,
            conference room and pool area on Tajpur Road, Ludhiana.
          </p>

          <a
            href="/"
            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#c5a66b] px-8 py-4 font-semibold text-[#173d32] transition-all duration-300 hover:bg-[#dfc58f] hover:shadow-lg"
          >
            Explore Our Hotel
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
