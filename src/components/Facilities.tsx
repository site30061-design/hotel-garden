
import React from 'react';
import {
  Hotel,
  Utensils,
  CalendarDays,
  Waves,
  Leaf,
  Users,
  MapPin,
  BriefcaseBusiness,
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
  color: string;
  items: FacilityItem[];
}

export default function Facilities() {
  const facilities: FacilitySection[] = [
    {
      title: 'Hotel Rooms in Ludhiana',
      subtitle: 'Accommodation at Hotel Green Garden, Tajpur Road',
      icon: <Hotel className="w-6 h-6" />,
      color: 'emerald',
      items: [
        {
          icon: <Hotel className="w-5 h-5" />,
          title: '17 Hotel Rooms in Ludhiana',
          description:
            'Choose from 17 hotel rooms at Hotel Green Garden for your stay in Ludhiana.',
        },
        {
          icon: <BriefcaseBusiness className="w-5 h-5" />,
          title: 'Luxury Rooms',
          description:
            'Explore our luxury room options for a comfortable stay on Tajpur Road, Ludhiana.',
        },
        {
          icon: <Leaf className="w-5 h-5" />,
          title: 'Garden View Rooms',
          description:
            'Enjoy garden view room options at Hotel Green Garden in Ludhiana.',
        },
      ],
    },
    {
      title: 'Restaurant in Ludhiana',
      subtitle: 'In-house dining at Hotel Green Garden',
      icon: <Utensils className="w-6 h-6" />,
      color: 'orange',
      items: [
        {
          icon: <Utensils className="w-5 h-5" />,
          title: 'In-House Restaurant',
          description:
            'Enjoy dining at the in-house restaurant located within Hotel Green Garden, Tajpur Road, Ludhiana.',
        },
        {
          icon: <Users className="w-5 h-5" />,
          title: 'Dining for Guests and Visitors',
          description:
            'Restaurant dining is available for hotel guests and visitors at our Ludhiana property.',
        },
      ],
    },
    {
      title: 'Banquet Hall in Ludhiana',
      subtitle: 'A venue for family functions and celebrations',
      icon: <CalendarDays className="w-6 h-6" />,
      color: 'blue',
      items: [
        {
          icon: <CalendarDays className="w-5 h-5" />,
          title: 'Banquet Hall for Events',
          description:
            'Explore the banquet hall at Hotel Green Garden for family functions, celebrations and special occasions in Ludhiana.',
        },
        {
          icon: <Users className="w-5 h-5" />,
          title: 'Family Functions and Gatherings',
          description:
            'Contact our team to enquire about hosting family gatherings and events at our Tajpur Road property.',
        },
      ],
    },
    {
      title: 'Conference Room and Pool Area',
      subtitle: 'Additional facilities at our Ludhiana hotel',
      icon: <Waves className="w-6 h-6" />,
      color: 'slate',
      items: [
        {
          icon: <BriefcaseBusiness className="w-5 h-5" />,
          title: 'Conference Room in Ludhiana',
          description:
            'Our conference room provides a venue option for business meetings and professional gatherings at Hotel Green Garden.',
        },
        {
          icon: <Waves className="w-5 h-5" />,
          title: 'Hotel Pool Area',
          description:
            'Hotel Green Garden features a pool area. Pool access is available at an additional charge.',
        },
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: {
      [key: string]: {
        text: string;
        iconBg: string;
        border: string;
      };
    } = {
      emerald: {
        text: 'text-emerald-700',
        iconBg: 'bg-emerald-100',
        border: 'hover:border-emerald-200',
      },
      orange: {
        text: 'text-orange-700',
        iconBg: 'bg-orange-100',
        border: 'hover:border-orange-200',
      },
      blue: {
        text: 'text-blue-700',
        iconBg: 'bg-blue-100',
        border: 'hover:border-blue-200',
      },
      slate: {
        text: 'text-slate-700',
        iconBg: 'bg-slate-100',
        border: 'hover:border-slate-200',
      },
    };

    return colors[color] || colors.emerald;
  };

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="bg-emerald-950 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-emerald-300 uppercase tracking-widest text-sm font-semibold mb-4">
            Hotel Green Garden, Ludhiana
          </p>

          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Hotel Facilities in Ludhiana
          </h1>

          <p className="max-w-3xl mx-auto text-base md:text-lg text-emerald-100 leading-relaxed">
            Discover the facilities at Hotel Green Garden on
            Tajpur Road, Ludhiana. Our property features 17 hotel
            rooms, luxury room options, garden view rooms, an
            in-house restaurant, banquet hall, conference room
            and pool area.
          </p>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <p className="text-emerald-700 font-semibold uppercase tracking-wider text-sm mb-3">
            Explore Our Property
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Facilities at Hotel Green Garden, Tajpur Road
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Looking for hotel accommodation, a restaurant,
            banquet hall or conference room in Ludhiana?
            Explore the facilities available at Hotel Green Garden.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {facilities.map((section, index) => {
            const colorClasses = getColorClasses(section.color);

            return (
              <section
                key={index}
                className={`bg-white border border-gray-100 rounded-2xl p-7 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300 ${colorClasses.border}`}
              >
                <div className="flex items-center gap-4 mb-3">
                  <div
                    className={`${colorClasses.iconBg} ${colorClasses.text} p-3 rounded-xl`}
                  >
                    {section.icon}
                  </div>

                  <h2 className={`text-xl md:text-2xl font-bold ${colorClasses.text}`}>
                    {section.title}
                  </h2>
                </div>

                <p className="text-gray-500 text-sm mb-6">
                  {section.subtitle}
                </p>

                <div className="space-y-5">
                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      <div className="flex items-start gap-3">
                        <div className={`${colorClasses.text} mt-1`}>
                          {item.icon}
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {item.title}
                          </h3>

                          <p className="text-gray-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {itemIndex < section.items.length - 1 && (
                        <div className="h-px bg-gray-100 mt-5" />
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      {/* Location Section */}
      <section className="bg-emerald-50 py-14">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <MapPin className="w-9 h-9 text-emerald-700 mx-auto mb-4" />

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Hotel on Tajpur Road, Ludhiana
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            Visit Hotel Green Garden, opposite HDFC Bank,
            Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd,
            Ludhiana, Punjab, India.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Opposite+HDFC+Bank+Tajpur+Road+Ludhiana"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Find Hotel Green Garden on Google Maps"
            className="inline-flex items-center justify-center bg-emerald-800 hover:bg-emerald-900 text-white font-semibold px-7 py-3 rounded-lg transition-colors"
          >
            View Location on Google Maps
          </a>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-emerald-950 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Contact Hotel Green Garden, Ludhiana
          </h2>

          <p className="text-emerald-100 text-base md:text-lg leading-relaxed mb-8">
            Enquire about our 17 hotel rooms, restaurant,
            banquet hall, conference room and pool area
            on Tajpur Road, Ludhiana.
          </p>

          <a
            href="/"
            className="inline-flex items-center justify-center bg-white text-emerald-900 hover:bg-emerald-100 font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Explore Our Hotel
          </a>
        </div>
      </section>
    </main>
  );
}
