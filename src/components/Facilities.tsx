
import {
  CalendarDays,
  Utensils,
  Waves,
  Briefcase,
  Music,
  Trees,
  Users,
} from 'lucide-react';

const facilities = [
  {
    icon: <Utensils className="h-6 w-6" />,
    title: 'In-House Restaurant',
    description:
      'Enjoy food and dining at the in-house restaurant of Hotel Green Garden, Ludhiana.',
    image: '/PROPERTY%20PHOTO.webp',
    imageAlt: 'Hotel Green Garden restaurant and property',
  },
  {
    icon: <CalendarDays className="h-6 w-6" />,
    title: 'Banquet Hall for Events',
    description:
      'Celebrate weddings, family functions, birthdays and special occasions at Hotel Green Garden.',
    image: '/banquet-hall-1.jpg.webp',
    imageAlt: 'Banquet hall at Hotel Green Garden, Ludhiana',
  },
  {
    icon: <Briefcase className="h-6 w-6" />,
    title: 'Conference Room',
    description:
      'A dedicated venue option for business meetings, conferences and professional gatherings.',
    image: '/CONFERENCE%20ROOM.jpg.PNG',
    imageAlt: 'Conference room at Hotel Green Garden, Ludhiana',
  },
  {
    icon: <Waves className="h-6 w-6" />,
    title: 'Swimming Pool',
    description:
      'Enjoy the pool area at Hotel Green Garden. Pool access is available at an additional charge.',
    image: '/360%20VIEW.webp',
    imageAlt: 'Hotel Green Garden pool area',
  },
  {
    icon: <Trees className="h-6 w-6" />,
    title: 'Garden and Lawn',
    description:
      'Relax in the garden surroundings and enjoy an outdoor setting for celebrations.',
    image: '/LAWN.webp',
    imageAlt: 'Garden lawn at Hotel Green Garden',
  },
  {
    icon: <Music className="h-6 w-6" />,
    title: 'Live Singing and Entertainment',
    description:
      'Make special occasions memorable with live singing and entertainment arrangements.',
    image: '/PROPERTY%20PHOTO.webp',
    imageAlt: 'Hotel Green Garden property',
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: 'Family Celebrations',
    description:
      'A venue for family gatherings, birthdays, weddings and other special occasions.',
    image: '/LAWN.webp',
    imageAlt: 'Outdoor celebration space at Hotel Green Garden',
  },
];

export default function Facilities() {
  return (
    <main className="min-h-screen bg-[#f8f7f2]">
      <section className="bg-[#123c2d] px-4 py-16 text-center text-white md:py-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#d6b56d]">
          Hotel Green Garden
        </p>

        <h1 className="text-3xl font-bold md:text-5xl">
          Hotel Facilities in Ludhiana
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/85 md:text-lg">
          Explore our rooms, dining, banquet hall, conference facilities,
          garden and other amenities for a comfortable stay and memorable events.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#a47c37]">
            Comfort and Convenience
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#173d30] md:text-3xl">
            Our Hotel Facilities
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => (
            <article
              key={facility.title}
              className="group overflow-hidden rounded-2xl border border-[#e8e2d5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-56 overflow-hidden bg-gray-100">
                <img
                  src={facility.image}
                  alt={facility.imageAlt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(event) => {
                    console.error(
                      'Facility image failed to load:',
                      facility.image
                    );
                    event.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              <div className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf3ed] text-[#174b36]">
                  {facility.icon}
                </div>

                <h3 className="text-xl font-bold text-[#173d30]">
                  {facility.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {facility.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
