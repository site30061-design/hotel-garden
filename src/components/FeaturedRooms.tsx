
import { useEffect, useRef, useState } from 'react';
import type { SyntheticEvent } from 'react';

import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  Sparkles,
  Users,
} from 'lucide-react';

import { supabase } from '../lib/supabase';
import RoomDetailsModal from './RoomDetailsModal';
import BookingModal from './BookingModal';

interface FeaturedRoom {
  id: number | string;
  room_number?: string | number;
  room_name?: string;
  room_type?: string;
  description?: string;
  image_url?: string;
  gallery_images?: string[];
  price_per_night?: number | string;
  available_rooms?: number | string;
}

const FALLBACK_ROOM_IMAGE = '/room-view-2.png';

const ROOM_DESCRIPTIONS: Record<number, string> = {
  201: 'Explore Standard Room 201 at Hotel Green Garden, Tajpur Road, Ludhiana. This room is part of our Standard category, with a published rate of ₹1,500 per night.',
  202: 'Standard Room 202 offers another accommodation option at Hotel Green Garden in Ludhiana. Check the room details and send a booking request for your preferred dates.',
  203: 'Looking for a Standard Room in Ludhiana? Room 203 at Hotel Green Garden is available in our Standard category. Contact the hotel to confirm your stay.',
  204: 'Room 204 is part of the Standard Room collection at Hotel Green Garden, Tajpur Road. Explore its photographs and check booking availability online.',
  205: 'Discover Deluxe Room 205 at Hotel Green Garden, Ludhiana. This room belongs to our Deluxe category, with a published rate of ₹1,700 per night.',
  206: 'Deluxe Room 206 is one of the room options at Hotel Green Garden on Tajpur Road, Ludhiana. View the room details before sending your booking request.',
  207: 'Explore Deluxe Room 207 at Hotel Green Garden. Guests visiting Ludhiana can check the room photographs, nightly rate and booking availability.',
  208: 'Room 208 belongs to the Deluxe category at Hotel Green Garden, Tajpur Road, Ludhiana. Contact our team for booking confirmation and stay details.',
  209: 'Choose Deluxe Room 209 at Hotel Green Garden for your visit to Ludhiana. Review the room information and submit an online booking request.',
  210: 'Deluxe Room 210 completes our collection of Deluxe accommodation options at Hotel Green Garden, Ludhiana. Check availability for your travel dates.',
  211: 'Explore Luxury Suite 211 at Hotel Green Garden, Tajpur Road, Ludhiana. This category accommodates up to 2 guests and is priced at ₹2,500 per night.',
  212: 'Luxury Suite 212 is part of our Luxury category at Hotel Green Garden. It accommodates up to 2 guests. Contact us to confirm availability.',
  213: 'Discover Luxury Suite 213 at Hotel Green Garden, Ludhiana. Compare its room details and published nightly rate before making a booking request.',
  214: 'Room 214 is one of the Luxury Suites at Hotel Green Garden on Tajpur Road. The published rate is ₹2,500 per night for up to 2 guests.',
  215: 'Explore Luxury Suite 215, the final room in our Luxury category at Hotel Green Garden, Ludhiana. Send a booking request to check your dates.',
  216: 'Premium Room 216 at Hotel Green Garden, Ludhiana accommodates up to 4 guests. Explore this room option at a published rate of ₹3,000 per night.',
  217: 'Premium Room 217 offers accommodation for up to 4 guests at Hotel Green Garden, Tajpur Road, Ludhiana. Check availability and submit your booking request.',
};

export default function FeaturedRooms() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [rooms, setRooms] = useState<FeaturedRoom[]>([]);
  const [selectedRoom, setSelectedRoom] =
    useState<FeaturedRoom | null>(null);
  const [bookingRoom, setBookingRoom] =
    useState<FeaturedRoom | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Official room categories and prices.
  const getUpdatedRoom = (room: FeaturedRoom): FeaturedRoom => {
    const number = Number(room.room_number);

    if (number >= 201 && number <= 204) {
      return {
        ...room,
        room_name: 'Standard Room',
        room_type: 'Standard',
        price_per_night: 1500,
      };
    }

    if (number >= 205 && number <= 210) {
      return {
        ...room,
        room_name: 'Deluxe Room',
        room_type: 'Deluxe',
        price_per_night: 1700,
      };
    }

    if (number >= 211 && number <= 215) {
      return {
        ...room,
        room_name: 'Luxury Suite',
        room_type: 'Luxury',
        price_per_night: 2500,
      };
    }

    if (number >= 216 && number <= 217) {
      return {
        ...room,
        room_name: 'Premium Room',
        room_type: 'Premium',
        price_per_night: 3000,
      };
    }

    return room;
  };

  // Official room photograph mapping.
  const getBestImage = (room: FeaturedRoom): string => {
    const roomNumber = Number(room.room_number);

    const roomImages: Record<number, string> = {
      211: '/ROOM%20NO%20211.jpg.PNG',
      212: '/ROOM%20NO%20212.jpg.PNG',
      213: '/ROOM%20NO%20213.jpg%20(2).PNG',
      214: '/ROOM%20NO%20214.jpeg.PNG',
      215: '/ROOM%20NO%20215.jpeg.PNG',
      216: '/ROOM%20NO%20216%20.jpeg',
      217: '/ROOM%20NO%20217.jpg.PNG',
    };

    if (roomImages[roomNumber]) {
      return roomImages[roomNumber];
    }

    if (
      Array.isArray(room.gallery_images) &&
      room.gallery_images.length > 0
    ) {
      const firstGalleryImage = room.gallery_images.find(
        (image) =>
          typeof image === 'string' && image.trim().length > 0
      );

      if (firstGalleryImage) {
        return firstGalleryImage;
      }
    }

    if (room.image_url && room.image_url.trim().length > 0) {
      return room.image_url;
    }

    return FALLBACK_ROOM_IMAGE;
  };

  const getRoomTitle = (room: FeaturedRoom): string => {
    return (
      room.room_name ||
      room.room_type ||
      'Hotel Room'
    );
  };

  // Descriptive image alt text for each room.
  const getRoomAlt = (room: FeaturedRoom): string => {
    const title = getRoomTitle(room);
    const number = room.room_number
      ? `Room ${room.room_number}`
      : 'Hotel accommodation';

    return `${title}, ${number}, Hotel Green Garden, Tajpur Road, Ludhiana, Punjab`;
  };

  // Guest capacity based on official room category.
  const getRoomCapacity = (room: FeaturedRoom): number => {
    const number = Number(room.room_number);

    if (number >= 216 && number <= 217) return 4;

    return 2;
  };

  // Unique room-wise descriptions.
  const getRoomDescription = (room: FeaturedRoom): string => {
    const number = Number(room.room_number);

    if (ROOM_DESCRIPTIONS[number]) {
      return ROOM_DESCRIPTIONS[number];
    }

    if (room.description?.trim()) {
      return room.description;
    }

    return `Explore ${getRoomTitle(room)} at Hotel Green Garden, Tajpur Road, Ludhiana. Contact our team for room details and booking availability.`;
  };

  // Fetch rooms from Supabase.
  const fetchRooms = async () => {
    setLoading(true);
    setError('');

    try {
      const { data, error } = await supabase
        .from('rooms')
        .select('*');

      if (error) {
        console.error('Error fetching rooms:', error);
        setError(
          'Unable to load rooms. Please try again later.'
        );
        return;
      }

      const sortedRooms = ((data || []) as FeaturedRoom[])
        .map((room) => getUpdatedRoom(room))
        .sort((a, b) =>
          String(a.room_number || '').localeCompare(
            String(b.room_number || ''),
            undefined,
            { numeric: true }
          )
        );

      setRooms(sortedRooms);
    } catch (err) {
      console.error('Unexpected room loading error:', err);

      setError(
        'Unable to load rooms. Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Load rooms when the section approaches the viewport.
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      void fetchRooms();
      return;
    }

    if (!('IntersectionObserver' in window)) {
      void fetchRooms();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const sectionIsNearViewport = entries.some(
          (entry) => entry.isIntersecting
        );

        if (sectionIsNearViewport) {
          observer.disconnect();
          void fetchRooms();
        }
      },
      {
        rootMargin: '200px 0px',
        threshold: 0,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Open room details with the selected image.
  const openRoomDetails = (room: FeaturedRoom) => {
    setSelectedRoom({
      ...room,
      image_url: getBestImage(room),
    });
  };

  // Fallback image if the selected room photograph fails.
  const handleCardImageError = (
    e: SyntheticEvent<HTMLImageElement>
  ) => {
    const image = e.currentTarget;

    if (image.dataset.fallback !== 'true') {
      image.dataset.fallback = 'true';
      image.src = FALLBACK_ROOM_IMAGE;
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7f5ef] py-20 md:py-28"
      aria-labelledby="featured-rooms-heading"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#d9c49a]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#173d32]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c5a66b]/40 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#765516]">
            <Sparkles size={15} aria-hidden="true" />
            Your Comfort, Our Priority
          </div>

          <h2
            id="featured-rooms-heading"
            className="mb-5 font-serif text-3xl font-semibold leading-tight text-[#173d32] sm:text-4xl md:text-5xl"
          >
            Hotel Rooms in Ludhiana
            <span className="block text-[#765516]">
              Explore Rooms at Hotel Green Garden
            </span>
          </h2>

          <div className="mx-auto mb-6 h-1 w-20 rounded-full bg-[#c5a66b]" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-[#595A54] md:text-lg">
            Explore 17 hotel rooms at Hotel Green Garden,
            opposite HDFC Bank on Tajpur Road, Ludhiana.
            Choose from Standard, Deluxe, Luxury Suite and
            Premium categories. Compare room photographs,
            nightly prices and guest capacity before sending
            your online booking request.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            aria-label="Loading hotel rooms"
            aria-busy="true"
          >
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-[430px] animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>
        ) : error ? (
          <div
            className="rounded-xl border border-red-200 bg-white p-8 text-center text-red-600"
            role="alert"
          >
            <p>{error}</p>

            <button
              type="button"
              onClick={() => void fetchRooms()}
              className="mt-4 rounded-lg bg-[#173d32] px-6 py-3 text-white"
            >
              Try Again
            </button>
          </div>
        ) : rooms.length === 0 ? (
          <div className="rounded-xl border border-[#e7e0d2] bg-white p-8 text-center text-[#595A54]">
            Room details are currently unavailable.
            Please contact Hotel Green Garden for bookings.
          </div>
        ) : (
          /* Room Cards */
          <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => {
              const isAvailable =
                Number(room.available_rooms) > 0;

              const roomTitle = getRoomTitle(room);
              const roomImage = getBestImage(room);
              const roomAlt = getRoomAlt(room);
              const capacity = getRoomCapacity(room);

              return (
                <article
                  key={room.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e7e0d2] bg-white shadow-[0_12px_40px_rgba(23,61,50,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_55px_rgba(23,61,50,0.15)]"
                  aria-label={`${roomTitle}, Room ${room.room_number || ''}, Hotel Green Garden, Ludhiana`}
                >
                  {/* Room Image */}
                  <div className="relative h-64 overflow-hidden bg-[#e9e5dc]">
                    <img
                      src={roomImage}
                      alt={roomAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      onError={handleCardImageError}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#102b24]/65 via-transparent to-transparent" />

                    <div className="absolute left-5 top-5 rounded-full border border-white/30 bg-[#173d32]/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                      <span className="flex items-center gap-2">
                        <BedDouble size={14} aria-hidden="true" />
                        {room.room_type || 'Hotel Room'}
                      </span>
                    </div>

                    {!isAvailable && (
                      <div className="absolute right-4 top-5 rounded-full bg-red-600 px-3 py-2 text-xs font-semibold text-white shadow-lg">
                        Not Available
                      </div>
                    )}

                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e8d3a5]">
                        Hotel Green Garden
                      </p>

                      <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                        {roomTitle}
                      </h3>

                      {room.room_number && (
                        <p className="mt-1 text-sm text-white/90">
                          Room No. {room.room_number}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Room Information */}
                  <div className="flex flex-grow flex-col p-6">
                    <p className="mb-5 flex-grow text-sm leading-7 text-[#595A54]">
                      {getRoomDescription(room)}
                    </p>

                    {/* Guest Capacity */}
                    <div className="mb-5 flex items-center gap-2 text-sm text-[#595A54]">
                      <Users
                        size={17}
                        className="text-[#765516]"
                        aria-hidden="true"
                      />
                      <span>
                        Up to {capacity} guests
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mb-5 flex items-center justify-between border-y border-[#eee9df] py-4">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-[#595A54]">
                          Room Rate
                        </p>

                        <p className="mt-1 font-serif text-3xl font-semibold text-[#173d32]">
                          ₹
                          {Number(
                            room.price_per_night || 0
                          ).toLocaleString('en-IN')}
                        </p>

                        <p className="text-xs text-[#595A54]">
                          per room per night
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-medium text-[#365C40]">
                        <CheckCircle2
                          size={16}
                          aria-hidden="true"
                        />
                        Comfortable Stay
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-auto flex gap-3">
                      <button
                        type="button"
                        onClick={() => openRoomDetails(room)}
                        aria-label={`View details of ${roomTitle}, Room ${room.room_number}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#173d32] bg-white px-3 py-3 text-sm font-semibold text-[#173d32] transition-all duration-300 hover:bg-[#173d32] hover:text-white"
                      >
                        View More
                        <ArrowRight
                          size={16}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          isAvailable && setBookingRoom(room)
                        }
                        disabled={!isAvailable}
                        aria-label={
                          isAvailable
                            ? `Book ${roomTitle}, Room ${room.room_number}`
                            : `${roomTitle}, Room ${room.room_number} is sold out`
                        }
                        className={`flex flex-1 items-center justify-center rounded-lg px-3 py-3 text-sm font-semibold transition-all duration-300 ${
                          isAvailable
                            ? 'bg-[#173d32] text-white shadow-md hover:bg-[#245746] hover:shadow-lg'
                            : 'cursor-not-allowed bg-gray-300 text-gray-700'
                        }`}
                      >
                        {isAvailable ? 'Book Now' : 'Sold Out'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Breakfast and Pool Information */}
        <div className="mt-10 rounded-xl border border-[#e7e0d2] bg-white p-5 text-center shadow-sm">
          <p className="text-sm leading-7 text-[#595A54]">
            <strong className="text-[#173d32]">
              Optional Breakfast:
            </strong>{' '}
            Available at an additional ₹200 per room per night.
            Please confirm breakfast requirements while booking.
          </p>

          <p className="mt-2 text-xs text-[#595A54]">
            Swimming pool access is available at an additional
            charge. Please contact the hotel for details.
          </p>
        </div>

        {/* All Rooms Internal Link */}
        <div className="mt-14 text-center">
          <p className="mb-5 text-sm text-[#595A54]">
            Explore all 17 rooms at Hotel Green Garden,
            Tajpur Road, Ludhiana, Punjab.
          </p>

          <a
            href="/rooms/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#c5a66b] px-6 py-3 text-sm font-semibold text-[#173d32] transition-all duration-300 hover:bg-[#173d32] hover:text-white"
            aria-label="Explore all 17 hotel rooms in Ludhiana"
          >
            Explore All Rooms
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Room Details Modal */}
      {selectedRoom && (
        <RoomDetailsModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onBook={() => {
            setBookingRoom(selectedRoom);
            setSelectedRoom(null);
          }}
        />
      )}

      {/* Booking Modal */}
      {bookingRoom && (
        <BookingModal
          room={bookingRoom}
          onClose={() => setBookingRoom(null)}
        />
      )}
    </section>
  );
}
