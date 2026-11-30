
import { useState, useEffect } from 'react';
import { Users, Hotel, Leaf, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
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
    description: 'Comfortable Standard Room at Hotel Green Garden, Ludhiana, suitable for up to 2 guests.',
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
    description: 'Standard accommodation at Hotel Green Garden, Tajpur Road, Ludhiana.',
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
    description: 'Standard accommodation at Hotel Green Garden, Tajpur Road, Ludhiana.',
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
    description: 'Standard accommodation at Hotel Green Garden, Tajpur Road, Ludhiana.',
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
    return {
      id: roomNumber,
      name: `Luxury Room - Room ${roomNumber}`,
      basePrice: 2500,
      duration: '24 hours',
      image: placeholderImage,
      galleryImages: [placeholderImage],
      description: 'Luxury accommodation at Hotel Green Garden, Ludhiana.',
      maxGuests: 3,
      available: true
    };
  })
];

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [breakfast, setBreakfast] = useState<{ [roomId: number]: boolean }>({});
  const [activeImages, setActiveImages] = useState<{ [roomId: number]: string }>({});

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
    const finalPrice = room.basePrice + (breakfast[room.id] ? 200 : 0);

    setSelectedRoom({
      ...room,
      basePrice: finalPrice,
      selectedAmenitiesList: breakfast[room.id]
        ? [{ name: 'Breakfast', price: 200, included: false }]
        : []
    });

    setShowBookingModal(true);
  };

  const changeRoomImage = (roomId: number, image: string) => {
    setActiveImages(prev => ({
      ...prev,
      [roomId]: image
    }));
  };

  const changeGalleryImage = (room: Room, direction: 'next' | 'previous') => {
    const images = room.galleryImages;
    const currentImage = activeImages[room.id] || room.image;
    const currentIndex = images.indexOf(currentImage);

    const nextIndex = direction === 'next'
      ? (currentIndex + 1) % images.length
      : (currentIndex - 1 + images.length) % images.length;

    changeRoomImage(room.id, images[nextIndex]);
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
          Explore 17 Standard, Deluxe and Luxury rooms at Hotel Green Garden,
          opposite HDFC Bank, Tajpur Road, Ludhiana. Choose a suitable room
          for your stay.
        </p>
      </header>

      <section className="max-w-5xl mx-auto mb-12 grid sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Hotel className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">17 Hotel Rooms</h2>
          <p className="text-sm text-gray-600 mt-1">201 to 217</p>
        </div>

        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Leaf className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">Garden View</h2>
          <p className="text-sm text-gray-600 mt-1">Garden view room options</p>
        </div>

        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Hotel className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">Luxury Rooms</h2>
          <p className="text-sm text-gray-600 mt-1">Rooms 211 to 217</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto" aria-labelledby="available-rooms-heading">
        <div className="text-center mb-10">
          <h2 id="available-rooms-heading" className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Standard, Deluxe and Luxury Hotel Rooms
          </h2>
          <p className="text-gray-600">
            Explore all 17 rooms, view available photos and compare prices.
          </p>
        </div>

        <div className="space-y-10">
          {rooms.map(room => {
            const price = room.basePrice + (breakfast[room.id] ? 200 : 0);
            const currentImage = activeImages[room.id] || room.image;

            return (
              <article key={room.id} className="bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="grid md:grid-cols-3">
                  <div className="p-3 bg-gray-100">
                    <div className="relative h-64 md:h-72 rounded-xl overflow-hidden bg-gray-200">
                      <img
                        src={currentImage}
                        alt={`${room.name} at Hotel Green Garden, Ludhiana`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />

                      {room.galleryImages.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() => changeGalleryImage(room, 'previous')}
                            aria-label={`Previous ${room.name} photo`}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full"
                          >
                            <ChevronLeft size={22} />
                          </button>
                          <button
                            type="button"
                            onClick={() => changeGalleryImage(room, 'next')}
                            aria-label={`Next ${room.name} photo`}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full"
                          >
                            <ChevronRight size={22} />
                          </button>
                        </>
                      )}

                      <span className="absolute bottom-2 right-2 bg-black/65 text-white text-xs px-3 py-1 rounded-full">
                        Room {room.id}
                      </span>
                    </div>

                    <p className="text-xs text-gray-500 text-center mt-2">
                      {room.image === placeholderImage
                        ? 'Temporary hotel photo - room photo to be updated'
                        : 'Room photo'}
                    </p>
                  </div>

                  <div className="md:col-span-2 p-6 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {room.name} in Ludhiana
                      </h3>

                      <p className="text-gray-600 mb-5 leading-relaxed">
                        {room.description}
                      </p>

                      <div className="flex items-center gap-2 text-gray-600 mb-5">
                        <Users size={18} />
                        <span>Up to {room.maxGuests} guests</span>
                      </div>

                      <div className="text-3xl font-bold text-emerald-600 mb-1">
                        ₹{price.toLocaleString('en-IN')}
                      </div>

                      <p className="text-sm text-gray-500 mb-4">
                        For {room.duration}
                      </p>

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
                        className="px-6 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition disabled:bg-gray-400"
                      >
                        Book Now
                      </button>
                    </div>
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
          Hotel on Tajpur Road, Ludhiana – Hotel Green Garden
        </h2>
        <p className="text-gray-600 leading-relaxed mb-5">
          Opposite HDFC Bank, Tajpur Road, Guru Ram Das Nagar,
          Bhamian Khurd, Ludhiana, Punjab, India.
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
