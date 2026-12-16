
const events = [
  {
    title: 'Wedding & Marriage Functions',
    description:
      'Celebrate your special wedding occasions at Hotel Green Garden, Ludhiana. Enquire about our banquet hall, lawn area and guest accommodation.',
    image: '/banquet-hall-ludhiana.webp',
    alt: 'Wedding and marriage function venue at Hotel Green Garden Ludhiana'
  },
  {
    title: 'Haldi Ceremony',
    description:
      'Plan your Haldi celebration with family and friends in a welcoming setting. Contact us to discuss available event arrangements.',
    image: '/LAWN.webp',
    alt: 'Lawn area at Hotel Green Garden for Haldi ceremony'
  },
  {
    title: 'Mehndi Ceremony',
    description:
      'Make your Mehndi function memorable with a celebration surrounded by your loved ones. Ask our team about venue options.',
    image: '/PROPERTY%20PHOTO.webp',
    alt: 'Hotel Green Garden property for Mehndi function'
  },
  {
    title: 'Wedding Reception',
    description:
      'Explore Hotel Green Garden for your wedding reception and family gatherings. Enquire about the banquet hall and available facilities.',
    image: '/banquet-hall-ludhiana.webp',
    alt: 'Banquet hall for wedding reception in Ludhiana'
  },
  {
    title: 'Ring Ceremony & Engagement',
    description:
      'Celebrate your engagement or ring ceremony with your family. Contact us to discuss your preferred date and event requirements.',
    image: '/LAWN.webp',
    alt: 'Hotel Green Garden lawn for engagement and ring ceremony'
  },
  {
    title: 'Birthday & Anniversary',
    description:
      'Plan birthday parties, anniversaries and special family celebrations at Hotel Green Garden.',
    image: '/PROPERTY%20PHOTO.webp',
    alt: 'Hotel Green Garden for birthday and anniversary celebrations'
  },
  {
    title: 'Family Functions',
    description:
      'Explore venue options for family get-togethers, festive celebrations and other special occasions.',
    image: '/LAWN.webp',
    alt: 'Hotel Green Garden lawn for family functions'
  },
  {
    title: 'Corporate Events & Meetings',
    description:
      'Enquire about conference facilities and accommodation for business meetings and corporate gatherings.',
    image: '/banquet-hall-ludhiana.webp',
    alt: 'Hotel Green Garden facilities for corporate events'
  }
];

const facilities = [
  'Banquet Hall',
  'Lawn & Garden Area',
  'In-house Restaurant',
  'Guest Room Accommodation',
  'Conference Facilities',
  'Pool Area (additional charges apply)'
];

export default function WeddingEvents() {
  const phoneNumber = '917814391779';

  const whatsappMessage =
    'Hello Hotel Green Garden! I want to enquire about wedding and event bookings in Ludhiana. Please share the venue details and availability.';

  const whatsappLink =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="bg-white">

      {/* HERO SECTION */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/banquet-hall-ludhiana.webp"
            alt="Hotel Green Garden banquet hall in Ludhiana"
            width={1920}
            height={1080}
            className="w-full h-full object-cover opacity-35"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="text-emerald-300 font-semibold tracking-[0.2em] uppercase text-sm mb-4">
              Hotel Green Garden · Ludhiana
            </p>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
              Wedding & Events Venue in Ludhiana
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed mb-8">
              Celebrate weddings, Haldi, Mehndi, receptions, engagement
              ceremonies, birthdays and family functions at Hotel Green
              Garden, Tajpur Road, Ludhiana.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={`tel:${phoneNumber}`}
                className="inline-flex items-center justify-center rounded-lg bg-emerald-600 hover:bg-emerald-700 px-7 py-3 font-semibold text-white transition"
              >
                Call 78143-91779
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-white px-7 py-3 font-semibold text-white hover:bg-white hover:text-slate-900 transition"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-emerald-700 font-semibold uppercase tracking-widest text-sm mb-3">
            Special Occasions
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-5">
            Celebrate Your Special Moments at Hotel Green Garden
          </h2>

          <p className="text-slate-600 text-lg leading-relaxed">
            Looking for a wedding venue or function space in Ludhiana?
            Hotel Green Garden on Tajpur Road offers a banquet hall,
            lawn and garden area, in-house restaurant, guest rooms and
            conference facilities. Contact our team to discuss your
            occasion, preferred date and venue requirements.
          </p>
        </div>
      </section>

      {/* EVENT TYPES */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-emerald-700 font-semibold uppercase tracking-widest text-sm mb-3">
              Events & Celebrations
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Functions & Events We Welcome Enquiries For
            </h2>

            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
              Get in touch with us to discuss arrangements and availability
              for your special occasion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {events.map((event) => (
              <article
                key={event.title}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="h-52 overflow-hidden bg-slate-100">
                  <img
                    src={event.image}
                    alt={event.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error(
                        'Event image failed to load:',
                        event.image
                      );
                    }}
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {event.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed text-sm">
                    {event.description}
                  </p>

                  <a
                    href={`tel:${phoneNumber}`}
                    className="inline-block mt-5 text-emerald-700 font-semibold hover:text-emerald-900"
                  >
                    Enquire Now →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BANQUET HALL VIDEO GALLERY */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-9">
            <p className="text-emerald-700 font-semibold uppercase tracking-widest text-sm mb-3">
              Explore Our Venue
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Hotel Green Garden Banquet Hall Video
            </h2>

            <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Take a look at our banquet hall at Hotel Green Garden,
              Tajpur Road, Ludhiana. Watch the video to explore the venue.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg bg-slate-950">
            <video
              className="w-full aspect-video object-contain"
              controls
              playsInline
              preload="metadata"
              poster="/banquet-hall-ludhiana.webp"
              aria-label="Hotel Green Garden banquet hall video in Ludhiana"
            >
              <source
                src="/banquet-hall-video.mp4"
                type="video/mp4"
              />
              Your browser does not support HTML video.
            </video>
          </div>

          <p className="text-center text-sm text-slate-500 mt-4">
            Hotel Green Garden · Banquet Hall · Ludhiana
          </p>
        </div>
      </section>

      {/* VENUE FACILITIES */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-emerald-700 font-semibold uppercase tracking-widest text-sm mb-3">
              Venue Facilities
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Event Facilities at Hotel Green Garden
            </h2>

            <p className="text-slate-600 leading-relaxed mb-7">
              Explore the available facilities at our Ludhiana property.
              Please contact us to confirm suitability, availability,
              charges and arrangements for your event.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {facilities.map((facility) => (
                <div
                  key={facility}
                  className="flex items-center gap-3 rounded-lg bg-slate-50 p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold">
                    ✓
                  </span>

                  <span className="font-medium text-slate-800 text-sm">
                    {facility}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="h-72 overflow-hidden rounded-2xl bg-slate-100 shadow-md">
              <img
                src="/LAWN.webp"
                alt="Garden and lawn area at Hotel Green Garden Ludhiana"
                width={1200}
                height={800}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="h-64 overflow-hidden rounded-2xl bg-slate-100 shadow-md">
              <img
                src="/banquet-hall-ludhiana.webp"
                alt="Banquet hall at Hotel Green Garden Ludhiana"
                width={1200}
                height={800}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-emerald-300 font-semibold uppercase tracking-widest text-sm mb-3">
            Find Our Venue
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mb-5">
            Hotel Green Garden, Tajpur Road, Ludhiana
          </h2>

          <p className="text-gray-300 leading-relaxed mb-3">
            Opp. HDFC Bank, Guru Ram Das Nagar, Bhamian Khurd,
            Ludhiana, Punjab 141015.
          </p>

          <p className="text-gray-300 mb-8">
            Contact us for event enquiries, venue details and availability.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${phoneNumber}`}
              className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-7 py-3 font-semibold transition"
            >
              Call 78143-91779
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white hover:bg-white hover:text-slate-900 px-7 py-3 font-semibold transition"
            >
              WhatsApp Enquiry
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Tajpur+Road+Ludhiana"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-emerald-300 text-emerald-300 hover:bg-emerald-300 hover:text-slate-900 px-7 py-3 font-semibold transition"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">
          Wedding & Events – Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <h3 className="font-bold text-lg text-slate-900 mb-2">
              Does Hotel Green Garden accept wedding and marriage enquiries?
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Yes. You can contact Hotel Green Garden to enquire about
              wedding and marriage functions, venue options and availability.
            </p>
          </div>

          <div className="border-b border-slate-200 pb-5">
            <h3 className="font-bold text-lg text-slate-900 mb-2">
              Can I enquire about Haldi and Mehndi functions?
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Yes. Contact our team to discuss Haldi, Mehndi and other
              pre-wedding celebration arrangements.
            </p>
          </div>

          <div className="border-b border-slate-200 pb-5">
            <h3 className="font-bold text-lg text-slate-900 mb-2">
              Does the property have a banquet hall and lawn?
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Hotel Green Garden has a banquet hall and lawn area.
              Please contact us to confirm availability and suitability
              for your event.
            </p>
          </div>

          <div className="border-b border-slate-200 pb-5">
            <h3 className="font-bold text-lg text-slate-900 mb-2">
              How can I enquire about event booking?
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Call 78143-91779 or contact us on WhatsApp to discuss
              your preferred date and event requirements.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
