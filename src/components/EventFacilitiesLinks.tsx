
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
    title: 'Hotel Rooms in Ludhiana',
    description:
      'Looking for a comfortable hotel in Ludhiana? Explore 17 rooms at Hotel Green Garden, Tajpur Road, including Standard, Deluxe, Luxury Suite and Premium categories. View room photographs, prices and booking options.',
    link: '/rooms/',
    label: 'Explore Hotel Rooms',
    icon: BedDouble,
    featured: true,
  },
  {
    title: 'Banquet Hall in Ludhiana',
    description:
      'Explore Hotel Green Garden banquet hall on Tajpur Road for weddings, marriage functions, receptions, birthdays, Haldi, Mehndi and family celebrations.',
    link: '/banquet-hall-ludhiana/',
    label: 'Explore Banquet Hall',
    icon: CalendarDays,
  },
  {
    title: 'Wedding & Events Venue in Ludhiana',
    description:
      'Host wedding events and family celebrations, including receptions, Haldi, Mehndi, ring ceremonies and other special occasions at Hotel Green Garden.',
    link: '/wedding-and-events/',
    label: 'Explore Wedding & Events',
    icon: Heart,
  },
  {
    title: 'Conference Room in Ludhiana',
    description:
      'Discover conference facilities at Hotel Green Garden for business meetings, corporate gatherings, professional discussions and presentations.',
    link: '/conference-room-ludhiana/',
    label: 'Explore Conference Room',
    icon: Briefcase,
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
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#765516]">
            Stay, Comfort & Celebrations
          </p>

          <h2
            id="event-facilities-heading"
            className="mb-4 text-3xl font-bold text-[#173d2d] md:text-4xl"
          >
            Explore Hotel Rooms & Facilities in Ludhiana
          </h2>

          <p className="text-base leading-7 text-[#595A54]">
            Hotel Green Garden is located opposite HDFC Bank
            on Tajpur Road, Bhamian Khurd, Ludhiana.
            Explore our 17 hotel rooms, pure vegetarian
            restaurant, banquet hall and conference facilities.
            Find accommodation and event options at one location.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {eventLinks.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.link}
                className={`group flex flex-col rounded-2xl border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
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

                <p className="mb-6 flex-grow text-sm leading-7 text-[#595A54]">
                  {item.description}
                </p>

                <a
                  href={item.link}
                  aria-label={`${item.label} at Hotel Green Garden, Tajpur Road, Ludhiana`}
                  className="inline-flex items-center gap-2 font-semibold text-[#765516] transition-colors hover:text-[#173d2d]"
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
