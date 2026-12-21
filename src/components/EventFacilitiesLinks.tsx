
import {
  ArrowRight,
  CalendarDays,
  Briefcase,
  Heart,
  Building2,
  BedDouble,
} from 'lucide-react';

const eventLinks = [
  {
    title: 'Banquet Hall in Ludhiana',
    description:
      'Looking for a banquet hall in Ludhiana? Explore Hotel Green Garden on Tajpur Road for weddings, marriage functions, receptions, birthdays, Haldi, Mehndi and family celebrations.',
    link: '/banquet-hall-ludhiana/',
    label: 'Explore Banquet Hall in Ludhiana',
    icon: CalendarDays,
    featured: true,
  },
  {
    title: 'Wedding & Events Venue in Ludhiana',
    description:
      'Explore Hotel Green Garden for wedding events and family celebrations, including receptions, Haldi, Mehndi, ring ceremonies and other special occasions.',
    link: '/wedding-and-events/',
    label: 'Explore Wedding & Events',
    icon: Heart,
  },
  {
    title: 'Conference Room in Ludhiana',
    description:
      'Discover conference room facilities for business meetings, corporate gatherings, professional discussions and presentations at Hotel Green Garden.',
    link: '/conference-room-ludhiana/',
    label: 'Explore Conference Room',
    icon: Briefcase,
  },
  {
    title: 'Hotel Rooms in Ludhiana',
    description:
      'Explore Standard, Deluxe, Luxury Suite and Premium rooms at Hotel Green Garden, Tajpur Road, Ludhiana. View room options and booking details.',
    link: '/rooms/',
    label: 'Explore Hotel Rooms',
    icon: BedDouble,
  },
];

export default function EventFacilitiesLinks() {
  return (
    <section
      className="bg-[#f8f7f2] py-16 md:py-20"
      aria-labelledby="event-facilities-heading"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#a88945]">
            Weddings, Functions & Celebrations
          </p>

          <h2
            id="event-facilities-heading"
            className="mb-4 text-3xl font-bold text-[#173d2d] md:text-4xl"
          >
            Banquet Hall in Ludhiana for Weddings & Family Functions
          </h2>

          <p className="text-base leading-7 text-gray-600">
            Celebrate special occasions at Hotel Green Garden,
            Opp. HDFC Bank, Tajpur Road, Ludhiana. Explore our
            banquet hall for weddings, marriage functions,
            receptions, birthdays and family celebrations.
            We also offer hotel rooms and conference facilities.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {eventLinks.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.link}
                className={`group rounded-2xl border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  item.featured
                    ? 'border-[#c9a85f] ring-1 ring-[#e8d8b2]'
                    : 'border-[#e8e0ce]'
                }`}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#173d2d] text-[#e5c77d]">
                  <Icon
                    className="h-7 w-7"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mb-3 text-xl font-bold text-[#173d2d]">
                  {item.title}
                </h3>

                <p className="mb-6 min-h-[140px] text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

                <a
                  href={item.link}
                  aria-label={`${item.label} at Hotel Green Garden, Tajpur Road, Ludhiana`}
                  className="inline-flex items-center gap-2 font-semibold text-[#9b7936] transition-colors hover:text-[#173d2d]"
                >
                  {item.label}

                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="/facilities/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#173d2d] px-6 py-3 font-semibold text-[#173d2d] transition-colors hover:bg-[#173d2d] hover:text-white"
          >
            <Building2 className="h-5 w-5" aria-hidden="true" />
            Explore All Hotel Facilities in Ludhiana
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

      </div>
    </section>
  );
}
