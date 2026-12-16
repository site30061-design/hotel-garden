
import {
  CalendarDays,
  Users,
  Sparkles,
  MessageCircle,
  MapPin,
  ArrowRight,
  Heart,
} from 'lucide-react';

export default function BanquetHallPage() {
  const whatsappMessage = encodeURIComponent(
    'Hello Hotel Green Garden, I would like to enquire about your banquet hall in Ludhiana. Please share availability, pricing and event details.'
  );

  const whatsappLink = `https://wa.me/917814391779?text=${whatsappMessage}`;

  const handleImageError = (
    event: React.SyntheticEvent<HTMLImageElement>
  ) => {
    console.error('Banquet image failed to load:', event.currentTarget.src);
  };

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#24372D]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#123B2D] px-4 py-20 text-center text-white md:py-28">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, #D8B66A 0, transparent 35%), radial-gradient(circle at 85% 80%, #D8B66A 0, transparent 30%)',
          }}
        />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-6 flex items-center justify-center gap-3 text-[#D8B66A]">
            <Sparkles size={18} />
            <p className="text-xs font-bold uppercase tracking-[0.25em]">
              Hotel Green Garden · Ludhiana
            </p>
            <Sparkles size={18} />
          </div>

          <p className="mb-5 text-sm uppercase tracking-[0.2em] text-[#E5D6B5]">
            Tajpur Road · Punjab
          </p>

          <h1 className="font-serif text-3xl font-bold leading-tight md:text-6xl">
            Banquet Hall in Ludhiana
            <span className="mt-3 block text-[#D8B66A]">
              Celebrate Your Special Moments
            </span>
          </h1>

          <div className="mx-auto my-7 h-1 w-24 rounded-full bg-[#D8B66A]" />

          <p className="mx-auto max-w-3xl text-base leading-8 text-[#E6E9E4] md:text-lg">
            Plan weddings, birthdays, family functions and special
            celebrations at Hotel Green Garden, opposite HDFC Bank,
            Tajpur Road, Ludhiana. Contact our team to enquire about
            banquet hall availability and event arrangements.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D8B66A] px-8 py-4 font-bold text-[#173B2D] shadow-lg transition hover:bg-[#E6C987]"
          >
            <MessageCircle size={20} />
            Enquire About Banquet Hall
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
              Weddings · Functions · Celebrations
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight text-[#173B2D] md:text-4xl">
              A Venue for Your Memorable Celebrations
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#C5A15D]" />

            <p className="mt-6 leading-8 text-gray-600">
              Looking for a banquet hall in Ludhiana for your special
              occasion? Hotel Green Garden offers a banquet hall for
              weddings, family functions, birthdays and other celebrations.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Our Tajpur Road location makes it convenient to enquire
              about event arrangements at Hotel Green Garden. Contact
              our team to discuss your event requirements and availability.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#DCC99F] bg-white p-3 shadow-xl">
            <img
              src="/banquet-hall-1.jpg.webp"
              alt="Banquet hall at Hotel Green Garden in Ludhiana"
              className="h-72 w-full rounded-2xl object-cover md:h-96"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              onError={handleImageError}
            />
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="bg-[#EDE7D9] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
              Special Occasions
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
              Events and Celebrations
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C5A15D]" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <Heart size={30} />,
                title: 'Weddings',
                description: 'Celebrate wedding functions and special family occasions.',
              },
              {
                icon: <Users size={30} />,
                title: 'Family Functions',
                description: 'Plan family gatherings and get-togethers.',
              },
              {
                icon: <CalendarDays size={30} />,
                title: 'Birthday Parties',
                description: 'Make birthday celebrations memorable.',
              },
              {
                icon: <Sparkles size={30} />,
                title: 'Special Events',
                description: 'Enquire about arrangements for your special occasions.',
              },
            ].map((event) => (
              <div
                key={event.title}
                className="rounded-2xl border border-[#E3D7C0] bg-[#FFFEFA] p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E5D6B5] bg-[#F5F1E8] text-[#174B36]">
                  {event.icon}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#173B2D]">
                  {event.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A17A38]">
            Our Venue
          </p>

          <h2 className="font-serif text-3xl font-bold text-[#173B2D] md:text-4xl">
            Banquet Hall at Hotel Green Garden
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <img
            src="/banquet-hall-1.jpg.webp"
            alt="Hotel Green Garden banquet hall in Ludhiana"
            className="h-72 w-full rounded-2xl border border-[#DCC99F] object-cover shadow-md"
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            onError={handleImageError}
          />

          <img
            src="/BANQUET%20HALL.webp"
            alt="Banquet hall venue for celebrations at Hotel Green Garden"
            className="h-72 w-full rounded-2xl border border-[#DCC99F] object-cover shadow-md"
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            onError={handleImageError}
          />
        </div>
      </section>

      {/* Location and CTA */}
      <section className="bg-[#123B2D] px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8B66A] text-[#173B2D]">
            <MessageCircle size={30} />
          </div>

          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Enquire About Our Banquet Hall
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#E6E9E4]">
            Contact Hotel Green Garden to discuss your event,
            banquet hall availability and arrangements in Ludhiana.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D8B66A] px-8 py-4 font-bold text-[#173B2D] shadow-lg transition hover:bg-[#E6C987]"
          >
            <MessageCircle size={20} />
            Enquire on WhatsApp
            <ArrowRight size={18} />
          </a>

          <div className="mt-9 flex items-center justify-center gap-2 text-sm text-[#E5D6B5]">
            <MapPin size={18} />
            Opposite HDFC Bank, Tajpur Road, Ludhiana, Punjab – 141015
          </div>

          <p className="mt-4 text-sm text-[#E5D6B5]">
            Phone: 78143-91779
          </p>
        </div>
      </section>
    </main>
  );
}
