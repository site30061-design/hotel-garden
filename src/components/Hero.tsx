
import {
  ChevronUp,
  ChevronDown,
  Calendar,
  Users,
  Search,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeroProps {
  onSearch: (filters: SearchFilters) => void;
}

export interface SearchFilters {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

const images = [
  {
    src: '/STANDARD%20ROOM%20(1).webp',
    alt: 'Standard hotel room at Hotel Green Garden, Ludhiana',
  },
  {
    src: '/PROPERTY%20PHOTO.webp',
    alt: 'Hotel Green Garden property on Tajpur Road, Ludhiana',
  },
  {
    src: '/360%20VIEW.webp',
    alt: 'Hotel Green Garden property 360 degree view, Ludhiana',
  },
  {
    src: '/LAWN.webp',
    alt: 'Garden lawn at Hotel Green Garden, Ludhiana',
  },
  {
    src: '/banquet-hall-ludhiana.webp',
    alt: 'Banquet hall at Hotel Green Garden, Ludhiana',
  },
  {
    src: '/conference-room-ludhiana.webp',
    alt: 'Conference room at Hotel Green Garden, Ludhiana',
  },
];

const getLocalDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getFollowingDate = (value: string) => {
  const date = new Date(`${value}T00:00:00`);
  date.setDate(date.getDate() + 1);
  return getLocalDate(date);
};

const getTomorrow = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return getLocalDate(date);
};

const celebrationEvents = [
  'Marriage & Wedding Functions',
  'Haldi Ceremony',
  'Mehndi Function',
  'Wedding Reception',
  'Ring Ceremony',
  'Engagement Party',
  'Birthday Celebrations',
  'Anniversary Functions',
  'Family Get-Togethers',
  'Pre-Wedding Celebrations',
  'Corporate Gatherings',
  'Other Special Occasions',
];

export default function Hero({ onSearch }: HeroProps) {
  const [filters, setFilters] = useState<SearchFilters>(() => ({
    location: '',
    checkIn: getLocalDate(new Date()),
    checkOut: getTomorrow(),
    guests: 1,
  }));

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const today = getLocalDate(new Date());

  // Preload the first hero image.
  useEffect(() => {
    const firstImage = new Image();
    firstImage.src = images[0].src;
  }, []);

  // Preload the next slideshow image before changing slides.
  useEffect(() => {
    let cancelled = false;
    let imageReady = false;
    let timerFinished = false;

    const nextIndex = (currentImageIndex + 1) % images.length;
    const nextImage = new Image();

    const showNextImage = () => {
      if (!cancelled && timerFinished && imageReady) {
        setCurrentImageIndex(nextIndex);
      }
    };

    nextImage.onload = () => {
      imageReady = true;
      showNextImage();
    };

    nextImage.onerror = () => {
      imageReady = true;
      showNextImage();
    };

    nextImage.src = images[nextIndex].src;

    const timer = window.setTimeout(() => {
      timerFinished = true;

      if (nextImage.complete) {
        imageReady = true;
      }

      showNextImage();
    }, 5000);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      nextImage.onload = null;
      nextImage.onerror = null;
    };
  }, [currentImageIndex]);

  const handleCheckInChange = (value: string) => {
    if (!value) return;

    const followingDay = getFollowingDate(value);

    setFilters((prev) => ({
      ...prev,
      checkIn: value,
      checkOut:
        !prev.checkOut || prev.checkOut <= value
          ? followingDay
          : prev.checkOut,
    }));
  };

  const handleCheckOutChange = (value: string) => {
    setFilters((prev) => ({
      ...prev,
      checkOut: value,
    }));
  };

  const handleSearch = () => {
    if (!filters.checkIn || !filters.checkOut) {
      alert('Please select check-in and check-out dates.');
      return;
    }

    if (filters.checkOut <= filters.checkIn) {
      alert('Check-out date must be after the check-in date.');
      return;
    }

    onSearch(filters);
  };

  const incrementGuests = () => {
    setFilters((prev) => ({
      ...prev,
      guests: prev.guests + 1,
    }));
  };

  const decrementGuests = () => {
    setFilters((prev) => ({
      ...prev,
      guests: Math.max(1, prev.guests - 1),
    }));
  };

  const formatDisplayDate = (dateString: string) => {
    if (!dateString) {
      return { day: '--', month: '---', year: '' };
    }

    const date = new Date(`${dateString}T00:00:00`);

    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: date.toLocaleDateString('en-US', {
        month: 'short',
      }).toUpperCase(),
      year: date.getFullYear().toString(),
    };
  };

  const renderDatePicker = (
    value: string,
    min: string,
    label: string,
    onChange: (value: string) => void,
    mobile = false
  ) => {
    const date = formatDisplayDate(value);

    return (
      <div className="relative group/date">
        <input
          type="date"
          value={value}
          min={min}
          aria-label={`Select ${label} date`}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20"
        />

        <div
          className={`flex items-center gap-3 bg-white ${
            mobile ? 'rounded-xl p-3' : 'rounded-xl p-4'
          } border border-stone-200 group-hover/date:border-amber-600 transition-all shadow-sm`}
        >
          <Calendar
            className="text-emerald-900 shrink-0"
            size={mobile ? 19 : 22}
          />

          <div className="flex items-baseline gap-2">
            <span
              className={`${
                mobile ? 'text-3xl' : 'text-4xl'
              } font-serif font-semibold text-emerald-950`}
            >
              {date.day}
            </span>

            <div className="flex flex-col">
              <span className="text-xs font-bold text-emerald-900">
                {date.month}
              </span>
              <span className="text-[10px] text-stone-500">
                {date.year}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const currentImage = images[currentImageIndex];

  return (
    <section
      className="relative bg-[#10251d]"
      aria-label="Hotel Green Garden, Hotel in Ludhiana"
    >
      {/* HERO BANNER */}
      <div className="relative h-[560px] sm:h-[620px] lg:h-[690px] overflow-hidden bg-[#10251d]">
        <img
          key={currentImage.src}
          src={currentImage.src}
          alt={currentImage.alt}
          loading={currentImageIndex === 0 ? 'eager' : 'lazy'}
          fetchPriority={currentImageIndex === 0 ? 'high' : 'low'}
          decoding="async"
          width="1600"
          height="900"
          className="absolute inset-0 w-full h-full object-cover object-center animate-[fadeIn_1s_ease-in-out]"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-[#10251d]/90 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/25 pointer-events-none" />

        {/* HERO CONTENT */}
        <div className="relative z-10 flex flex-col items-center text-center px-5 pt-28 sm:pt-32 lg:pt-36">
          <div className="inline-flex items-center gap-2 border border-amber-300/50 bg-black/30 backdrop-blur-md rounded-full px-5 py-2 mb-5 shadow-lg">
            <Sparkles size={14} className="text-amber-300" />
            <span className="text-amber-100 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em]">
              Welcome to Hotel Green Garden
            </span>
          </div>

          <p className="text-white/90 text-[10px] sm:text-sm uppercase tracking-[0.3em] mb-4">
            Tajpur Road · Ludhiana · Punjab
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white leading-[1.12] max-w-5xl drop-shadow-xl">
            Hotel in Ludhiana
            <span className="block italic text-amber-200 mt-2">
              Hotel Green Garden
            </span>
          </h1>

          <div className="w-20 h-px bg-amber-300 mt-6 mb-5" />

          <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl drop-shadow-md px-2">
            Hotel Green Garden offers comfortable hotel accommodation on
            Tajpur Road, Ludhiana. Explore 17 rooms across Standard, Deluxe,
            Luxury Suite and Premium categories, along with a pure vegetarian
            restaurant, banquet hall and conference facilities. Indoor
            parking is available. Swimming pool access is available at an
            additional charge.
          </p>

          <div className="flex items-center justify-center gap-2 mt-5 text-amber-100 text-xs sm:text-sm tracking-wide">
            <MapPin size={15} className="shrink-0" />
            <span>
              Opposite HDFC Bank, Tajpur Road, Bhamian Khurd, Ludhiana
            </span>
          </div>

          <p className="text-white/85 text-xs sm:text-sm leading-relaxed max-w-2xl mt-4 px-2">
            Find your stay at Hotel Green Garden, opposite HDFC Bank,
            Tajpur Road, Bhamian Khurd, Ludhiana, Punjab 141015. Explore
            room photographs, rates, facilities and booking options for
            your visit.
          </p>
        </div>

        {/* SLIDESHOW INDICATORS - ACCESSIBLE TOUCH TARGETS */}
        <div className="absolute bottom-5 left-0 right-0 z-10 flex justify-center items-center gap-1">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-label={`Show hotel image ${index + 1}`}
              aria-pressed={currentImageIndex === index}
              onClick={() => setCurrentImageIndex(index)}
              className="w-11 h-11 min-w-11 min-h-11 flex items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 focus-visible:outline-offset-2"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  currentImageIndex === index
                    ? 'w-9 bg-amber-300'
                    : 'w-3 bg-white/60'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* BOOKING SECTION ANCHOR FOR HEADER BOOK NOW BUTTON */}
      <div id="booking" className="scroll-mt-32" />

      {/* DESKTOP BOOKING PANEL */}
      <div className="hidden md:block relative z-20 -mt-8 px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#faf8f2] rounded-2xl shadow-2xl border border-amber-200/70 p-5 lg:p-7">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-emerald-900 text-xs font-bold uppercase tracking-[0.2em]">
                  Plan Your Stay
                </p>
                <h2 className="text-2xl font-serif text-stone-900 mt-1">
                  Book Your Experience
                </h2>
              </div>

              <span className="text-xs text-stone-500">
                Choose your dates and guests
              </span>
            </div>

            <div className="grid grid-cols-4 gap-4 lg:gap-5">
              <div>
                <label className="block text-[11px] font-bold text-stone-600 uppercase tracking-widest mb-3">
                  Check-in
                </label>
                {renderDatePicker(
                  filters.checkIn,
                  today,
                  'check-in',
                  handleCheckInChange
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-600 uppercase tracking-widest mb-3">
                  Check-out
                </label>
                {renderDatePicker(
                  filters.checkOut,
                  getFollowingDate(filters.checkIn),
                  'check-out',
                  handleCheckOutChange
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-600 uppercase tracking-widest mb-3">
                  Guests
                </label>

                <div className="bg-white rounded-xl p-3.5 border border-stone-200 shadow-sm h-[74px] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={decrementGuests}
                    disabled={filters.guests <= 1}
                    aria-label="Decrease guests"
                    className="w-9 h-9 rounded-full border border-stone-300 text-emerald-900 flex items-center justify-center hover:bg-emerald-50 disabled:opacity-40 transition-colors"
                  >
                    <ChevronDown size={19} />
                  </button>

                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-emerald-800" />
                    <span className="text-2xl font-serif font-semibold text-emerald-950">
                      {filters.guests}
                    </span>
                    <span className="text-xs text-stone-500">
                      {filters.guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={incrementGuests}
                    aria-label="Increase guests"
                    className="w-9 h-9 rounded-full border border-stone-300 text-emerald-900 flex items-center justify-center hover:bg-emerald-50 transition-colors"
                  >
                    <ChevronUp size={19} />
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-end">
                <button
                  type="button"
                  onClick={handleSearch}
                  className="w-full min-h-[74px] bg-emerald-950 text-white px-5 py-4 rounded-xl hover:bg-emerald-800 transition-all font-semibold text-sm uppercase tracking-widest shadow-lg hover:shadow-xl flex items-center justify-center gap-3 border border-amber-400/60"
                >
                  <Search size={20} className="text-amber-300" />
                  Search Rooms
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE BOOKING PANEL */}
      <div className="md:hidden relative z-20 bg-[#10251d] px-4 pt-7 pb-8 -mt-1">
        <div className="max-w-lg mx-auto bg-[#faf8f2] rounded-2xl p-5 shadow-2xl border border-amber-300/50">
          <p className="text-emerald-900 text-[11px] font-bold uppercase tracking-[0.2em]">
            Plan Your Stay
          </p>

          <h2 className="text-2xl font-serif text-stone-900 mt-1 mb-5">
            Book Your Experience
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-2">
                Check-in
              </label>
              {renderDatePicker(
                filters.checkIn,
                today,
                'check-in',
                handleCheckInChange,
                true
              )}
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-2">
                Check-out
              </label>
              {renderDatePicker(
                filters.checkOut,
                getFollowingDate(filters.checkIn),
                'check-out',
                handleCheckOutChange,
                true
              )}
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-2">
                Guests
              </label>

              <div className="bg-white rounded-xl p-3 border border-stone-200 h-[66px] flex items-center justify-between">
                <button
                  type="button"
                  onClick={decrementGuests}
                  disabled={filters.guests <= 1}
                  aria-label="Decrease guests"
                  className="w-8 h-8 rounded-full border border-stone-300 text-emerald-900 flex items-center justify-center disabled:opacity-40"
                >
                  <ChevronDown size={18} />
                </button>

                <div className="flex items-center gap-2">
                  <Users size={16} className="text-emerald-800" />
                  <span className="text-xl font-serif font-semibold text-emerald-950">
                    {filters.guests}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={incrementGuests}
                  aria-label="Increase guests"
                  className="w-8 h-8 rounded-full border border-stone-300 text-emerald-900 flex items-center justify-center"
                >
                  <ChevronUp size={18} />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-end">
              <button
                type="button"
                onClick={handleSearch}
                className="w-full min-h-[66px] bg-emerald-950 text-white px-2 py-3 rounded-xl hover:bg-emerald-800 transition-all font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-amber-400/60 shadow-md"
              >
                <Search size={18} className="text-amber-300" />
                Search Rooms
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* WEDDING AND EVENTS SECTION */}
      <section
        className="bg-[#faf8f2] px-5 py-14 sm:py-16"
        aria-labelledby="wedding-events-heading"
      >
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-emerald-800 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-3">
            Weddings • Celebrations • Special Occasions
          </p>

          <h2
            id="wedding-events-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-emerald-950 leading-tight"
          >
            Wedding & Function Venue in Ludhiana
            <span className="block italic text-amber-700 mt-2">
              Celebrate Every Special Moment at Hotel Green Garden
            </span>
          </h2>

          <div className="w-20 h-px bg-amber-500 mx-auto my-6" />

          <p className="text-stone-700 text-sm sm:text-base leading-8 max-w-4xl mx-auto">
            Planning a marriage, Haldi function, Mehndi ceremony, wedding
            reception, Ring Ceremony, engagement party or special family
            function in Ludhiana? Celebrate your occasions at Hotel Green
            Garden, Tajpur Road, Ludhiana. Our property offers a banquet hall,
            lawn area and comfortable guest rooms for celebrations and
            gatherings. Contact us to discuss your event requirements and
            booking availability.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 mt-9 text-left">
            {celebrationEvents.map((event) => (
              <div
                key={event}
                className="flex items-center gap-3 bg-white border border-stone-200 rounded-xl p-3 sm:p-4 shadow-sm"
              >
                <span className="text-amber-600 text-lg">✦</span>
                <span className="text-emerald-950 text-xs sm:text-sm font-semibold">
                  {event}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-9">
            <a
              href="/wedding-and-events/"
              className="inline-flex items-center justify-center bg-emerald-950 text-white font-semibold px-6 py-3 rounded-xl hover:bg-emerald-800 transition-colors"
            >
              Explore Wedding & Events
            </a>

            <a
              href="/banquet-hall-ludhiana/"
              className="inline-flex items-center justify-center border border-emerald-900 text-emerald-950 font-semibold px-6 py-3 rounded-xl hover:bg-emerald-50 transition-colors"
            >
              View Banquet Hall
            </a>
          </div>

          <div className="mt-10 bg-emerald-950 rounded-2xl p-7 sm:p-9 text-white shadow-xl">
            <p className="text-amber-300 text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Your Celebration Starts Here
            </p>

            <h3 className="font-serif text-2xl sm:text-3xl mb-3">
              Enquire About Your Special Occasion
            </h3>

            <p className="text-white/85 text-sm sm:text-base leading-7 max-w-2xl mx-auto mb-6">
              Contact our team for venue details, availability and booking
              enquiries for weddings and special functions in Ludhiana.
            </p>

            <a
              href="tel:7814391779"
              className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-7 py-4 rounded-xl transition-colors shadow-lg"
            >
              Call Now: 78143-91779
            </a>

            <p className="text-white/70 text-xs mt-5">
              Hotel Green Garden · Opp. HDFC Bank · Tajpur Road · Ludhiana, Punjab
            </p>
          </div>
        </div>
      </section>

      {/* SEPARATE CONFERENCE ROOM SECTION */}
      <section
        className="bg-white px-5 py-14 sm:py-16"
        aria-labelledby="conference-room-heading"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <p className="text-emerald-800 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-3">
              Business Meetings • Corporate Gatherings
            </p>

            <h2
              id="conference-room-heading"
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-emerald-950 leading-tight"
            >
              Conference Room in Ludhiana
              <span className="block italic text-amber-700 mt-2">
                Hotel Green Garden
              </span>
            </h2>

            <div className="w-20 h-px bg-amber-500 mx-auto my-6" />

            <p className="text-stone-700 text-sm sm:text-base leading-8 max-w-4xl mx-auto">
              Looking for a conference room in Ludhiana for a business
              meeting, corporate gathering or professional event? Hotel Green
              Garden on Tajpur Road offers a conference room option for
              business and meeting requirements. Contact us to discuss
              availability and your event arrangements.
            </p>
          </div>

          <div className="mt-9 overflow-hidden rounded-2xl border border-amber-200 shadow-xl">
            <img
              src="/conference-room-ludhiana.webp"
              alt="Conference room at Hotel Green Garden, Tajpur Road, Ludhiana"
              loading="lazy"
              decoding="async"
              width="1086"
              height="1448"
              className="w-full h-[250px] sm:h-[380px] md:h-[480px] object-cover object-center"
            />

            <div className="bg-emerald-950 px-5 py-7 sm:py-9 text-center text-white">
              <p className="text-amber-300 text-xs font-bold uppercase tracking-[0.2em] mb-2">
                Business & Corporate Facilities
              </p>

              <h3 className="font-serif text-2xl sm:text-3xl">
                Plan Your Business Meeting
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/80 max-w-3xl mx-auto">
                Enquire about the conference room, meeting arrangements and
                availability at Hotel Green Garden, Ludhiana.
              </p>

              <div className="flex flex-wrap justify-center gap-3 mt-6">
                <a
                  href="/conference-room-ludhiana/"
                  className="inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-6 py-3 rounded-xl transition-colors"
                >
                  Explore Conference Room
                </a>

                <a
                  href="https://wa.me/917814391779?text=Hello%20Hotel%20Green%20Garden!%20I%20want%20to%20enquire%20about%20your%20conference%20room%20in%20Ludhiana."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-white/60 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
                >
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-stone-600 text-sm mb-4">
              Need accommodation for your visit or business trip?
            </p>

            <a
              href="/rooms/"
              className="inline-flex items-center justify-center border border-emerald-900 text-emerald-950 font-semibold px-6 py-3 rounded-xl hover:bg-emerald-50 transition-colors"
            >
              Explore Hotel Rooms
            </a>
          </div>
        </div>
      </section>
    </section>
  );
}
