
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import RoomDetailsModal from './RoomDetailsModal';
import BookingModal from './BookingModal';

export default function FeaturedRooms() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<any | null>(null);
  const [bookingRoom, setBookingRoom] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    setLoading(true);
    setError('');

    const { data, error } = await supabase
      .from('rooms')
      .select('*');

    if (error) {
      console.error('Error fetching rooms:', error);
      setError('Unable to load rooms. Please try again later.');
      setLoading(false);
      return;
    }

    const sortedRooms = (data || []).sort((a, b) =>
      String(a.room_number || '').localeCompare(
        String(b.room_number || ''),
        undefined,
        { numeric: true }
      )
    );

    setRooms(sortedRooms);
    setLoading(false);
  };

  const getBestImage = (room: any) => {
    if (
      Array.isArray(room.gallery_images) &&
      room.gallery_images.length > 0
    ) {
      return room.gallery_images[0];
    }

    return room.image_url || '/hotel-room.jpg';
  };

  return (
    <section
      className="relative overflow-hidden bg-[#f7f5ef] py-20 md:py-28"
      aria-labelledby="featured-rooms-heading"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#d9c49a]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#173d32]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* SECTION INTRODUCTION */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c5a66b]/40 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9a7841]">
            <Sparkles size={15} />
            Your Comfort, Our Priority
          </div>

          <h2
            id="featured-rooms-heading"
            className="mb-5 font-serif text-3xl font-semibold leading-tight text-[#173d32] sm:text-4xl md:text-5xl"
          >
            Discover Our Featured
            <span className="block text-[#a8874f]">
              Hotel Rooms in Ludhiana
            </span>
          </h2>

          <div className="mx-auto mb-6 h-1 w-20 rounded-full bg-[#c5a66b]" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-[#686b63] md:text-lg">
            Experience a comfortable stay at Hotel Green Garden,
            Tajpur Road, Ludhiana. Explore all 17 rooms,
            including Standard, Deluxe and Luxury room options.
          </p>
        </div>

        {/* ROOM LIST */}
        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-[430px] animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-white p-8 text-center text-red-600">
            <p>{error}</p>
            <button
              onClick={fetchRooms}
              className="mt-4 rounded-lg bg-[#173d32] px-6 py-3 text-white"
            >
              Try Again
            </button>
          </div>
        ) : rooms.length === 0 ? (
          <div className="rounded-xl border border-[#e7e0d2] bg-white p-8 text-center text-[#686b63]">
            Room details are currently unavailable.
            Please contact Hotel Green Garden for bookings.
          </div>
        ) : (
          <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {rooms.map((room, index) => {
              const isAvailable =
                Number(room.available_rooms) > 0;

              const roomTitle =
                room.room_name || room.room_type;

              const roomImage = getBestImage(room);

              const isPriorityImage = index < 3;

              return (
                <article
                  key={room.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e7e0d2] bg-white shadow-[0_12px_40px_rgba(23,61,50,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_55px_rgba(23,61,50,0.15)]"
                >
                  {/* ROOM IMAGE */}
                  <div className="relative h-64 overflow-hidden bg-[#e9e5dc]">
                    <img
                      src={roomImage}
                      alt={`${roomTitle} at Hotel Green Garden, Ludhiana`}
                      width="800"
                      height="600"
                      loading={isPriorityImage ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      decoding="async"
                      onError={(e) => {
                        const image = e.currentTarget;

                        if (!image.src.endsWith('/hotel-room.jpg')) {
                          image.onerror = null;
                          image.src = '/hotel-room.jpg';
                        }
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#102b24]/65 via-transparent to-transparent" />

                    <div className="absolute left-5 top-5 rounded-full border border-white/30 bg-[#173d32]/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                      <span className="flex items-center gap-2">
                        <BedDouble size={14} />
                        {room.room_type}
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

                      <p className="mt-1 text-sm text-white/90">
                        Room No. {room.room_number}
                      </p>
                    </div>
                  </div>

                  {/* ROOM DETAILS */}
                  <div className="flex flex-grow flex-col p-6">
                    <p className="mb-5 flex-grow text-sm leading-7 text-[#70736c]">
                      {room.description ||
                        `Enjoy a comfortable ${room.room_type} stay at Hotel Green Garden, Tajpur Road, Ludhiana.`}
                    </p>

                    <div className="mb-5 flex items-center justify-between border-y border-[#eee9df] py-4">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-[#85867e]">
                          Starting from
                        </p>

                        <p className="mt-1 font-serif text-3xl font-semibold text-[#173d32]">
                          ₹{Number(room.price_per_night || 0).toLocaleString('en-IN')}
                        </p>

                        <p className="text-xs text-[#85867e]">
                          per night
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-medium text-[#55765f]">
                        <CheckCircle2 size={16} />
                        Comfortable Stay
                      </div>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="mt-auto flex gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedRoom(room)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#173d32] bg-white px-3 py-3 text-sm font-semibold text-[#173d32] transition-all duration-300 hover:bg-[#173d32] hover:text-white"
                      >
                        View More
                        <ArrowRight size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          isAvailable && setBookingRoom(room)
                        }
                        disabled={!isAvailable}
                        className={`flex flex-1 items-center justify-center rounded-lg px-3 py-3 text-sm font-semibold transition-all duration-300 ${
                          isAvailable
                            ? 'bg-[#173d32] text-white shadow-md hover:bg-[#245746] hover:shadow-lg'
                            : 'cursor-not-allowed bg-gray-300 text-gray-600'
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

        {/* BOTTOM INFORMATION */}
        <div className="mt-14 text-center">
          <p className="mb-5 text-sm text-[#77786f]">
            Explore all 17 rooms at Hotel Green Garden, Ludhiana.
          </p>

          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#c5a66b] px-6 py-3 text-sm font-semibold text-[#173d32] transition-all duration-300 hover:bg-[#173d32] hover:text-white"
          >
            Explore Hotel Green Garden
            <ArrowRight size={17} />
          </a>
        </div>
      </div>

      {/* VIEW MORE MODAL */}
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

      {/* BOOKING MODAL */}
      {bookingRoom && (
        <BookingModal
          room={bookingRoom}
          onClose={() => setBookingRoom(null)}
        />
      )}
    </section>
  );
}
