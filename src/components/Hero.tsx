
import {
  ChevronUp,
  ChevronDown,
  Calendar,
  Users,
  Search,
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
    src: '/banquet-hall-ludhiana.webp',
    alt: 'Banquet hall at Hotel Green Garden Ludhiana',
  },
  {
    src: '/STANDARD%20ROOM%20(1).webp',
    alt: 'Standard hotel room at Hotel Green Garden Ludhiana',
  },
  {
    src: '/PROPERTY%20PHOTO.webp',
    alt: 'Hotel Green Garden property in Ludhiana',
  },
  {
    src: '/LAWN.webp',
    alt: 'Garden lawn at Hotel Green Garden Ludhiana',
  },
  {
    src: '/360%20VIEW.webp',
    alt: '360 degree view of Hotel Green Garden Ludhiana',
  },
];

export default function Hero({ onSearch }: HeroProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
  });

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [previousImageIndex, setPreviousImageIndex] = useState<number | null>(null);

  // Load only the next slide, instead of downloading all photos together.
  useEffect(() => {
    let cancelled = false;
    let clearPreviousTimer: ReturnType<typeof setTimeout> | undefined;

    const switchTimer = setTimeout(() => {
      const nextIndex = (currentImageIndex + 1) % images.length;
      const nextImage = new Image();

      nextImage.onload = () => {
        if (cancelled) return;

        setPreviousImageIndex(currentImageIndex);
        setCurrentImageIndex(nextIndex);

        clearPreviousTimer = setTimeout(() => {
          setPreviousImageIndex(null);
        }, 1000);
      };

      nextImage.onerror = () => {
        if (!cancelled) {
          setCurrentImageIndex(nextIndex);
        }
      };

      nextImage.src = images[nextIndex].src;
    }, 5000);

    return () => {
      cancelled = true;
      clearTimeout(switchTimer);
      if (clearPreviousTimer) clearTimeout(clearPreviousTimer);
    };
  }, [currentImageIndex]);

  const handleSearch = () => {
    if (
      filters.checkIn &&
      filters.checkOut &&
      filters.checkOut <= filters.checkIn
    ) {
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

  const today = new Date().toLocaleDateString('en-CA');

  const formatDisplayDate = (dateString: string) => {
    if (!dateString) {
      return { day: '--', month: '---', year: '' };
    }

    const date = new Date(dateString + 'T00:00:00');

    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
      year: date.getFullYear().toString(),
    };
  };

  const checkInDate = formatDisplayDate(filters.checkIn);
  const checkOutDate = formatDisplayDate(filters.checkOut);

  const renderDatePicker = (
    value: string,
    min: string,
    label: string,
    onChange: (value: string) => void,
    mobile = false
  ) => {
    const date = formatDisplayDate(value);

    return (
      <div className="relative">
        <input
          type="date"
          value={value}
          min={min}
          aria-label={`Select ${label} date`}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
        />

        <div className={`bg-white/10 ${mobile ? 'rounded-xl p-4' : 'backdrop-blur-md rounded-2xl p-5'} border ${mobile ? 'border-white/30' : 'border-2 border-white/30 group-hover:border-white'} transition-all cursor-pointer shadow-2xl`}>
          <div className="flex items-baseline gap-2">
            <span className={`${mobile ? 'text-3xl' : 'text-5xl'} font-bold text-white`}>
              {date.day}
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white">{date.month}</span>
              <span className="text-xs text-white/80">{date.year}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      className="relative"
      aria-label="Hotel Green Garden, Ludhiana"
    >
      {/* HERO IMAGE SLIDER */}
      <div className="relative h-[420px] sm:h-[500px] md:h-[700px] overflow-hidden bg-slate-900">

        {/* Current photo */}
        <img
          key={images[currentImageIndex].src}
          src={images[currentImageIndex].src}
          alt={images[currentImageIndex].alt}
          loading="eager"
          fetchPriority={currentImageIndex === 0 ? 'high' : 'auto'}
          decoding="async"
          width="1600"
          height="900"
          className="absolute inset-0 w-full h-full object-cover z-[1] animate-[fadeIn_1s_ease-in-out]"
        />

        {/* Previous photo fades out */}
        {previousImageIndex !== null && (
          <img
            src={images[previousImageIndex].src}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            width="1600"
            height="900"
            className="absolute inset-0 w-full h-full object-cover z-[2] opacity-0 transition-opacity duration-1000"
          />
        )}

        <div className="absolute inset-0 z-[3] bg-gradient-to-b from-black/40 via-black/30 to-black/60 pointer-events-none" />

        {/* HERO TEXT */}
        <div className="absolute inset-0 z-[4] flex items-center justify-center px-4 pointer-events-none">
          <div className="text-center text-white max-w-5xl -mt-4 md:-mt-20">
            <p className="text-emerald-200 uppercase tracking-widest text-xs sm:text-sm md:text-base font-semibold mb-3 md:mb-4">
              Hotel Green Garden | Tajpur Road, Ludhiana
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 tracking-tight leading-tight">
              Hotel in Ludhiana – Hotel Green Garden
            </h1>

            <p className="text-sm sm:text-lg md:text-2xl text-white/95 font-light leading-relaxed max-w-4xl mx-auto">
              Explore 17 comfortable hotel rooms, luxury room
              options, garden views, an in-house restaurant,
              banquet hall and conference facilities on
              Tajpur Road, Ludhiana.
            </p>

            <p className="hidden sm:block text-base md:text-lg text-white/90 mt-4">
              A stay and event destination for families,
              leisure guests and business travellers.
            </p>
          </div>
        </div>

        {/* DESKTOP BOOKING SEARCH */}
        <div className="hidden md:flex absolute bottom-0 left-0 right-0 z-[5] pb-12 justify-center px-4">
          <div className="p-4 md:p-8 max-w-5xl w-full">
            <div className="grid grid-cols-4 gap-6">

              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wide mb-3">
                  <Calendar size={18} />
                  Check-in
                </label>

                {renderDatePicker(
                  filters.checkIn,
                  today,
                  'check-in',
                  (value) =>
                    setFilters((prev) => ({
                      ...prev,
                      checkIn: value,
                      checkOut:
                        prev.checkOut && prev.checkOut <= value
                          ? ''
                          : prev.checkOut,
                    }))
                )}
              </div>

              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wide mb-3">
                  <Calendar size={18} />
                  Check-out
                </label>

                {renderDatePicker(
                  filters.checkOut,
                  filters.checkIn || today,
                  'check-out',
                  (value) =>
                    setFilters((prev) => ({
                      ...prev,
                      checkOut: value,
                    }))
                )}
              </div>

              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wide mb-3">
                  <Users size={18} />
                  Guests
                </label>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border-2 border-white/30 shadow-2xl">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={decrementGuests}
                      disabled={filters.guests <= 1}
                      aria-label="Decrease guests"
                      className="w-11 h-11 rounded-xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-white disabled:opacity-40"
                    >
                      <ChevronDown size={22} />
                    </button>

                    <div className="flex flex-col items-center">
                      <span className="text-5xl font-bold text-white">
                        {filters.guests}
                      </span>
                      <span className="text-xs text-white/95 mt-1">
                        {filters.guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={incrementGuests}
                      aria-label="Increase guests"
                      className="w-11 h-11 rounded-xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-white"
                    >
                      <ChevronUp size={22} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleSearch}
                  className="w-full bg-emerald-600 text-white px-6 py-7 rounded-2xl hover:bg-emerald-500 transition-all font-bold text-base uppercase tracking-wide shadow-2xl flex items-center justify-center gap-3 border-2 border-white/40"
                >
                  <Search size={22} />
                  Search Rooms
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* MOBILE BOOKING SEARCH BELOW COVER PHOTO */}
      <div className="md:hidden bg-slate-900 px-4 py-6">
        <div className="max-w-lg mx-auto grid grid-cols-2 gap-4">

          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-white mb-2">
              <Calendar size={17} />
              Check-in
            </label>

            {renderDatePicker(
              filters.checkIn,
              today,
              'check-in',
              (value) =>
                setFilters((prev) => ({
                  ...prev,
                  checkIn: value,
                  checkOut:
                    prev.checkOut && prev.checkOut <= value
                      ? ''
                      : prev.checkOut,
                })),
              true
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-white mb-2">
              <Calendar size={17} />
              Check-out
            </label>

            {renderDatePicker(
              filters.checkOut,
              filters.checkIn || today,
              'check-out',
              (value) =>
                setFilters((prev) => ({
                  ...prev,
                  checkOut: value,
                })),
              true
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-white mb-2">
              <Users size={17} />
              Guests
            </label>

            <div className="bg-white/10 rounded-xl p-3 border border-white/30">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={decrementGuests}
                  disabled={filters.guests <= 1}
                  aria-label="Decrease guests"
                  className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-white disabled:opacity-40"
                >
                  <ChevronDown size={20} />
                </button>

                <span className="text-2xl font-bold text-white">
                  {filters.guests}
                </span>

                <button
                  type="button"
                  onClick={incrementGuests}
                  aria-label="Increase guests"
                  className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-white"
                >
                  <ChevronUp size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleSearch}
              className="w-full min-h-[64px] bg-emerald-600 text-white px-3 py-4 rounded-xl hover:bg-emerald-500 transition-all font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2"
            >
              <Search size={20} />
              Search Rooms
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

import {
  ChevronUp,
  ChevronDown,
  Calendar,
  Users,
  Search,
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

export default function Hero({ onSearch }: HeroProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
  });

  const images = [
    {
      src: '/banquet-hall-ludhiana.webp',
      alt: 'Banquet hall at Hotel Green Garden Ludhiana',
    },
    {
      src: '/STANDARD%20ROOM%20(1).webp',
      alt: 'Standard hotel room at Hotel Green Garden Ludhiana',
    },
    {
      src: '/PROPERTY%20PHOTO.webp',
      alt: 'Hotel Green Garden property in Ludhiana',
    },
    {
      src: '/LAWN.webp',
      alt: 'Garden lawn at Hotel Green Garden Ludhiana',
    },
    {
      src: '/360%20VIEW.webp',
      alt: '360 degree view of Hotel Green Garden Ludhiana',
    },
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % images.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    images.slice(1).forEach((image) => {
      const img = new Image();
      img.src = image.src;
    });
  }, []);

  const handleSearch = () => {
    if (
      filters.checkIn &&
      filters.checkOut &&
      filters.checkOut <= filters.checkIn
    ) {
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

  const today = new Date().toLocaleDateString('en-CA');

  const formatDisplayDate = (dateString: string) => {
    if (!dateString) {
      return { day: '--', month: '---', year: '' };
    }

    const date = new Date(dateString + 'T00:00:00');

    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: date
        .toLocaleDateString('en-US', { month: 'short' })
        .toUpperCase(),
      year: date.getFullYear().toString(),
    };
  };

  const checkInDate = formatDisplayDate(filters.checkIn);
  const checkOutDate = formatDisplayDate(filters.checkOut);

  return (
    <section
      className="relative"
      aria-label="Hotel Green Garden, Ludhiana"
    >
      {/* HERO IMAGE SLIDER */}
      <div className="relative h-[420px] sm:h-[500px] md:h-[700px] overflow-hidden">

        {images.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
            width="1600"
            height="900"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImageIndex
                ? 'opacity-100'
                : 'opacity-0'
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />

        {/* HERO TEXT */}
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="text-center text-white max-w-5xl -mt-4 md:-mt-20">
            <p className="text-emerald-200 uppercase tracking-widest text-xs sm:text-sm md:text-base font-semibold mb-3 md:mb-4">
              Hotel Green Garden | Tajpur Road, Ludhiana
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 tracking-tight leading-tight">
              Hotel in Ludhiana – Hotel Green Garden
            </h1>

            <p className="text-sm sm:text-lg md:text-2xl text-white/95 font-light leading-relaxed max-w-4xl mx-auto">
              Explore 17 comfortable hotel rooms, luxury room
              options, garden views, an in-house restaurant,
              banquet hall and conference facilities on
              Tajpur Road, Ludhiana.
            </p>

            <p className="hidden sm:block text-base md:text-lg text-white/90 mt-4">
              A stay and event destination for families,
              leisure guests and business travellers.
            </p>
          </div>
        </div>

        {/* DESKTOP BOOKING SEARCH */}
        <div className="hidden md:flex absolute bottom-0 left-0 right-0 pb-12 justify-center px-4">
          <div className="p-4 md:p-8 max-w-5xl w-full">
            <div className="grid grid-cols-4 gap-6">

              {/* CHECK IN */}
              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wide mb-3">
                  <Calendar size={18} />
                  Check-in
                </label>

                <div className="relative">
                  <input
                    type="date"
                    value={filters.checkIn}
                    min={today}
                    aria-label="Select check-in date"
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        checkIn: e.target.value,
                        checkOut:
                          filters.checkOut &&
                          filters.checkOut <= e.target.value
                            ? ''
                            : filters.checkOut,
                      })
                    }
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                  />

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border-2 border-white/30 group-hover:border-white transition-all cursor-pointer shadow-2xl">
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-white">
                        {checkInDate.day}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white">
                          {checkInDate.month}
                        </span>
                        <span className="text-xs text-white/95">
                          {checkInDate.year}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CHECK OUT */}
              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wide mb-3">
                  <Calendar size={18} />
                  Check-out
                </label>

                <div className="relative">
                  <input
                    type="date"
                    value={filters.checkOut}
                    min={filters.checkIn || today}
                    aria-label="Select check-out date"
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        checkOut: e.target.value,
                      })
                    }
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                  />

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border-2 border-white/30 group-hover:border-white transition-all cursor-pointer shadow-2xl">
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-white">
                        {checkOutDate.day}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white">
                          {checkOutDate.month}
                        </span>
                        <span className="text-xs text-white/95">
                          {checkOutDate.year}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* GUESTS */}
              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wide mb-3">
                  <Users size={18} />
                  Guests
                </label>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border-2 border-white/30 shadow-2xl">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={decrementGuests}
                      disabled={filters.guests <= 1}
                      aria-label="Decrease guests"
                      className="w-11 h-11 rounded-xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-white disabled:opacity-40"
                    >
                      <ChevronDown size={22} />
                    </button>

                    <div className="flex flex-col items-center">
                      <span className="text-5xl font-bold text-white">
                        {filters.guests}
                      </span>
                      <span className="text-xs text-white/95 mt-1">
                        {filters.guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={incrementGuests}
                      aria-label="Increase guests"
                      className="w-11 h-11 rounded-xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-white"
                    >
                      <ChevronUp size={22} />
                    </button>
                  </div>
                </div>
              </div>

              {/* SEARCH BUTTON */}
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleSearch}
                  className="w-full bg-emerald-600 text-white px-6 py-7 rounded-2xl hover:bg-emerald-500 transition-all font-bold text-base uppercase tracking-wide shadow-2xl flex items-center justify-center gap-3 border-2 border-white/40"
                >
                  <Search size={22} />
                  Search Rooms
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* MOBILE BOOKING SEARCH - BELOW COVER PHOTO */}
      <div className="md:hidden bg-slate-900 px-4 py-6">
        <div className="max-w-lg mx-auto grid grid-cols-2 gap-4">

          {/* MOBILE CHECK IN */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-white mb-2">
              <Calendar size={17} />
              Check-in
            </label>

            <div className="relative">
              <input
                type="date"
                value={filters.checkIn}
                min={today}
                aria-label="Select check-in date"
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    checkIn: e.target.value,
                    checkOut:
                      filters.checkOut &&
                      filters.checkOut <= e.target.value
                        ? ''
                        : filters.checkOut,
                  })
                }
                className="absolute inset-0 opacity-0 w-full h-full z-10"
              />

              <div className="bg-white/10 rounded-xl p-4 border border-white/30">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">
                    {checkInDate.day}
                  </span>
                  <div>
                    <span className="block text-sm font-bold text-white">
                      {checkInDate.month}
                    </span>
                    <span className="block text-xs text-white/80">
                      {checkInDate.year}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE CHECK OUT */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-white mb-2">
              <Calendar size={17} />
              Check-out
            </label>

            <div className="relative">
              <input
                type="date"
                value={filters.checkOut}
                min={filters.checkIn || today}
                aria-label="Select check-out date"
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    checkOut: e.target.value,
                  })
                }
                className="absolute inset-0 opacity-0 w-full h-full z-10"
              />

              <div className="bg-white/10 rounded-xl p-4 border border-white/30">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">
                    {checkOutDate.day}
                  </span>
                  <div>
                    <span className="block text-sm font-bold text-white">
                      {checkOutDate.month}
                    </span>
                    <span className="block text-xs text-white/80">
                      {checkOutDate.year}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE GUESTS */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-white mb-2">
              <Users size={17} />
              Guests
            </label>

            <div className="bg-white/10 rounded-xl p-3 border border-white/30">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={decrementGuests}
                  disabled={filters.guests <= 1}
                  aria-label="Decrease guests"
                  className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-white disabled:opacity-40"
                >
                  <ChevronDown size={20} />
                </button>

                <span className="text-2xl font-bold text-white">
                  {filters.guests}
                </span>

                <button
                  type="button"
                  onClick={incrementGuests}
                  aria-label="Increase guests"
                  className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-white"
                >
                  <ChevronUp size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* MOBILE SEARCH BUTTON */}
          <div className="flex items-end">
            <button
              type="button"
              onClick={handleSearch}
              className="w-full min-h-[64px] bg-emerald-600 text-white px-3 py-4 rounded-xl hover:bg-emerald-500 transition-all font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2"
            >
              <Search size={20} />
              Search Rooms
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
