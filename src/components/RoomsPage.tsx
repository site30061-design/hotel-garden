
import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import {
  Users,
  Hotel,
  Leaf,
  MapPin,
  Sparkles,
  ArrowRight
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

interface BookingRoom extends Room {
  selectedAmenitiesList: {
    name: string;
    price: number;
    included: boolean;
  }[];
}

const placeholderImage = '/room-view-2.png';

const roomData: Room[] = [
  {
    id: 201,
    name: 'Standard Room - Room 201',
    basePrice: 1500,
    duration: 'night',
    image: '/ROOM%20NO%20201.JPG',
    galleryImages: ['/ROOM%20NO%20201.JPG'],
    description:
      'A comfortable Standard Room at Hotel Green Garden, Ludhiana, suitable for guests looking for a convenient and relaxing stay.',
    maxGuests: 2,
    available: true
  },
  {
    id: 202,
    name: 'Standard Room - Room 202',
    basePrice: 1500,
    duration: 'night',
    image: '/ROOM%20NO%20202.JPG',
    galleryImages: ['/ROOM%20NO%20202.JPG'],
    description:
      'Enjoy a comfortable stay in Standard Room 202 at Hotel Green Garden on Tajpur Road, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 203,
    name: 'Standard Room - Room 203',
    basePrice: 1500,
    duration: 'night',
    image: '/room-no-203.webp',
    galleryImages: ['/room-no-203.webp'],
    description:
      'Standard Room 203 offers a practical accommodation option for visitors to Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 204,
    name: 'Standard Room - Room 204',
    basePrice: 1500,
    duration: 'night',
    image: '/room-no-204.webp',
    galleryImages: ['/room-no-204.webp'],
    description:
      'Choose Standard Room 204 for a comfortable hotel stay at Hotel Green Garden, Tajpur Road.',
    maxGuests: 2,
    available: true
  },
  {
    id: 205,
    name: 'Deluxe Room - Room 205',
    basePrice: 1700,
    duration: 'night',
    image: '/Room%20No%20205.jpeg',
    galleryImages: ['/Room%20No%20205.jpeg'],
    description:
      'Deluxe Room 205 provides a comfortable accommodation choice for families and travellers visiting Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 206,
    name: 'Deluxe Room - Room 206',
    basePrice: 1700,
    duration: 'night',
    image: '/Room%20No%20206.png',
    galleryImages: ['/Room%20No%20206.png'],
    description:
      'Relax in Deluxe Room 206 at Hotel Green Garden, conveniently located on Tajpur Road, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 207,
    name: 'Deluxe Room - Room 207',
    basePrice: 1700,
    duration: 'night',
    image: '/Room%20No%20207.jpeg',
    galleryImages: ['/Room%20No%20207.jpeg'],
    description:
      'Deluxe Room 207 is one of the accommodation options available at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 208,
    name: 'Deluxe Room - Room 208',
    basePrice: 1700,
    duration: 'night',
    image: '/ROOM%20NO%20208.JPG',
    galleryImages: ['/ROOM%20NO%20208.JPG'],
    description:
      'Explore Deluxe Room 208 for a comfortable stay at our hotel on Tajpur Road.',
    maxGuests: 2,
    available: true
  },
  {
    id: 209,
    name: 'Deluxe Room - Room 209',
    basePrice: 1700,
    duration: 'night',
    image: '/Room%20No%20209.jpeg',
    galleryImages: ['/Room%20No%20209.jpeg'],
    description:
      'Deluxe Room 209 offers another comfortable room option for guests staying in Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 210,
    name: 'Deluxe Room - Room 210',
    basePrice: 1700,
    duration: 'night',
    image: '/Room%20No%20210.jpg',
    galleryImages: ['/Room%20No%20210.jpg'],
    description:
      'Book Deluxe Room 210 at Hotel Green Garden for your visit to Tajpur Road, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  ...Array.from({ length: 7 }, (_, index): Room => {
    const roomNumber = 211 + index;
    const isPremium = roomNumber >= 216;

    const roomImages: Record<number, string> = {
      211: '/ROOM%20NO%20211.jpg.PNG',
      212: '/ROOM%20NO%20212.jpg.PNG',
      213: '/ROOM%20NO%20213.jpg%20(2).PNG',
      214: '/ROOM%20NO%20214.jpeg.PNG',
      215: '/ROOM%20NO%20215.jpeg.PNG',
      216: '/ROOM%20NO%20216%20.jpeg',
      217: '/ROOM%20NO%20217.jpg.PNG'
    };

    const roomImage = roomImages[roomNumber] || placeholderImage;

    return {
      id: roomNumber,
      name: isPremium
        ? `Premium Room - Room ${roomNumber}`
        : `Luxury Suite - Room ${roomNumber}`,
      basePrice: isPremium ? 3000 : 2500,
      duration: 'night',
      image: roomImage,
      galleryImages: [roomImage],
      description: isPremium
        ? `Premium Room ${roomNumber} offers an upgraded accommodation option at Hotel Green Garden, Ludhiana.`
        : `Luxury Suite ${roomNumber} offers a spacious accommodation category for guests visiting Hotel Green Garden, Ludhiana.`,
      maxGuests: isPremium ? 4 : 2,
      available: true
    };
  })
];

const roomCategories = [
  {
    name: 'Standard Rooms',
    rooms: 'Rooms 201–204',
    price: 1500,
    note: 'Comfortable accommodation'
  },
  {
    name: 'Deluxe Rooms',
    rooms: 'Rooms 205–210',
    price: 1700,
    note: 'Relaxing room options'
  },
  {
    name: 'Luxury Suites',
    rooms: 'Rooms 211–215',
    price: 2500,
    note: 'Spacious suite category'
  },
  {
    name: 'Premium Rooms',
    rooms: 'Rooms 216–217',
    price: 3000,
    note: 'Premium accommodation'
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
    setBreakfast(prev => ({
      ...prev,
      [roomId]: !prev[roomId]
    }));
  };

  const handleBookNow = (room: Room) => {
    const includeBreakfast = !!breakfast[room.id];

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
    const img = event.currentTarget;

    if (!img.dataset.fallback) {
      img.dataset.fallback = 'true';
      img.src = placeholderImage;
    }
  };

  // Convert the RoomsPage room data to the format expected by RoomDetailsModal.
  const detailsModalRoom = selectedRoom
    ? {
        id: selectedRoom.id,
        room_number: selectedRoom.id,
        room_name: selectedRoom.name,
        room_type:
          selectedRoom.id <= 204
            ? 'Standard'
            : selectedRoom.id <= 210
              ? 'Deluxe'
              : selectedRoom.id <= 215
                ? 'Luxury Suite'
                : 'Premium',
        description: selectedRoom.description,
        image_url: selectedRoom.image,
        gallery_images: selectedRoom.galleryImages,
        price_per_night: selectedRoom.basePrice,
        available_rooms: selectedRoom.available ? 1 : 0
      }
    : null;

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#24372D]">

      {/* SEO Hero Section */}
      <header className="relative overflow-hidden bg-[#123B2D] text-white">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #D6B36A 0, transparent 35%), radial-gradient(circle at 80% 80%, #D6B36A 0, transparent 30%)'
          }}
        />

        <div className="relative max-w-6xl mx-auto px-5 py-20 md:py-28 text-center">
          <div className="flex items-center justify-center gap-2 text-[#D8B66A] mb-5">
            <Sparkles size={17} />
            <span className="text-xs md:text-sm font-semibold tracking-[0.25em] uppercase">
              Welcome to Hotel Green Garden
            </span>
            <Sparkles size={17} />
          </div>

          <p className="text-[#E5D6B5] text-sm md:text-base tracking-widest uppercase mb-5">
            Tajpur Road · Ludhiana · Punjab
          </p>

          <h1 className="text-3xl md:text-6xl font-serif font-bold leading-tight mb-6">
            Hotel Rooms in Ludhiana
            <span className="block text-[#D8B66A] mt-2">
              Standard, Deluxe, Luxury & Premium Rooms
            </span>
          </h1>

          <div className="w-24 h-1 bg-[#D8B66A] mx-auto mb-7 rounded-full" />

          <p className="max-w-3xl mx-auto text-[#E6E9E4] text-base md:text-lg leading-relaxed">
            Explore 17 hotel rooms at Hotel Green Garden, opposite HDFC Bank
            on Tajpur Road, Ludhiana, Punjab. Choose from Standard Rooms,
            Deluxe Rooms, Luxury Suites and Premium Rooms for your visit.
            Compare room prices, view available photographs and send your
            booking request online.
          </p>

          <a
            href="#our-rooms"
            className="inline-flex items-center gap-2 mt-9 bg-[#D8B66A] hover:bg-[#E6C987] text-[#173B2D] font-bold px-7 py-3.5 rounded-full transition-all shadow-lg"
          >
            Explore Hotel Rooms
            <ArrowRight size={18} />
          </a>
        </div>
      </header>

      {/* Hotel Highlights */}
      <section
        className="max-w-6xl mx-auto px-4 py-12"
        aria-label="Hotel Green Garden room highlights"
      >
        <div className="grid sm:grid-cols-3 gap-5">
          <div className="bg-white border border-[#E5DCCB] rounded-2xl p-7 text-center shadow-sm hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-full bg-[#EAF0E9] flex items-center justify-center mx-auto mb-4">
              <Hotel className="w-7 h-7 text-[#174C37]" />
            </div>
            <h2 className="font-bold text-xl text-[#183D2E]">
              17 Hotel Rooms
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Room numbers 201 to 217
            </p>
          </div>

          <div className="bg-white border border-[#E5DCCB] rounded-2xl p-7 text-center shadow-sm hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-full bg-[#F5EEDC] flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-7 h-7 text-[#B18A43]" />
            </div>
            <h2 className="font-bold text-xl text-[#183D2E]">
              Garden View Options
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Explore our garden view accommodation options
            </p>
          </div>

          <div className="bg-white border border-[#E5DCCB] rounded-2xl p-7 text-center shadow-sm hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 rounded-full bg-[#EAF0E9] flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-7 h-7 text-[#174C37]" />
            </div>
            <h2 className="font-bold text-xl text-[#183D2E]">
              Premium Rooms
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Rooms 216 and 217
            </p>
          </div>
        </div>
      </section>

      {/* Room Categories and Pricing */}
      <section
        className="max-w-6xl mx-auto px-4 pb-14"
        aria-labelledby="room-categories-heading"
      >
        <div className="text-center mb-9">
          <p className="text-[#A17A38] uppercase tracking-[0.2em] text-xs font-bold mb-3">
            Find Your Perfect Stay
          </p>

          <h2
            id="room-categories-heading"
            className="text-2xl md:text-4xl font-serif font-bold text-[#173B2D]"
          >
            Hotel Room Categories & Prices in Ludhiana
          </h2>

          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Compare the four room categories available at Hotel Green Garden
            and choose an option that suits your stay.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roomCategories.map(category => (
            <div
              key={category.name}
              className="bg-[#FFFEFA] border border-[#DCC99F] rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <div className="w-10 h-10 bg-[#173B2D] text-[#D8B66A] rounded-full flex items-center justify-center mx-auto mb-4">
                <Hotel size={19} />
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
                <p className="text-xs text-gray-500">Per night</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-500 text-center mt-5 leading-relaxed">
          Displayed room prices are per night. Final booking details and
          availability are subject to confirmation. Breakfast is optional
          and costs an additional ₹200 per room, per night.
        </p>
      </section>

      {/* Individual Room Listings */}
      <section
        id="our-rooms"
        className="bg-[#EDE7D9] py-16 px-4"
        aria-labelledby="our-rooms-heading"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-11">
            <p className="text-[#A17A38] uppercase tracking-[0.2em] text-xs font-bold mb-3">
              Your Stay, Your Choice
            </p>

            <h2
              id="our-rooms-heading"
              className="text-2xl md:text-4xl font-serif font-bold text-[#173B2D] mb-4"
            >
              Explore Our Hotel Rooms
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse individual room photographs, compare accommodation
              categories and check prices before sending your booking request
              at Hotel Green Garden, Tajpur Road, Ludhiana.
            </p>

            <div className="w-20 h-1 bg-[#C5A15D] mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {rooms.map(room => {
              const displayPrice =
                room.basePrice + (breakfast[room.id] ? 200 : 0);

              return (
                <article
                  key={room.id}
                  className="bg-[#FFFEFA] rounded-2xl shadow-md overflow-hidden flex flex-col border border-[#E3D7C0] hover:shadow-xl transition-all duration-300"
                >
                  {/* Room Photograph */}
                  <div className="relative h-60 bg-gray-200 overflow-hidden">
                    <img
                      src={room.image}
                      alt={`${room.name} at Hotel Green Garden, Tajpur Road, Ludhiana, Punjab`}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      onError={handleImageError}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 pointer-events-none" />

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

                  {/* Room Information */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-[#173B2D] mb-2">
                      {room.name}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      {room.description}
                    </p>

                    <div className="flex items-center gap-2 text-gray-600 text-sm mb-5">
                      <Users size={17} className="text-[#A17A38]" />
                      <span>Up to {room.maxGuests} guests</span>
                    </div>

                    {/* Room Price */}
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
                          Includes ₹200 optional breakfast charge per room,
                          per night
                        </p>
                      )}
                    </div>

                    {/* Optional Breakfast */}
                    <button
                      type="button"
                      onClick={() => toggleBreakfast(room.id)}
                      aria-pressed={!!breakfast[room.id]}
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

                    {/* Room Actions */}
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

      {/* Hotel Facilities Internal Links */}
      <section className="bg-[#FFFEFA] px-4 py-14">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[#A17A38] uppercase tracking-[0.2em] text-xs font-bold mb-3">
            More at Hotel Green Garden
          </p>

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#173B2D] mb-4">
            Explore Hotel Facilities & Services
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Along with accommodation, explore our in-house restaurant,
            banquet hall, conference facilities and other property features.
            Contact our team for details about your visit.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/facilities/"
              className="inline-flex items-center gap-2 bg-[#173B2D] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#245640] transition-colors"
            >
              Explore Hotel Facilities
              <ArrowRight size={17} />
            </a>

            <a
              href="/around-us/"
              className="inline-flex items-center gap-2 border border-[#173B2D] text-[#173B2D] font-semibold px-6 py-3 rounded-full hover:bg-[#EAF0E9] transition-colors"
            >
              Explore Around Us
              <ArrowRight size={17} />
            </a>

            <a
              href="/contact/"
              className="inline-flex items-center gap-2 border border-[#C5A15D] text-[#173B2D] font-semibold px-6 py-3 rounded-full hover:bg-[#F5F1E8] transition-colors"
            >
              Contact Hotel
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="bg-[#123B2D] px-4 py-16">
        <div className="max-w-5xl mx-auto text-center text-white">
          <div className="w-16 h-16 bg-[#D8B66A] rounded-full flex items-center justify-center mx-auto mb-5">
            <MapPin className="w-8 h-8 text-[#173B2D]" />
          </div>

          <p className="text-[#D8B66A] uppercase tracking-[0.2em] text-xs font-bold mb-3">
            Find Us in Ludhiana
          </p>

          <h2 className="text-2xl md:text-4xl font-serif font-bold mb-5">
            Hotel Green Garden on Tajpur Road, Ludhiana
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
            View Hotel Location
            <ArrowRight size={18} />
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
