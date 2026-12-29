
import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import {
  Users,
  Hotel,
  MapPin,
  Sparkles,
  ArrowRight,
  Utensils,
  CheckCircle2
} from 'lucide-react';

import BookingModal from './BookingModal';
import RoomDetailsModal from './RoomDetailsModal';
import RoomsFAQ from './RoomsFAQ';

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

interface BookingRoom extends Room {
  selectedAmenitiesList: {
    name: string;
    price: number;
    included: boolean;
  }[];
}

const placeholderImage = '/room-view-2.png';

const roomImages: Record<number, string> = {
  201: '/ROOM%20NO%20201.JPG',
  202: '/ROOM%20NO%20202.JPG',
  203: '/room-no-203.webp',
  204: '/room-no-204.webp',
  205: '/Room%20No%20205.jpeg',
  206: '/Room%20No%20206.png',
  207: '/Room%20No%20207.jpeg',
  208: '/ROOM%20NO%20208.JPG',
  209: '/Room%20No%20209.jpeg',
  210: '/Room%20No%20210.jpg',
  211: '/ROOM%20NO%20211.jpg.PNG',
  212: '/ROOM%20NO%20212.jpg.PNG',
  213: '/ROOM%20NO%20213.jpg%20(2).PNG',
  214: '/ROOM%20NO%20214.jpeg.PNG',
  215: '/ROOM%20NO%20215.jpeg.PNG',
  216: '/ROOM%20NO%20216%20.jpeg',
  217: '/ROOM%20NO%20217.jpg.PNG'
};

const roomDescriptions: Record<number, string> = {
  201: 'Standard Room 201 is an accommodation option at Hotel Green Garden, Ludhiana, for guests looking for a practical hotel stay on Tajpur Road.',
  202: 'Standard Room 202 offers another room option in the Standard category at Hotel Green Garden, opposite HDFC Bank, Tajpur Road.',
  203: 'Standard Room 203 is part of the hotel’s Standard room collection, with accommodation for up to 2 guests.',
  204: 'Standard Room 204 completes the Standard category at Hotel Green Garden. The listed room price is ₹1,500 per night.',
  205: 'Deluxe Room 205 is one of six Deluxe rooms at Hotel Green Garden, Ludhiana, with a maximum occupancy of 2 guests.',
  206: 'Deluxe Room 206 provides a Deluxe category accommodation option for visitors staying on Tajpur Road, Ludhiana.',
  207: 'Deluxe Room 207 is available in the hotel’s Deluxe category, with a listed rate of ₹1,700 per night.',
  208: 'Deluxe Room 208 is one of the individually listed Deluxe rooms at Hotel Green Garden, Bhamian Khurd, Ludhiana.',
  209: 'Deluxe Room 209 offers guests another choice within the hotel’s six-room Deluxe category.',
  210: 'Deluxe Room 210 completes the Deluxe room collection, with accommodation for up to 2 guests.',
  211: 'Luxury Suite 211 is part of the Luxury Suite category at Hotel Green Garden, with a maximum occupancy of 2 guests.',
  212: 'Luxury Suite 212 is one of five Luxury Suites at the hotel. Its listed room rate is ₹2,500 per night.',
  213: 'Luxury Suite 213 offers a Luxury category accommodation option for guests visiting Tajpur Road, Ludhiana.',
  214: 'Luxury Suite 214 is individually listed in the hotel’s Luxury Suite category, with capacity for up to 2 guests.',
  215: 'Luxury Suite 215 completes the five-room Luxury Suite category at Hotel Green Garden, Ludhiana.',
  216: 'Premium Room 216 is one of the hotel’s two Premium rooms and can accommodate up to 4 guests.',
  217: 'Premium Room 217 offers another Premium category option at Hotel Green Garden, with a maximum occupancy of 4 guests.'
};

const getRoomType = (roomNumber: number) => {
  if (roomNumber <= 204) return 'Standard';
  if (roomNumber <= 210) return 'Deluxe';
  if (roomNumber <= 215) return 'Luxury Suite';
  return 'Premium';
};

const getRoomPrice = (roomNumber: number) => {
  if (roomNumber <= 204) return 1500;
  if (roomNumber <= 210) return 1700;
  if (roomNumber <= 215) return 2500;
  return 3000;
};

const roomData: Room[] = Array.from(
  { length: 17 },
  (_, index): Room => {
    const roomNumber = 201 + index;
    const roomType = getRoomType(roomNumber);
    const image = roomImages[roomNumber] || placeholderImage;

    return {
      id: roomNumber,
      name: `${roomType} Room - Room ${roomNumber}`,
      basePrice: getRoomPrice(roomNumber),
      duration: 'night',
      image,
      galleryImages: [image],
      description: roomDescriptions[roomNumber],
      maxGuests: roomNumber >= 216 ? 4 : 2,
      available: true
    };
  }
);

const roomCategories = [
  {
    name: 'Standard Rooms',
    rooms: 'Rooms 201–204',
    price: 1500,
    note: '4 rooms · Up to 2 guests'
  },
  {
    name: 'Deluxe Rooms',
    rooms: 'Rooms 205–210',
    price: 1700,
    note: '6 rooms · Up to 2 guests'
  },
  {
    name: 'Luxury Suites',
    rooms: 'Rooms 211–215',
    price: 2500,
    note: '5 suites · Up to 2 guests'
  },
  {
    name: 'Premium Rooms',
    rooms: 'Rooms 216–217',
    price: 3000,
    note: '2 rooms · Up to 4 guests'
  }
];

export default function RoomsPage() {
  const [rooms] = useState<Room[]>(roomData);

  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [bookingRoom, setBookingRoom] = useState<BookingRoom | null>(null);

  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [breakfast, setBreakfast] = useState<Record<number, boolean>>({});

  const toggleBreakfast = (roomId: number) => {
    setBreakfast(previous => ({
      ...previous,
      [roomId]: !previous[roomId]
    }));
  };

  const handleBookNow = (room: Room) => {
    const includeBreakfast = Boolean(breakfast[room.id]);

    setBookingRoom({
      ...room,
      selectedAmenitiesList: includeBreakfast
        ? [
            {
              name: 'Breakfast',
              price: 200,
              included: false
            }
          ]
        : []
    });

    setShowBookingModal(true);
  };

  const handleImageError = (
    event: SyntheticEvent<HTMLImageElement>
  ) => {
    const image = event.currentTarget;

    if (!image.dataset.fallback) {
      image.dataset.fallback = 'true';
      image.src = placeholderImage;
    }
  };

  const detailsModalRoom = selectedRoom
    ? {
        id: selectedRoom.id,
        room_number: selectedRoom.id,
        room_name: selectedRoom.name,
        room_type: getRoomType(selectedRoom.id),
        description: selectedRoom.description,
        image_url: selectedRoom.image,
        gallery_images: selectedRoom.galleryImages,
        price_per_night: selectedRoom.basePrice,
        available_rooms: selectedRoom.available ? 1 : 0
      }
    : null;

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#24372D]">

      {/* Main SEO heading and introduction */}
      <header className="relative overflow-hidden bg-[#123B2D] text-white">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #D6B36A 0, transparent 35%), radial-gradient(circle at 80% 80%, #D6B36A 0, transparent 30%)'
          }}
        />

        <div className="relative max-w-6xl mx-auto px-5 py-16 md:py-24 text-center">
          <div className="flex items-center justify-center gap-2 text-[#D8B66A] mb-5">
            <Sparkles size={17} aria-hidden="true" />
            <span className="text-xs md:text-sm font-semibold tracking-[0.25em] uppercase">
              Hotel Green Garden · Ludhiana
            </span>
            <Sparkles size={17} aria-hidden="true" />
          </div>

          <p className="text-[#E5D6B5] text-sm md:text-base tracking-widest uppercase mb-5">
            Tajpur Road · Bhamian Khurd · Punjab
          </p>

          <h1 className="text-3xl md:text-6xl font-serif font-bold leading-tight mb-6">
            Hotel Rooms in Ludhiana
            <span className="block text-[#D8B66A] mt-2">
              Standard, Deluxe, Luxury Suites & Premium Rooms
            </span>
          </h1>

          <div className="w-24 h-1 bg-[#D8B66A] mx-auto mb-7 rounded-full" />

          <p className="max-w-3xl mx-auto text-[#E6E9E4] text-base md:text-lg leading-relaxed">
            Explore 17 rooms at Hotel Green Garden, located opposite HDFC
            Bank on Tajpur Road, Ludhiana, Punjab. Compare Standard Rooms,
            Deluxe Rooms, Luxury Suites and Premium Rooms, check room
            photographs and prices, and submit an online booking request.
          </p>

          <a
            href="#our-rooms"
            className="inline-flex items-center gap-2 mt-9 bg-[#D8B66A] hover:bg-[#E6C987] text-[#173B2D] font-bold px-7 py-3.5 rounded-full transition-all shadow-lg"
          >
            Explore Hotel Rooms
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Hotel room highlights */}
      <section
        className="max-w-6xl mx-auto px-4 py-12"
        aria-label="Hotel Green Garden accommodation highlights"
      >
        <div className="grid sm:grid-cols-3 gap-5">

          <article className="bg-white border border-[#E5DCCB] rounded-2xl p-7 text-center shadow-sm">
            <div className="w-14 h-14 rounded-full bg-[#EAF0E9] flex items-center justify-center mx-auto mb-4">
              <Hotel className="w-7 h-7 text-[#174C37]" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-xl text-[#183D2E]">
              17 Hotel Rooms
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Rooms numbered 201 to 217
            </p>
          </article>

          <article className="bg-white border border-[#E5DCCB] rounded-2xl p-7 text-center shadow-sm">
            <div className="w-14 h-14 rounded-full bg-[#F5EEDC] flex items-center justify-center mx-auto mb-4">
              <Utensils className="w-7 h-7 text-[#B18A43]" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-xl text-[#183D2E]">
              Pure Vegetarian Restaurant
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              In-house dining facility
            </p>
          </article>

          <article className="bg-white border border-[#E5DCCB] rounded-2xl p-7 text-center shadow-sm">
            <div className="w-14 h-14 rounded-full bg-[#EAF0E9] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7 text-[#174C37]" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-xl text-[#183D2E]">
              Four Room Categories
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Standard, Deluxe, Luxury & Premium
            </p>
          </article>

        </div>
      </section>

      {/* Room categories and prices */}
      <section
        className="max-w-6xl mx-auto px-4 pb-14"
        aria-labelledby="room-categories-heading"
      >
        <div className="text-center mb-9">
          <p className="text-[#A17A38] uppercase tracking-[0.2em] text-xs font-bold mb-3">
            Room Options & Rates
          </p>

          <h2
            id="room-categories-heading"
            className="text-2xl md:text-4xl font-serif font-bold text-[#173B2D]"
          >
            Hotel Room Categories & Prices in Ludhiana
          </h2>

          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Compare room types, room numbers, nightly rates and guest
            capacities at Hotel Green Garden on Tajpur Road.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roomCategories.map(category => (
            <article
              key={category.name}
              className="bg-[#FFFEFA] border border-[#DCC99F] rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 bg-[#173B2D] text-[#D8B66A] rounded-full flex items-center justify-center mx-auto mb-4">
                <Hotel size={19} aria-hidden="true" />
              </div>

              <h3 className="font-bold text-[#173B2D] text-lg">
                {category.name}
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                {category.rooms}
              </p>

              <p className="text-xs text-[#A17A38] mt-2">
                {category.note}
              </p>

              <div className="border-t border-[#E9DFC9] mt-4 pt-4">
                <p className="text-2xl font-bold text-[#173B2D]">
                  ₹{category.price.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-gray-500">
                  Per room, per night
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="text-xs text-gray-500 text-center mt-5 leading-relaxed">
          Listed prices are per room, per night. Breakfast is optional
          at an additional ₹200 per room, per night. Swimming pool access
          is charged separately. Room availability and final booking
          details are subject to confirmation by the hotel.
        </p>
      </section>

      {/* Individual room listings */}
      <section
        id="our-rooms"
        className="bg-[#EDE7D9] py-16 px-4"
        aria-labelledby="our-rooms-heading"
      >
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-11">
            <p className="text-[#A17A38] uppercase tracking-[0.2em] text-xs font-bold mb-3">
              Explore Accommodation
            </p>

            <h2
              id="our-rooms-heading"
              className="text-2xl md:text-4xl font-serif font-bold text-[#173B2D] mb-4"
            >
              Explore 17 Hotel Rooms at Hotel Green Garden
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              View individual room photographs, compare prices and
              accommodation categories, and select a room for your
              stay in Ludhiana.
            </p>

            <div className="w-20 h-1 bg-[#C5A15D] mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {rooms.map(room => {
              const displayPrice =
                room.basePrice + (breakfast[room.id] ? 200 : 0);

              const roomType = getRoomType(room.id);

              return (
                <article
                  key={room.id}
                  className="bg-[#FFFEFA] rounded-2xl shadow-md overflow-hidden flex flex-col border border-[#E3D7C0] hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative h-60 bg-gray-200 overflow-hidden">
                    <img
                      src={room.image}
                      alt={`${roomType} Room ${room.id} at Hotel Green Garden, Tajpur Road, Ludhiana`}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      onError={handleImageError}
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 pointer-events-none"
                      aria-hidden="true"
                    />

                    <span className="absolute top-4 left-4 bg-[#173B2D] text-[#F3D99E] text-xs font-bold tracking-wider px-4 py-2 rounded-full shadow">
                      ROOM {room.id}
                    </span>

                    {room.id >= 216 && (
                      <span className="absolute top-4 right-4 bg-[#C5A15D] text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                        PREMIUM
                      </span>
                    )}

                    {room.id >= 211 && room.id <= 215 && (
                      <span className="absolute top-4 right-4 bg-[#173B2D] text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                        LUXURY SUITE
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-[#173B2D] mb-2">
                      {room.name}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      {room.description}
                    </p>

                    <div className="flex items-center gap-2 text-gray-600 text-sm mb-5">
                      <Users
                        size={17}
                        className="text-[#A17A38]"
                        aria-hidden="true"
                      />
                      <span>Maximum {room.maxGuests} guests</span>
                    </div>

                    <div className="bg-[#F5F1E8] rounded-xl p-4 mb-4 border border-[#E9DFC9]">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">
                        {breakfast[room.id]
                          ? 'Room + Breakfast'
                          : 'Room Price'}
                      </p>

                      <div className="flex items-end gap-2 mt-1">
                        <span className="text-3xl font-bold text-[#173B2D]">
                          ₹{displayPrice.toLocaleString('en-IN')}
                        </span>

                        <span className="text-xs text-gray-500 mb-1">
                          / night
                        </span>
                      </div>

                      {breakfast[room.id] && (
                        <p className="text-xs text-gray-600 mt-2">
                          Includes optional breakfast charge of ₹200
                          per room, per night.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleBreakfast(room.id)}
                      aria-pressed={Boolean(breakfast[room.id])}
                      className={`mb-5 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
                        breakfast[room.id]
                          ? 'bg-[#173B2D] text-[#F3D99E] border-[#173B2D]'
                          : 'bg-white text-[#173B2D] border-[#C5A15D] hover:bg-[#F5F1E8]'
                      }`}
                    >
                      {breakfast[room.id]
                        ? '✓ Breakfast Added (+₹200/night)'
                        : '+ Add Breakfast ₹200/night'}
                    </button>

                    <div className="flex gap-3 mt-auto">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRoom(room);
                          setShowDetailsModal(true);
                        }}
                        className="flex-1 px-3 py-3 border border-[#173B2D] text-[#173B2D] font-semibold rounded-xl hover:bg-[#EAF0E9] transition-colors text-sm"
                      >
                        View Details
                      </button>

                      <button
                        type="button"
                        onClick={() => handleBookNow(room)}
                        className="flex-1 px-3 py-3 bg-[#C5A15D] text-[#173B2D] font-bold rounded-xl hover:bg-[#D8B66A] transition-colors text-sm shadow-sm"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Room FAQs */}
      <RoomsFAQ />

      {/* Internal links to relevant hotel pages */}
      <section className="bg-[#FFFEFA] px-4 py-14">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[#A17A38] uppercase tracking-[0.2em] text-xs font-bold mb-3">
            More at Hotel Green Garden
          </p>

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#173B2D] mb-4">
            Explore Hotel Facilities & Services in Ludhiana
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Along with hotel accommodation, discover the in-house
            pure vegetarian restaurant, banquet hall, conference room
            and other facilities at Hotel Green Garden.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/facilities/"
              className="inline-flex items-center gap-2 bg-[#173B2D] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#245640] transition-colors"
            >
              Hotel Facilities
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href="/banquet-hall-ludhiana/"
              className="inline-flex items-center gap-2 border border-[#173B2D] text-[#173B2D] font-semibold px-6 py-3 rounded-full hover:bg-[#EAF0E9] transition-colors"
            >
              Banquet Hall
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href="/conference-room-ludhiana/"
              className="inline-flex items-center gap-2 border border-[#173B2D] text-[#173B2D] font-semibold px-6 py-3 rounded-full hover:bg-[#F5F1E8] transition-colors"
            >
              Conference Room
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href="/around-us/"
              className="inline-flex items-center gap-2 border border-[#C5A15D] text-[#173B2D] font-semibold px-6 py-3 rounded-full hover:bg-[#F5F1E8] transition-colors"
            >
              Places Around Us
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href="/contact/"
              className="inline-flex items-center gap-2 border border-[#C5A15D] text-[#173B2D] font-semibold px-6 py-3 rounded-full hover:bg-[#F5F1E8] transition-colors"
            >
              Contact Hotel
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Hotel address and location */}
      <section
        className="bg-[#123B2D] px-4 py-16"
        aria-labelledby="hotel-location-heading"
      >
        <div className="max-w-5xl mx-auto text-center text-white">
          <div className="w-16 h-16 bg-[#D8B66A] rounded-full flex items-center justify-center mx-auto mb-5">
            <MapPin
              className="w-8 h-8 text-[#173B2D]"
              aria-hidden="true"
            />
          </div>

          <p className="text-[#D8B66A] uppercase tracking-[0.2em] text-xs font-bold mb-3">
            Hotel Location
          </p>

          <h2
            id="hotel-location-heading"
            className="text-2xl md:text-4xl font-serif font-bold mb-5"
          >
            Hotel Green Garden, Tajpur Road, Ludhiana
          </h2>

          <p className="text-[#E3E9E3] leading-relaxed max-w-2xl mx-auto mb-8">
            Opposite HDFC Bank, Tajpur Road, Guru Ram Das Nagar,
            Bhamian Khurd, Ludhiana, Punjab, India – 141015.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Tajpur+Road+Ludhiana"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D8B66A] text-[#173B2D] font-bold px-7 py-3.5 rounded-full hover:bg-[#E6C987] transition-colors"
          >
            View Hotel on Google Maps
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && bookingRoom && (
        <BookingModal
          room={bookingRoom}
          selectedAmenities={bookingRoom.selectedAmenitiesList}
          checkIn=""
          checkOut=""
          guests={2}
          onClose={() => setShowBookingModal(false)}
        />
      )}

      {/* Room Details Modal */}
      {showDetailsModal && selectedRoom && detailsModalRoom && (
        <RoomDetailsModal
          room={detailsModalRoom}
          onClose={() => setShowDetailsModal(false)}
          onBook={() => {
            setShowDetailsModal(false);
            handleBookNow(selectedRoom);
          }}
        />
      )}
    </main>
  );
}
