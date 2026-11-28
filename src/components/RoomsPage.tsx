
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

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [breakfast, setBreakfast] = useState<{
    [roomId: number]: boolean;
  }>({});

  // Selected photo for each room gallery
  const [activeImages, setActiveImages] = useState<{
    [roomId: number]: string;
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
          '/image%20copy.png'
        ],
        description:
          'Enjoy a comfortable Standard Hotel Room in Ludhiana at Hotel Green Garden. Suitable for up to 2 guests, with accommodation on Tajpur Road.',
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
          'Explore our Deluxe Hotel Rooms in Ludhiana, featuring comfortable accommodation and attractive interiors for up to 2 guests.',
        maxGuests: 2,
        available: true
      },
      {
        id: 3,
        name: 'Luxury Room',
        basePrice: 2500,
        duration: '24 hours',
        image: '/de1.jpeg',
        galleryImages: [
          '/de1.jpeg'
        ],
        description:
          'Choose a Luxury Hotel Room at Hotel Green Garden, Ludhiana. This accommodation option is suitable for up to 3 guests.',
        maxGuests: 3,
        available: true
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

  const changeRoomImage = (roomId: number, image: string) => {
    setActiveImages(prev => ({
      ...prev,
      [roomId]: image
    }));
  };

  const changeGalleryImage = (
    room: Room,
    direction: 'next' | 'previous'
  ) => {
    const images = room.galleryImages;
    const currentImage = activeImages[room.id] || room.image;
    const currentIndex = images.indexOf(currentImage);

    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % images.length
        : (currentIndex - 1 + images.length) % images.length;

    changeRoomImage(room.id, images[nextIndex]);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">

      {/* PAGE INTRODUCTION */}
      <header className="max-w-5xl mx-auto text-center mb-12">
        <p className="text-emerald-700 font-semibold uppercase tracking-wider text-sm mb-3">
          Hotel Green Garden, Tajpur Road, Ludhiana, Punjab
        </p>

        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5">
          Hotel Rooms in Ludhiana at Hotel Green Garden
        </h1>

        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
          Looking for comfortable hotel rooms in Ludhiana?
          Hotel Green Garden, located on Tajpur Road opposite
          HDFC Bank, offers 17 rooms with Standard, Deluxe and
          Luxury accommodation options. Explore our garden
          view rooms and choose a suitable stay for your visit
          to Ludhiana, Punjab.
        </p>
      </header>

      {/* HOTEL ROOM HIGHLIGHTS */}
      <section
        className="max-w-5xl mx-auto mb-12 grid sm:grid-cols-3 gap-5"
        aria-label="Hotel Green Garden room highlights"
      >
        <div className="bg-white rounded-xl p-6 text-center shadow-sm">
          <Hotel className="w-8 h-8 text-emerald-700 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 text-lg">
            17 Hotel Rooms
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Accommodation in Ludhiana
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
            Luxury accommodation options
          </p>
        </div>
      </section>

      {/* ROOM GALLERIES */}
      <section
        className="max-w-6xl mx-auto"
        aria-labelledby="available-rooms-heading"
      >
        <div className="text-center mb-10">
          <h2
            id="available-rooms-heading"
            className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
          >
            Explore Our Standard, Deluxe and Luxury Rooms
          </h2>

          <p className="text-gray-600">
            View room photos, compare prices and explore accommodation options.
          </p>
        </div>

        <div className="space-y-10">
          {rooms.map((room) => {
            const price =
              room.basePrice + (breakfast[room.id] ? 200 : 0);

            const currentImage =
              activeImages[room.id] || room.image;

            return (
              <article
                key={room.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >
                <div className="grid md:grid-cols-3">

                  {/* ROOM PHOTO GALLERY */}
                  <div className="p-3 bg-gray-100">

                    {/* MAIN PHOTO */}
                    <div className="relative h-64 md:h-72 rounded-xl overflow-hidden bg-gray-200">
                      <img
                        src={currentImage}
                        alt={`${room.name} at Hotel Green Garden, Tajpur Road, Ludhiana`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />

                      {room.galleryImages.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() => changeGalleryImage(room, 'previous')}
                            aria-label={`Previous ${room.name} photo`}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80"
                          >
                            <ChevronLeft size={22} />
                          </button>

                          <button
                            type="button"
                            onClick={() => changeGalleryImage(room, 'next')}
                            aria-label={`Next ${room.name} photo`}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80"
                          >
                            <ChevronRight size={22} />
                          </button>
                        </>
                      )}

                      <span className="absolute bottom-2 right-2 bg-black/65 text-white text-xs px-3 py-1 rounded-full">
                        {room.galleryImages.indexOf(currentImage) + 1} / {room.galleryImages.length}
                      </span>
                    </div>

                    {/* THUMBNAIL PHOTOS */}
                    <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                      {room.galleryImages.map((image, index) => (
                        <button
                          key={`${room.id}-${image}`}
                          type="button"
                          onClick={() => changeRoomImage(room.id, image)}
                          aria-label={`View ${room.name} photo ${index + 1}`}
                          aria-pressed={currentImage === image}
                          className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition ${
                            currentImage === image
                              ? 'border-emerald-600'
                              : 'border-transparent hover:border-emerald-400'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${room.name} photo ${index + 1} at Hotel Green Garden`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </button>
                      ))}
                    </div>

                    <p className="text-xs text-gray-500 text-center mt-1">
                      Select a photo to view
                    </p>
                  </div>

                  {/* ROOM DETAILS */}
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
          Hotel on Tajpur Road, Ludhiana – Hotel Green Garden
        </h2>

        <p className="text-gray-600 leading-relaxed mb-5">
          Hotel Green Garden is located opposite HDFC Bank,
          Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd,
          Ludhiana, Punjab, India. Explore our 17 hotel rooms,
          including Standard, Deluxe and Luxury accommodation
          options, and choose a suitable room for your stay.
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
