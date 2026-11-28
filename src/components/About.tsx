
import React from 'react';
import {
  Leaf,
  Award,
  Users,
  Heart,
  MapPin,
  Shield,
  Hotel,
  Utensils,
  CalendarDays,
  Waves,
  Eye,
  Sparkles,
} from 'lucide-react';

const features = [
  {
    icon: <Hotel className="w-7 h-7" />,
    title: '17 Hotel Rooms in Ludhiana',
    description:
      'Choose from 17 comfortable hotel rooms, including luxury room options and garden view accommodation at Hotel Green Garden.',
  },
  {
    icon: <Award className="w-7 h-7" />,
    title: 'Luxury Rooms in Ludhiana',
    description:
      'Explore our luxury room options, designed to offer a comfortable and welcoming stay for guests visiting Ludhiana.',
  },
  {
    icon: <Leaf className="w-7 h-7" />,
    title: 'Garden View Rooms',
    description:
      'Enjoy our garden view room options and a pleasant atmosphere during your stay at Hotel Green Garden.',
  },
  {
    icon: <Utensils className="w-7 h-7" />,
    title: 'Hotel with Restaurant in Ludhiana',
    description:
      'Enjoy dining at our in-house restaurant, conveniently located within Hotel Green Garden on Tajpur Road.',
  },
  {
    icon: <CalendarDays className="w-7 h-7" />,
    title: 'Banquet Hall and Conference Room',
    description:
      'Our banquet hall and conference room facilities are available for family functions, celebrations, events and business meetings.',
  },
  {
    icon: <Waves className="w-7 h-7" />,
    title: 'Pool Area',
    description:
      'Our property also features a pool area. Pool access is available at an additional charge.',
  },
];

const reasons = [
  {
    icon: <Users className="w-6 h-6" />,
    title: 'For Families, Couples and Business Travellers',
    description:
      'Hotel accommodation for families, couples and business travellers visiting Ludhiana.',
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Comfortable Hospitality',
    description:
      'We aim to provide a welcoming atmosphere and a comfortable experience for every guest.',
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Hotel on Tajpur Road, Ludhiana',
    description:
      'Find Hotel Green Garden opposite HDFC Bank on Tajpur Road, Ludhiana, Punjab.',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Multiple Facilities Under One Roof',
    description:
      'Explore hotel rooms, restaurant, banquet hall, conference room and pool area facilities at one property.',
  },
];

function About() {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-emerald-950 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-emerald-300 uppercase tracking-widest text-sm font-semibold mb-4">
            Welcome to Hotel Green Garden
          </p>

          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            About Hotel Green Garden, Ludhiana
          </h1>

          <p className="max-w-3xl mx-auto text-base md:text-lg text-emerald-100 leading-relaxed">
            Looking for a hotel in Ludhiana? Hotel Green Garden
            offers 17 rooms, luxury room options, garden views,
            an in-house restaurant, banquet hall and conference
            facilities on Tajpur Road, Ludhiana.
          </p>
        </div>
      </section>

      {/* About Story */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-emerald-700 font-semibold uppercase tracking-wider text-sm mb-3">
              Our Story
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              A Comfortable Hotel Stay on Tajpur Road, Ludhiana
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Hotel Green Garden is a hotel in Ludhiana, located
              opposite HDFC Bank on Tajpur Road, in Guru Ram Das
              Nagar, Bhamian Khurd, Punjab. We welcome guests
              visiting the city for family visits, leisure stays
              and business purposes.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              Our property features 17 hotel rooms, including
              luxury room options and garden view rooms. Guests
              can also explore our in-house restaurant, banquet
              hall, conference room and pool area.
            </p>

            <p className="text-gray-600 leading-8">
              Whether you are searching for a hotel room in
              Ludhiana, a hotel with restaurant facilities, a
              banquet hall for a family function or a conference
              room for a business meeting, Hotel Green Garden
              offers multiple facilities at one location.
            </p>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-8 md:p-10">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <Hotel className="w-9 h-9 text-emerald-700 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900">17</div>
                <p className="text-gray-600 text-sm mt-2">Hotel Rooms</p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <Sparkles className="w-9 h-9 text-emerald-700 mx-auto mb-3" />
                <div className="text-lg font-bold text-gray-900 mt-2">
                  Luxury
                </div>
                <p className="text-gray-600 text-sm mt-2">Room Options</p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <Eye className="w-9 h-9 text-emerald-700 mx-auto mb-3" />
                <div className="text-lg font-bold text-gray-900 mt-2">
                  Garden
                </div>
                <p className="text-gray-600 text-sm mt-2">View Rooms</p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <Utensils className="w-9 h-9 text-emerald-700 mx-auto mb-3" />
                <div className="text-lg font-bold text-gray-900 mt-2">
                  Restaurant
                </div>
                <p className="text-gray-600 text-sm mt-2">Dining Facility</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-emerald-700 font-semibold uppercase tracking-wider text-sm mb-3">
              Our Facilities
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hotel Facilities at Green Garden, Ludhiana
            </h2>

            <p className="text-gray-600 leading-relaxed">
              From comfortable hotel rooms to dining and event
              facilities, explore what Hotel Green Garden offers
              on Tajpur Road, Ludhiana.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-emerald-700 mb-5">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-emerald-700 font-semibold uppercase tracking-wider text-sm mb-3">
              Why Choose Us
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Stay at Hotel Green Garden Ludhiana?
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Discover a hotel with rooms, dining and event
              facilities at a convenient Tajpur Road location
              in Ludhiana.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl p-6 hover:border-emerald-300 transition-colors"
              >
                <div className="text-emerald-700 mb-4">
                  {reason.icon}
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {reason.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="bg-emerald-50 py-14">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <MapPin className="w-9 h-9 text-emerald-700 mx-auto mb-4" />

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Find Our Hotel on Tajpur Road, Ludhiana
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            Hotel Green Garden, Opposite HDFC Bank,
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
            Plan Your Stay at Hotel Green Garden, Ludhiana
          </h2>

          <p className="text-emerald-100 text-base md:text-lg leading-relaxed mb-8">
            Explore our 17 hotel rooms, luxury room options
            and garden view accommodation. Discover our
            restaurant and event facilities on Tajpur Road.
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

export default About;
