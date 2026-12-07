
import {
  ArrowRight,
  CalendarDays,
  Briefcase,
  Heart,
} from 'lucide-react';

const eventLinks = [
  {
    title: 'Banquet Hall in Ludhiana',
    description:
      'Explore our banquet hall for weddings, birthdays, family functions and special celebrations.',
    link: '/banquet-hall-ludhiana/',
    label: 'Explore Banquet Hall',
    icon: CalendarDays,
  },
  {
    title: 'Conference Room in Ludhiana',
    description:
      'Discover a space for business meetings, conferences and corporate gatherings.',
    link: '/conference-room-ludhiana/',
    label: 'Explore Conference Room',
    icon: Briefcase,
  },
  {
    title: 'Wedding & Events Venue',
    description:
      'Enquire about wedding functions, receptions, Haldi, Mehndi and family celebrations.',
    link: '/wedding-and-events/',
    label: 'Explore Wedding & Events',
    icon: Heart,
  },
];

export default function EventFacilitiesLinks() {
  return (
    <section className="bg-[#f8f7f2] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#a88945]">
            Celebrations & Business Gatherings
          </p>

          <h2 className="mb-4 text-3xl font-bold text-[#173d2d] md:text-4xl">
            Events & Business Facilities at Hotel Green Garden
          </h2>

          <p className="text-base leading-7 text-gray-600">
            Explore event and business facilities at Hotel Green Garden,
            Tajpur Road, Ludhiana.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {eventLinks.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.link}
                className="group rounded-2xl border border-[#e8e0ce] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#173d2d] text-[#e5c77d]">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mb-3 text-xl font-bold text-[#173d2d]">
                  {item.title}
                </h3>

                <p className="mb-6 min-h-[84px] text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

                <a
                  href={item.link}
                  className="inline-flex items-center gap-2 font-semibold text-[#9b7936] transition-colors hover:text-[#173d2d]"
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
