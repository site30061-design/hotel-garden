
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

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [breakfast, setBreakfast] = useState<{
    [roomId: number]: boolean;
  }>({});

  useEffect(() => {
    const data: Room[] = [
      {
        id: 1,
        name: 'Standard Room',
        basePrice: 1500,
        duration: '24 hours',
        image: '/10.jpg',
        galleryImages: [
          '/10.jpg',
          '/9.jpg',
          '/standard2.png',
          '/image copy.png'
        ],
        description:
          'Enjoy a comfortable and affordable hotel room in Ludhiana with essential facilities for a pleasant stay.',
        maxGuests: 2,
        available: true
      },
      {
        id: 2,
        name: 'Deluxe Room',
        basePrice: 1700,
        duration: '24 hours',
        image: '/de1.jpeg',
        galleryImages: [
          '/de1.jpeg',
          '/de2.jpeg',
          '/de3.jpeg',
          '/de4.jpeg'
        ],
        description:
          'Experience a spacious deluxe hotel room with comfortable accommodation and attractive interiors in Ludhiana.',
        maxGuests: 2,
        available: true
      },
      {
        id: 3,
        name: 'Luxury Room',
        basePrice: 2500,
        duration: '24 hours',
        image: '/de1.jpeg',
        galleryImages: ['/de1.jpeg'],
        description:
          'Explore the luxury room option at Hotel Green Garden, Ludhiana, for a comfortable and welcoming stay.',
        maxGuests: 3,
        available: false
      }
    ];

    setRooms(data);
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

      {/* PAGE INTRODUCTION */}
      <header className="max-w-5xl mx-auto text-center mb-12">
        <p className="text-emerald-700 font-semibold uppercase tracking-wider text-sm mb-3">
          Hotel Green Garden, Tajpur Road, Ludhiana
        </p>

        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5">
          Hotel Rooms in Ludhiana – Hotel Green Garden
        </h1>

        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
          Explore 17 comfortable hotel rooms at Hotel Green Garden,
          Ludhiana. Our property offers Standard, Deluxe and Luxury
          room options, along with garden view accommodation.
          Choose a suitable room for your stay on Tajpur Road,
          Ludhiana, Punjab.
        </p>
      </header>

      {/* HOTEL ROOM INFORMATION */}
      <section
        className="max-w-5xl mx-auto mb-12 grid sm:grid-cols-3 gap-5"
        aria-label="Hotel Green Garden room highlights"
      >
        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Hotel className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">17 Rooms</h2>
          <p className="text-sm text-gray-600 mt-1">
            Hotel accommodation in Ludhiana
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Leaf className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">
            Garden View
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Garden view room options
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Hotel className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">
            Luxury Rooms
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Luxury room options
          </p>
        </div>
      </section>

      {/* ROOM LIST */}
      <section
        className="max-w-6xl mx-auto"
        aria-labelledby="available-rooms-heading"
      >
        <div className="text-center mb-10">
          <h2
            id="available-rooms-heading"
            className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
          >
            Explore Our Hotel Room Categories
          </h2>

          <p className="text-gray-600">
            View room details, guest capacity and booking options.
          </p>
        </div>

        <div className="space-y-8">
          {rooms.map((room) => {
            const price =
              room.basePrice + (breakfast[room.id] ? 200 : 0);

            return (
              <article
                key={room.id}
                className="bg-white rounded-2xl shadow overflow-hidden"
              >
                <div className="grid md:grid-cols-3">

                  {/* ROOM IMAGE */}
                  <div className="relative h-64 md:h-full min-h-64">
                    <img
                      src={room.image}
                      alt={`${room.name} at Hotel Green Garden, Tajpur Road, Ludhiana`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />

                    {!room.available && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold">
                          Under Maintenance
                        </span>
                      </div>
                    )}
                  </div>

                  {/* ROOM DETAILS */}
                  <div className="md:col-span-2 p-6 flex flex-col justify-between">

                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {room.name} in Ludhiana
                      </h3>

                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {room.description}
                      </p>

                      <div className="flex items-center gap-2 text-gray-600 mb-4">
                        <Users size={18} />
                        <span>Up to {room.maxGuests} guests</span>
                      </div>

                      {/* ROOM PRICE */}
                      <div className="text-3xl font-bold text-emerald-600 mb-1">
                        ₹{price}
                      </div>

                      <p className="text-sm text-gray-500 mb-4">
                        For {room.duration}
                      </p>

                      {/* BREAKFAST OPTION */}
                      <button
                        type="button"
                        onClick={() => toggleBreakfast(room.id)}
                        disabled={!room.available}
                        aria-pressed={!!breakfast[room.id]}
                        className={`mb-5 px-4 py-2 rounded-lg border text-sm font-medium transition ${
                          breakfast[room.id]
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-gray-700 border-gray-300'
                        } disabled:opacity-50`}
                      >
                        {breakfast[room.id]
                          ? '✓ Breakfast Added (+₹200)'
                          : '+ Add Breakfast ₹200'}
                      </button>
                    </div>

                    {/* ROOM ACTIONS */}
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRoom(room);
                          setShowDetailsModal(true);
                        }}
                        className="px-5 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition"
                      >
                        View Details
                      </button>

                      <button
                        type="button"
                        onClick={() => handleBookNow(room)}
                        disabled={!room.available}
                        className={`px-6 py-2 rounded-lg transition ${
                          room.available
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'bg-gray-400 text-gray-600 cursor-not-allowed'
                        }`}
                      >
                        {room.available ? 'Book Now' : 'Not Available'}
                      </button>
                    </div>

                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* LOCATION INFORMATION */}
      <section className="max-w-5xl mx-auto mt-16 bg-emerald-50 rounded-2xl p-8 text-center">
        <MapPin className="w-8 h-8 text-emerald-700 mx-auto mb-3" />

        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Book a Hotel Room on Tajpur Road, Ludhiana
        </h2>

        <p className="text-gray-600 leading-relaxed mb-5">
          Hotel Green Garden is located opposite HDFC Bank,
          Tajpur Road, Ludhiana, Punjab, India. Explore our
          hotel rooms and choose a suitable accommodation option.
        </p>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Tajpur+Road+Ludhiana"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-emerald-800 text-white px-6 py-3 rounded-lg hover:bg-emerald-900 transition"
        >
          View Hotel Location
        </a>
      </section>

      {/* BOOKING MODAL */}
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

      {/* ROOM DETAILS MODAL */}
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
