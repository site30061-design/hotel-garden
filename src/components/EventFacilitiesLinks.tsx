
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
      'Explore the banquet hall at Hotel Green Garden, Tajpur Road, Ludhiana. Enquire about wedding functions, marriage ceremonies, receptions, birthdays, Haldi, Mehndi and family celebrations.',
    link: '/banquet-hall-ludhiana/',
    label: 'Explore Our Banquet Hall',
    icon: CalendarDays,
  },
  {
    title: 'Conference Room in Ludhiana',
    description:
      'Discover the conference room facilities at Hotel Green Garden, Ludhiana for business meetings, corporate gatherings, professional discussions and presentations.',
    link: '/conference-room-ludhiana/',
    label: 'Explore Our Conference Room',
    icon: Briefcase,
  },
  {
    title: 'Wedding & Events Venue in Ludhiana',
    description:
      'Explore Hotel Green Garden for wedding events and family celebrations in Ludhiana, including receptions, Haldi, Mehndi, ring ceremonies and other special occasions.',
    link: '/wedding-and-events/',
    label: 'Explore Wedding & Events',
    icon: Heart,
  },
  {
    title: 'Hotel Rooms in Ludhiana',
    description:
      'Explore Standard, Deluxe, Luxury Suite and Premium rooms at Hotel Green Garden, Tajpur Road, Ludhiana. View room options, facilities and booking details.',
    link: '/rooms/',
    label: 'Explore Our Hotel Rooms',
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
            Celebrations, Accommodation & Business Gatherings
          </p>

          <h2
            id="event-facilities-heading"
            className="mb-4 text-3xl font-bold text-[#173d2d] md:text-4xl"
          >
            Hotel Rooms, Banquet Hall & Conference Facilities in Ludhiana
          </h2>

          <p className="text-base leading-7 text-gray-600">
            Hotel Green Garden, Opp. HDFC Bank, Tajpur Road,
            Ludhiana offers accommodation and facilities for
            celebrations, family functions and business gatherings.
            Explore our hotel rooms, banquet hall, conference room
            and wedding event facilities below.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {eventLinks.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.link}
                className="group rounded-2xl border border-[#e8e0ce] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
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
