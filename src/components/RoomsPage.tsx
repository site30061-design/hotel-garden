
import { useState, useEffect } from 'react';
import { Users, Hotel, Leaf, MapPin } from 'lucide-react';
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

const placeholderImage = '/room-view-2.png';

const roomData: Room[] = [
  {
    id: 201,
    name: 'Standard Room - Room 201',
    basePrice: 1500,
    duration: '24 hours',
    image: '/ROOM%20NO%20201.JPG',
    galleryImages: ['/ROOM%20NO%20201.JPG'],
    description: 'Comfortable Standard Room at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 202,
    name: 'Standard Room - Room 202',
    basePrice: 1500,
    duration: '24 hours',
    image: '/ROOM%20NO%20202.JPG',
    galleryImages: ['/ROOM%20NO%20202.JPG'],
    description: 'Standard accommodation at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 203,
    name: 'Standard Room - Room 203',
    basePrice: 1500,
    duration: '24 hours',
    image: placeholderImage,
    galleryImages: [placeholderImage],
    description: 'Standard accommodation at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 204,
    name: 'Standard Room - Room 204',
    basePrice: 1500,
    duration: '24 hours',
    image: placeholderImage,
    galleryImages: [placeholderImage],
    description: 'Standard accommodation at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 205,
    name: 'Deluxe Room - Room 205',
    basePrice: 1700,
    duration: '24 hours',
    image: '/Room%20No%20205.jpeg',
    galleryImages: ['/Room%20No%20205.jpeg'],
    description: 'Deluxe accommodation at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 206,
    name: 'Deluxe Room - Room 206',
    basePrice: 1700,
    duration: '24 hours',
    image: '/Room%20No%20206.png',
    galleryImages: ['/Room%20No%20206.png'],
    description: 'Deluxe accommodation at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 207,
    name: 'Deluxe Room - Room 207',
    basePrice: 1700,
    duration: '24 hours',
    image: '/Room%20No%20207.jpeg',
    galleryImages: ['/Room%20No%20207.jpeg'],
    description: 'Deluxe accommodation at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 208,
    name: 'Deluxe Room - Room 208',
    basePrice: 1700,
    duration: '24 hours',
    image: '/ROOM%20NO%20208.JPG',
    galleryImages: ['/ROOM%20NO%20208.JPG'],
    description: 'Deluxe accommodation at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 209,
    name: 'Deluxe Room - Room 209',
    basePrice: 1700,
    duration: '24 hours',
    image: '/Room%20No%20209.jpeg',
    galleryImages: ['/Room%20No%20209.jpeg'],
    description: 'Deluxe accommodation at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },
  {
    id: 210,
    name: 'Deluxe Room - Room 210',
    basePrice: 1700,
    duration: '24 hours',
    image: '/Room%20No%20210.jpg',
    galleryImages: ['/Room%20No%20210.jpg'],
    description: 'Deluxe accommodation at Hotel Green Garden, Ludhiana.',
    maxGuests: 2,
    available: true
  },

  ...Array.from({ length: 7 }, (_, index): Room => {
    const roomNumber = 211 + index;
    const isPremium = roomNumber >= 216;

    const roomImage =
      roomNumber === 216
        ? '/ROOM%20NO%20216%20.jpeg'
        : placeholderImage;

    return {
      id: roomNumber,
      name: isPremium
        ? `Premium Room - Room ${roomNumber}`
        : `Luxury Room - Room ${roomNumber}`,
      basePrice: isPremium ? 3000 : 2500,
      duration: '24 hours',
      image: roomImage,
      galleryImages: [roomImage],
      description: isPremium
        ? 'Premium Room with comfortable accommodation at Hotel Green Garden, Ludhiana.'
        : 'Luxury accommodation at Hotel Green Garden, Ludhiana.',
      maxGuests: isPremium ? 4 : 2,
      available: true
    };
  })
];

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [breakfast, setBreakfast] = useState<{
    [roomId: number]: boolean;
  }>({});

  useEffect(() => {
    setRooms(roomData);
  }, []);

  const toggleBreakfast = (roomId: number) => {
    setBreakfast(prev => ({
      ...prev,
      [roomId]: !prev[roomId]
    }));
  };

  const handleBookNow = (room: Room) => {
    const finalPrice =
      room.basePrice + (breakfast[room.id] ? 200 : 0);

    setSelectedRoom({
      ...room,
      basePrice: finalPrice,
      selectedAmenitiesList: breakfast[room.id]
        ? [{ name: 'Breakfast', price: 200, included: false }]
        : []
    });

    setShowBookingModal(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">

      <header className="max-w-5xl mx-auto text-center mb-12">
        <p className="text-emerald-700 font-semibold uppercase tracking-wider text-sm mb-3">
          Hotel Green Garden, Tajpur Road, Ludhiana, Punjab
        </p>

        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5">
          17 Hotel Rooms in Ludhiana at Hotel Green Garden
        </h1>

        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
          Explore 17 Standard, Deluxe, Luxury and Premium rooms at Hotel Green Garden,
          opposite HDFC Bank, Tajpur Road, Ludhiana. Choose a suitable room
          for your stay.
        </p>
      </header>

      <section className="max-w-5xl mx-auto mb-12 grid sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Hotel className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">17 Hotel Rooms</h2>
          <p className="text-sm text-gray-600 mt-1">Rooms 201 to 217</p>
        </div>

        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Leaf className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">Garden View</h2>
          <p className="text-sm text-gray-600 mt-1">Garden view room options</p>
        </div>

        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Hotel className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">Premium Rooms</h2>
          <p className="text-sm text-gray-600 mt-1">Rooms 216 and 217</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Explore Our Standard, Deluxe, Luxury and Premium Rooms
          </h2>

          <p className="text-gray-600">
            View room photos, compare prices and explore accommodation options.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map(room => {
            const price =
              room.basePrice + (breakfast[room.id] ? 200 : 0);

            return (
              <article
                key={room.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col"
              >
                <div className="relative h-56 bg-gray-200">
                  <img
                    src={room.image}
                    alt={`${room.name} at Hotel Green Garden Ludhiana`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;

                      if (!img.dataset.fallback) {
                        img.dataset.fallback = 'true';
                        img.src = placeholderImage;
                      }
                    }}
                  />

                  <span className="absolute top-3 left-3 bg-emerald-700 text-white text-sm px-3 py-1 rounded-full">
                    Room {room.id}
                  </span>

                  {room.image === placeholderImage && (
                    <span className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      Temporary Photo
                    </span>
                  )}

                  {room.id >= 216 && (
                    <span className="absolute top-3 right-3 bg-amber-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                      Premium
                    </span>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {room.name}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4">
                    {room.description}
                  </p>

                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <Users size={18} />
                    <span>Up to {room.maxGuests} guests</span>
                  </div>

                  <div className="text-2xl font-bold text-emerald-600">
                    ₹{price.toLocaleString('en-IN')}
                  </div>

                  <p className="text-sm text-gray-500 mb-4">
                    For {room.duration}
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleBreakfast(room.id)}
                    aria-pressed={!!breakfast[room.id]}
                    className={`mb-4 px-3 py-2 rounded-lg border text-sm font-medium ${
                      breakfast[room.id]
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-gray-700 border-gray-300'
                    }`}
                  >
                    {breakfast[room.id]
                      ? '✓ Breakfast Added (+₹200)'
                      : '+ Add Breakfast ₹200'}
                  </button>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRoom(room);
                        setShowDetailsModal(true);
                      }}
                      className="flex-1 px-3 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50"
                    >
                      View Details
                    </button>

                    <button
                      type="button"
                      onClick={() => handleBookNow(room)}
                      className="flex-1 px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="max-w-5xl mx-auto mt-16 bg-emerald-50 rounded-2xl p-8 text-center">
        <MapPin className="w-8 h-8 text-emerald-700 mx-auto mb-3" />

        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Hotel Green Garden on Tajpur Road, Ludhiana
        </h2>

        <p className="text-gray-600 leading-relaxed mb-5">
          Opposite HDFC Bank, Tajpur Road, Guru Ram Das Nagar,
          Bhamian Khurd, Ludhiana, Punjab, India.
        </p>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Tajpur+Road+Ludhiana"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-emerald-800 text-white px-6 py-3 rounded-lg hover:bg-emerald-900"
        >
          View Hotel Location
        </a>
      </section>

      {showBookingModal && selectedRoom && (
        <BookingModal
          room={selectedRoom}
          selectedAmenities={selectedRoom.selectedAmenitiesList || []}
          checkIn=""
          checkOut=""
          guests={2}
          onClose={() => setShowBookingModal(false)}
        />
      )}

      {showDetailsModal && selectedRoom && (
        <RoomDetailsModal
          room={selectedRoom}
          onClose={() => setShowDetailsModal(false)}
          onBookNow={() => {
            setShowDetailsModal(false);
            handleBookNow(selectedRoom);
          }}
        />
      )}

    </main>
  );
}
