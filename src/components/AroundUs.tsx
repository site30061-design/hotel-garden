
import {
  ShoppingBag,
  Bus,
  MapPin,
  Building2,
  Utensils,
  Landmark,
  Music,
  HeartPulse,
  Navigation,
  ArrowUpRight,
  TrainFront,
  TreePine,
  BriefcaseBusiness,
} from 'lucide-react';

interface LocationItem {
  icon: React.ReactNode;
  text: string;
  detail?: string;
}

interface LocationSection {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: LocationItem[];
}

export default function AroundUs() {
  const locations: LocationSection[] = [
    {
      title: 'Shopping & Dining',
      subtitle: 'Explore local shopping and food options',
      icon: <ShoppingBag className="w-6 h-6" />,
      items: [
        {
          icon: <ShoppingBag className="w-5 h-5" />,
          text: 'Shopping areas and malls',
        },
        {
          icon: <Utensils className="w-5 h-5" />,
          text: 'Local restaurants and cafes',
        },
        {
          icon: <Building2 className="w-5 h-5" />,
          text: 'Local markets and shopping streets',
        },
      ],
    },
    {
      title: 'Transportation',
      subtitle: 'Stay connected to important travel points',
      icon: <Bus className="w-6 h-6" />,
      items: [
        {
          icon: <Bus className="w-5 h-5" />,
          text: 'Ludhiana Bus Stand',
        },
        {
          icon: <TrainFront className="w-5 h-5" />,
          text: 'Ludhiana Railway Station',
        },
        {
          icon: <MapPin className="w-5 h-5" />,
          text: 'Road connectivity via Tajpur Road',
        },
      ],
    },
    {
      title: 'Places to Explore',
      subtitle: 'Discover popular places around Ludhiana',
      icon: <Landmark className="w-6 h-6" />,
      items: [
        {
          icon: <Landmark className="w-5 h-5" />,
          text: 'Maharaja Ranjit Singh War Museum',
        },
        {
          icon: <TreePine className="w-5 h-5" />,
          text: 'Rakh Bagh Park',
        },
        {
          icon: <Building2 className="w-5 h-5" />,
          text: 'Punjab Agricultural University Museum',
        },
        {
          icon: <Music className="w-5 h-5" />,
          text: 'Entertainment and leisure options',
        },
      ],
    },
    {
      title: 'Business & Essential Services',
      subtitle: 'Convenient for work and everyday needs',
      icon: <BriefcaseBusiness className="w-6 h-6" />,
      items: [
        {
          icon: <HeartPulse className="w-5 h-5" />,
          text: 'Medical and healthcare facilities',
        },
        {
          icon: <BriefcaseBusiness className="w-5 h-5" />,
          text: 'Business and commercial areas',
        },
        {
          icon: <Building2 className="w-5 h-5" />,
          text: 'Transport Nagar and Focal Point area',
        },
      ],
    },
  ];

  const mapUrl =
    'https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden%2C+Tajpur+Road%2C+Ludhiana%2C+Punjab';

  return (
    <main className="bg-[#f7f5ef] text-[#183b2d]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#102d23] py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-20 h-80 w-80 rounded-full border border-[#d5b779]" />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-[#d5b779]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c9ad72]/40 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#e0c58d]">
            <MapPin className="h-4 w-4" />
            Discover Ludhiana
          </span>

          <h1 className="mx-auto max-w-4xl font-serif text-4xl font-medium leading-tight text-[#fffdf7] sm:text-5xl lg:text-6xl">
            Explore the City
            <span className="block mt-2 text-[#d8bd83]">
              Around Hotel Green Garden
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            Discover shopping areas, transport connections, local attractions
            and business destinations while staying at Hotel Green Garden
            on Tajpur Road, Ludhiana.
          </p>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#d8bd83] px-7 py-4 text-sm font-bold text-[#183b2d] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#e8d3a5]"
          >
            <Navigation className="h-5 w-5" />
            Explore Our Location
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#a4874f]">
            Around the Hotel
          </span>

          <h2 className="mt-4 font-serif text-3xl font-medium text-[#183b2d] sm:text-4xl">
            Get to Know Ludhiana
          </h2>

          <p className="mt-5 text-base leading-8 text-[#68766d]">
            Whether you are visiting for business, leisure or a family trip,
            Hotel Green Garden gives you a comfortable base from which to
            explore different parts of Ludhiana.
          </p>
        </div>
      </section>

      {/* Location Cards */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {locations.map((section, index) => (
            <article
              key={section.title}
              className="group rounded-3xl border border-[#e8e2d4] bg-white p-7 shadow-[0_8px_30px_rgba(24,59,45,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c9ad72]/60 hover:shadow-[0_18px_45px_rgba(24,59,45,0.10)] sm:p-9"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#183b2d] text-[#dfc58e] transition-colors duration-300 group-hover:bg-[#a4874f] group-hover:text-white">
                  {section.icon}
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a4874f]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#183b2d]">
                    {section.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#7a857e]">
                    {section.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-0">
                {section.items.map((item, itemIndex) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-4 border-t border-[#eeeae1] py-4 first:border-t-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f2e9] text-[#987d49]">
                      {item.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold leading-6 text-[#344d40] sm:text-base">
                        {item.text}
                      </p>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#b29a6b] opacity-60 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Hotel Location Section */}
      <section className="bg-[#183b2d] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8bd83]">
              Find Us
            </span>

            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
              Your Stay in Ludhiana
              <span className="block text-[#d8bd83]">
                Starts Here
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-white/70">
              Visit Hotel Green Garden on Tajpur Road, Ludhiana.
              Explore the city and enjoy a comfortable stay with access
              to our hotel rooms, restaurant and other facilities.
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-white/15 bg-white/5 p-5">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-[#d8bd83]" />

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8bd83]">
                  Hotel Address
                </p>

                <p className="mt-2 text-sm leading-7 text-white sm:text-base">
                  Hotel Green Garden, Opposite HDFC Bank,
                  Tajpur Road, Guru Ram Das Nagar,
                  Bhamian Khurd, Ludhiana, Punjab, India.
                </p>
              </div>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d8bd83] px-7 py-4 text-sm font-bold text-[#183b2d] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ead6aa]"
            >
              <Navigation className="h-5 w-5" />
              Get Directions
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#d8bd83]/30 bg-[#244b3b] p-8 sm:p-10">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#d8bd83]/20" />
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#d8bd83]/20" />

            <div className="relative">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d8bd83] text-[#183b2d]">
                <MapPin className="h-8 w-8" />
              </div>

              <h3 className="font-serif text-3xl text-white">
                Hotel Green Garden
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/65">
                A comfortable place to stay for families, couples and
                business travellers visiting Ludhiana.
              </p>

              <div className="my-8 h-px bg-white/15" />

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <Building2 className="h-5 w-5 text-[#d8bd83]" />
                  <span className="text-sm text-white/85">
                    17 Hotel Rooms
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <Utensils className="h-5 w-5 text-[#d8bd83]" />
                  <span className="text-sm text-white/85">
                    In-house Restaurant
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <Music className="h-5 w-5 text-[#d8bd83]" />
                  <span className="text-sm text-white/85">
                    Banquet & Event Facilities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-xs leading-6 text-white/45">
          Travel distances and journey times depend on your route and
          traffic conditions. Please check Google Maps for current directions.
        </p>
      </section>
    </main>
  );
}
