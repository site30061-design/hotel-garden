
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
      <div className="relative h-[600px] md:h-[700px] overflow-hidden">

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

        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="text-center text-white max-w-5xl -mt-20">
            <p className="text-emerald-200 uppercase tracking-widest text-sm md:text-base font-semibold mb-4">
              Hotel Green Garden | Tajpur Road, Ludhiana
            </p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
              Hotel in Ludhiana – Hotel Green Garden
            </h1>

            <p className="text-lg md:text-2xl text-white/95 font-light leading-relaxed max-w-4xl mx-auto">
              Explore 17 comfortable hotel rooms, luxury room
              options, garden views, an in-house restaurant,
              banquet hall and conference facilities on
              Tajpur Road, Ludhiana.
            </p>

            <p className="text-base md:text-lg text-white/90 mt-4">
              A stay and event destination for families,
              leisure guests and business travellers.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 pb-12 flex justify-center px-4">
          <div className="p-4 md:p-8 max-w-5xl w-full">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wide mb-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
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

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border-2 border-white/30 group-hover:border-white group-hover:bg-white/20 transition-all cursor-pointer shadow-2xl">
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

              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wide mb-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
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

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border-2 border-white/30 group-hover:border-white group-hover:bg-white/20 transition-all cursor-pointer shadow-2xl">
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

              <div className="group">
                <label className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wide mb-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  <Users size={18} />
                  Guests
                </label>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border-2 border-white/30 group-hover:border-white group-hover:bg-white/20 transition-all shadow-2xl">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={decrementGuests}
                      disabled={filters.guests <= 1}
                      aria-label="Decrease guests"
                      className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm border-2 border-white/40 flex items-center justify-center text-white hover:bg-white/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
                    >
                      <ChevronDown size={22} strokeWidth={2.5} />
                    </button>

                    <div className="flex flex-col items-center">
                      <span className="text-5xl font-bold text-white">
                        {filters.guests}
                      </span>
                      <span className="text-xs text-white/95 mt-1 font-semibold">
                        {filters.guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={incrementGuests}
                      aria-label="Increase guests"
                      className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm border-2 border-white/40 flex items-center justify-center text-white hover:bg-white/30 transition-all shadow-lg"
                    >
                      <ChevronUp size={22} strokeWidth={2.5} />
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
                  <Search size={22} strokeWidth={2.5} />
                  Search Rooms
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
