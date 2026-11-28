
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
      subtitle: 'Comfortable accommodation at Hotel Green Garden',
      icon: <Hotel className="w-6 h-6" />,
      color: 'emerald',
      items: [
        {
          icon: <Hotel className="w-5 h-5" />,
          title: '17 Hotel Rooms',
          description:
            'Choose from 17 hotel rooms for your stay in Ludhiana.',
        },
        {
          icon: <BriefcaseBusiness className="w-5 h-5" />,
          title: 'Luxury Room Options',
          description:
            'Explore our luxury room options at Hotel Green Garden.',
        },
        {
          icon: <Leaf className="w-5 h-5" />,
          title: 'Garden View Rooms',
          description:
            'Select garden view room options for your stay on Tajpur Road.',
        },
      ],
    },
    {
      title: 'Restaurant in Ludhiana',
      subtitle: 'Dining facility at Hotel Green Garden',
      icon: <Utensils className="w-6 h-6" />,
      color: 'orange',
      items: [
        {
          icon: <Utensils className="w-5 h-5" />,
          title: 'In-House Restaurant',
          description:
            'Enjoy dining at the restaurant located within Hotel Green Garden, Ludhiana.',
        },
        {
          icon: <Users className="w-5 h-5" />,
          title: 'Dining for Guests',
          description:
            'A dining facility for guests staying at our hotel and visitors.',
        },
      ],
    },
    {
      title: 'Banquet Hall & Events',
      subtitle: 'Venue facilities for functions and celebrations',
      icon: <CalendarDays className="w-6 h-6" />,
      color: 'blue',
      items: [
        {
          icon: <CalendarDays className="w-5 h-5" />,
          title: 'Banquet Hall in Ludhiana',
          description:
            'Explore our banquet hall for family functions, celebrations and events.',
        },
        {
          icon: <Users className="w-5 h-5" />,
          title: 'Family Functions',
          description:
            'A venue option for family gatherings and special occasions.',
        },
      ],
    },
    {
      title: 'Conference & Pool Facilities',
      subtitle: 'Additional facilities at our Tajpur Road property',
      icon: <Waves className="w-6 h-6" />,
      color: 'slate',
      items: [
        {
          icon: <BriefcaseBusiness className="w-5 h-5" />,
          title: 'Conference Room',
          description:
            'Conference room facility for business meetings and professional gatherings.',
        },
        {
          icon: <Waves className="w-5 h-5" />,
          title: 'Pool Area',
          description:
            'Our property features a pool area. Pool access is available at an additional charge.',
        },
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: {
      [key: string]: {
        bg: string;
        text: string;
        iconBg: string;
        border: string;
      };
    } = {
      emerald: {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        iconBg: 'bg-emerald-100',
        border: 'hover:border-emerald-200',
      },
      orange: {
        bg: 'bg-orange-50',
        text: 'text-orange-700',
        iconBg: 'bg-orange-100',
        border: 'hover:border-orange-200',
      },
      blue: {
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        iconBg: 'bg-blue-100',
        border: 'hover:border-blue-200',
      },
      slate: {
        bg: 'bg-slate-50',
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
            Explore the facilities at Hotel Green Garden on
            Tajpur Road, Ludhiana, including 17 hotel rooms,
            luxury room options, garden view rooms, restaurant,
            banquet hall, conference room and pool area.
          </p>
        </div>
      </section>

      {/* Facilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <p className="text-emerald-700 font-semibold uppercase tracking-wider text-sm mb-3">
            Explore Our Property
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Facilities at Hotel Green Garden, Tajpur Road
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Whether you are looking for a hotel room, restaurant,
            banquet hall or conference facility in Ludhiana,
            discover the available facilities at our property.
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
                  <div className={`${colorClasses.iconBg} ${colorClasses.text} p-3 rounded-xl`}>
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
            href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Tajpur+Road+Ludhiana"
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
            Explore Hotel Green Garden, Ludhiana
          </h2>

          <p className="text-emerald-100 text-base md:text-lg leading-relaxed mb-8">
            Discover our 17 hotel rooms, restaurant, banquet
            hall, conference room and other facilities on
            Tajpur Road, Ludhiana.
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
