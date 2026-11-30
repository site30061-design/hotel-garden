
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import RoomDetailsModal from './RoomDetailsModal';
import BookingModal from './BookingModal';

export default function FeaturedRooms() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<any | null>(null);
  const [bookingRoom, setBookingRoom] = useState<any | null>(null);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    const { data, error } = await supabase.from('rooms').select('*');

    if (error) {
      console.error('Error fetching rooms:', error);
      return;
    }

    if (!data) return;

    // Display one room from each featured room category
    const filtered = Array.from(
      new Map(
        data
          .filter((room) =>
            ['Standard Room', 'Deluxe Room', 'Luxury Suite'].includes(
              room.room_type
            )
          )
          .map((room) => [room.room_type, room])
      ).values()
    );

    setRooms(filtered);
  };

  // Select the best available room image
  const getBestImage = (room: any) => {
    if (room.gallery_images && room.gallery_images.length > 0) {
      return room.gallery_images[0];
    }

    return room.image_url || '/hotel-room.jpg';
  };

  return (
    <section
      className="py-20 bg-gray-50"
      aria-labelledby="featured-rooms-heading"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* SECTION INTRODUCTION */}
        <div className="text-center mb-12">
          <h2
            id="featured-rooms-heading"
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Hotel Rooms in Ludhiana – Hotel Green Garden
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore comfortable hotel rooms at Hotel Green Garden on
            Tajpur Road, Ludhiana. Our property offers 17 rooms,
            including luxury room options and garden view rooms.
            Choose a suitable stay for your visit to Ludhiana.
          </p>
        </div>

        {/* FEATURED ROOM CARDS */}
        <div className="grid md:grid-cols-3 gap-8">

          {rooms.map((room) => {
            const isAvailable = Number(room.available_rooms) > 0;

            return (
              <article
                key={room.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full"
              >

                {/* ROOM IMAGE */}
                <div className="relative">
                  <img
                    src={getBestImage(room)}
                    alt={`${room.room_type} at Hotel Green Garden, Ludhiana`}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/hotel-room.jpg';
                    }}
                    className="w-full h-60 object-cover"
                  />

                  {!isAvailable && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                      Not Available
                    </div>
                  )}
                </div>

                {/* ROOM DETAILS */}
                <div className="p-5 flex flex-col flex-grow">

                  <h3 className="text-xl font-bold mb-2">
                    {room.room_type}
                  </h3>

                  <p className="text-gray-600 mb-3 flex-grow">
                    {room.description ||
                      `Enjoy a comfortable ${room.room_type} stay at Hotel Green Garden, Tajpur Road, Ludhiana.`}
                  </p>

                  <div className="text-green-600 font-bold mb-4">
                    ₹{room.price_per_night}/night
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex gap-3 mt-auto">

                    <button
                      type="button"
                      onClick={() => setSelectedRoom(room)}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 py-2 rounded-lg font-semibold"
                    >
                      View More
                    </button>

                    <button
                      type="button"
                      onClick={() => isAvailable && setBookingRoom(room)}
                      disabled={!isAvailable}
                      className={`flex-1 py-2 rounded-lg font-semibold text-white ${
                        isAvailable
                          ? 'bg-green-600 hover:bg-green-700'
                          : 'bg-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {isAvailable ? 'Book Now' : 'Sold Out'}
                    </button>

                  </div>
                </div>
              </article>
            );
          })}

          {rooms.length === 0 && (
            <p className="col-span-full text-center text-gray-600">
              Room details are currently unavailable. Please contact
              Hotel Green Garden for room information and bookings.
            </p>
          )}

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
