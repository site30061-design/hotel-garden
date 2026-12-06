
import {
  CalendarDays,
  Utensils,
  Waves,
  Music,
  Briefcase,
  Trees,
  Users,
  Sparkles,
} from 'lucide-react';

interface FacilityItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

const facilities: FacilityItem[] = [
  {
    icon: <CalendarDays className="h-5 w-5" />,
    title: 'Banquet Hall for Events',
    description:
      'Explore the banquet hall at Hotel Green Garden for family functions, celebrations and special occasions in Ludhiana.',
    image: '/banquet-hall-ludhiana.webp',
    imageAlt: 'Banquet hall at Hotel Green Garden, Ludhiana',
  },
  {
    icon: <Briefcase className="h-5 w-5" />,
    title: 'Conference Room in Ludhiana',
    description:
      'Our conference room provides a venue option for business meetings and professional gatherings at Hotel Green Garden.',
    image: '/CONFERENCE%20ROOM.jpg.PNG',
    imageAlt: 'Conference room at Hotel Green Garden, Ludhiana',
  },
  {
    icon: <Utensils className="h-5 w-5" />,
    title: 'In-House Restaurant',
    description:
      'Enjoy convenient dining at our in-house restaurant, offering food options for guests staying at Hotel Green Garden.',
  },
  {
    icon: <Waves className="h-5 w-5" />,
    title: 'Swimming Pool',
    description:
      'Make your stay more enjoyable with access to our pool area. Pool access is available at an additional charge.',
  },
  {
    icon: <Music className="h-5 w-5" />,
    title: 'Live Music & Entertainment',
    description:
      'Enjoy live singing and entertainment during selected celebrations and special occasions at the hotel.',
  },
  {
    icon: <Trees className="h-5 w-5" />,
    title: 'Garden & Lawn Area',
    description:
      'Spend time in our garden and lawn area, suitable for outdoor gatherings and celebrations.',
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: 'Family Celebrations',
    description:
      'A venue option for birthdays, anniversaries, family get-togethers and other special occasions.',
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: 'Comfortable Stay',
    description:
      'Choose from our Standard, Deluxe, Luxury and Premium rooms for a comfortable stay in Ludhiana.',
  },
];

export default function Facilities() {
  return (
    <section
      id="facilities"
      className="bg-[#f8f7f2] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-[#a17b37]">
            Hotel Green Garden
          </span>

          <h2 className="mb-5 text-3xl font-bold tracking-tight text-[#173b2b] md:text-4xl">
            Facilities & Amenities
          </h2>

          <p className="text-base leading-7 text-gray-600 md:text-lg">
            Discover the facilities at Hotel Green Garden, Ludhiana,
            designed to make your stay, celebrations and business
            gatherings convenient and comfortable.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((item, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-[#e8e2d5] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#173b2b] text-[#e4bd70]">
                {item.icon}
              </div>

              <h3 className="mb-3 text-xl font-semibold text-[#173b2b]">
                {item.title}
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {item.description}
              </p>

              {item.image && (
                <div className="mt-5 overflow-hidden rounded-xl border border-[#e3ddcf] shadow-sm">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-64"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
