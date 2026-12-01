
import { useState, useEffect } from 'react';
import {
  Users,
  BedDouble,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Clock,
  Star,
} from 'lucide-react';
import BookingModal from './BookingModal';
import RoomDetailsModal from './RoomDetailsModal';

interface Room {
  id: number;
  name: string;
  basePrice: number;
  duration: string;
  image: string;
  galleryImages: string[];
  description: string;
  maxGuests: number;
  available: boolean;
}

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    const data: Room[] = [
      {
        id: 1,
        name: 'Standard Room',
        basePrice: 1200,
        duration: '24 hours',
        image: '/10.jpg',
        galleryImages: [
          '/10.jpg',
          '/9.jpg',
          '/image copy copy copy copy copy copy copy copy copy copy.png',
          '/image copy.png',
        ],
        description: 'Affordable and comfortable room with essential facilities.',
        maxGuests: 2,
        available: true,
      },
      {
        id: 2,
        name: 'Deluxe Room',
        basePrice: 1500,
        duration: '24 hours',
        image: '/de1.jpeg',
        galleryImages: ['/de1.jpeg', '/de2.jpeg', '/de3.jpeg', '/de4.jpeg'],
        description: 'Spacious deluxe room with premium interior and comfort.',
        maxGuests: 2,
        available: true,
      },
      {
        id: 3,
        name: 'Luxury Room',
        basePrice: 2500,
        duration: '24 hours',
        image: '/de1.jpeg',
        galleryImages: ['/de1.jpeg'],
        description: 'Luxury room with high-end features and design.',
        maxGuests: 3,
        available: false,
      },
    ];

    setRooms(data);
  }, []);

  const handleBookNow = (room: Room) => {
    setSelectedRoom(room);
    setShowBookingModal(true);
  };

  const handleViewDetails = (room: Room) => {
    setSelectedRoom(room);
    setShowDetailsModal(true);
  };

  return (
    <main className="min-h-screen bg-[#f7f5ef]">

      {/* PREMIUM PAGE HERO */}
      <section className="relative overflow-hidden bg-[#173d32] px-4 py-20 text-center sm:py-24 md:py-28">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#c5a66b]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d8c18f]/40 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#e8d3a5]">
            <Sparkles size={15} />
            Hotel Green Garden
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
            Discover Your Perfect
            <span className="mt-2 block text-[#d8bd83]">
              Stay in Ludhiana
            </span>
          </h1>

          <div className="mx-auto my-7 h-1 w-20 rounded-full bg-[#c5a66b]" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
            Explore comfortable Standard Rooms, spacious Deluxe Rooms
            and Luxury stays at Hotel Green Garden, Tajpur Road, Ludhiana.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-5 text-sm text-white/85">
            <span className="flex items-center gap-2">
              <BedDouble size={17} className="text-[#d8bd83]" />
              Comfortable Rooms
            </span>
            <span className="flex items-center gap-2">
              <Users size={17} className="text-[#d8bd83]" />
              Family Friendly
            </span>
            <span className="flex items-center gap-2">
              <Star size={17} className="text-[#d8bd83]" />
              Premium Experience
            </span>
          </div>
        </div>
      </section>

      {/* ROOM INTRO */}
      <section className="px-4 pb-6 pt-16 sm:px-6 md:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#a8874f]">
              Find Your Comfort
            </p>

            <h2 className="font-serif text-3xl font-semibold text-[#173d32] sm:text-4xl">
              Our Room Collection
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#c5a66b]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#73756e] sm:text-base">
              Choose the room that suits your stay. Explore room details,
              facilities and pricing before making your booking.
            </p>
          </div>

          {/* ROOM CARDS */}
          <div className="grid items-stretch gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {rooms.map((room, index) => (
              <article
                key={room.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e6dfd1] bg-white shadow-[0_12px_40px_rgba(23,61,50,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_55px_rgba(23,61,50,0.15)]"
              >
                {/* IMAGE */}
                <div className="relative h-64 overflow-hidden bg-[#e9e5dc] sm:h-72">
                  <img
                    src={room.image}
                    alt={`${room.name} at Hotel Green Garden Ludhiana`}
                    width="800"
                    height="600"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    decoding="async"
                    onError={(e) => {
                      const image = e.currentTarget;
                      if (!image.src.endsWith('/10.jpg')) {
                        image.onerror = null;
                        image.src = '/10.jpg';
                      }
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#102b24]/75 via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full border border-white/30 bg-[#173d32]/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    <span className="flex items-center gap-2">
                      <BedDouble size={14} />
                      {room.name}
                    </span>
                  </div>

                  <div className="absolute right-5 top-5">
                    {room.available ? (
                      <span className="rounded-full bg-[#e9f5e9] px-3 py-2 text-xs font-semibold text-[#28623b] shadow">
                        Available
                      </span>
                    ) : (
                      <span className="rounded-full bg-red-600 px-3 py-2 text-xs font-semibold text-white shadow">
                        Under Maintenance
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e8d3a5]">
                      Hotel Green Garden
                    </p>
                    <h3 className="mt-1 font-serif text-3xl font-semibold text-white">
                      {room.name}
                    </h3>
                  </div>
                </div>

                {/* ROOM INFORMATION */}
                <div className="flex flex-grow flex-col p-6 sm:p-7">
                  <p className="mb-6 flex-grow text-sm leading-7 text-[#70736c]">
                    {room.description}
                  </p>

                  <div className="mb-5 flex flex-wrap items-center gap-5 text-sm text-[#667067]">
                    <span className="flex items-center gap-2">
                      <Users size={17} className="text-[#a8874f]" />
                      Up to {room.maxGuests} guests
                    </span>

                    <span className="flex items-center gap-2">
                      <Clock size={17} className="text-[#a8874f]" />
                      {room.duration}
                    </span>
                  </div>

                  <div className="mb-6 flex items-center justify-between border-y border-[#eee9df] py-5">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[#85867e]">
                        Starting from
                      </p>

                      <p className="mt-1 font-serif text-3xl font-semibold text-[#173d32]">
                        ₹{room.basePrice.toLocaleString('en-IN')}
                      </p>

                      <p className="text-xs text-[#85867e]">
                        per {room.duration}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-medium text-[#55765f]">
                      <CheckCircle2 size={17} />
                      Comfortable Stay
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="mt-auto grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleViewDetails(room)}
                      className="flex items-center justify-center gap-2 rounded-lg border border-[#173d32] bg-white px-3 py-3 text-sm font-semibold text-[#173d32] transition-all duration-300 hover:bg-[#173d32] hover:text-white"
                    >
                      View Details
                      <ArrowRight size={15} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleBookNow(room)}
                      disabled={!room.available}
                      className={`rounded-lg px-3 py-3 text-sm font-semibold transition-all duration-300 ${
                        room.available
                          ? 'bg-[#173d32] text-white shadow-md hover:bg-[#245746] hover:shadow-lg'
                          : 'cursor-not-allowed bg-gray-300 text-gray-600'
                      }`}
                    >
                      {room.available ? 'Book Now' : 'Not Available'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CONTACT SECTION */}
      <section className="px-4 pb-20 pt-16 sm:px-6">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-[#173d32] px-6 py-12 text-center shadow-xl sm:px-12">
          <Sparkles className="mx-auto mb-4 text-[#d8bd83]" size={28} />

          <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
            Plan Your Comfortable Stay
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Contact Hotel Green Garden for room enquiries and reservations
            in Ludhiana.
          </p>

          <a
            href="tel:+917814391779"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-[#c5a66b] px-7 py-3.5 text-sm font-bold text-[#173d32] transition-all hover:bg-[#dfc995]"
          >
            Call Now: 78143-91779
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* ROOM DETAILS MODAL */}
      {showDetailsModal && selectedRoom && (
        <RoomDetailsModal
          room={selectedRoom}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedRoom(null);
          }}
          onBookNow={() => {
            setShowDetailsModal(false);
            setShowBookingModal(true);
          }}
        />
      )}

      {/* BOOKING MODAL */}
      {showBookingModal && selectedRoom && (
        <BookingModal
          room={selectedRoom}
          selectedAmenities={[]}
          checkIn=""
          checkOut=""
          guests={2}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedRoom(null);
          }}
        />
      )}
    </main>
  );
}
