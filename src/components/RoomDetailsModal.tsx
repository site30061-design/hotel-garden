
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import type {
  TouchEvent,
  MouseEvent,
  SyntheticEvent,
} from 'react';

import {
  X,
  ChevronLeft,
  ChevronRight,
  Users,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface Room {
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

interface RoomDetailsModalProps {
  room: Room;
  onClose: () => void;
  onBook: () => void;
}

const FALLBACK_IMAGE = '/room-view-2.png';

const ROOM_DESCRIPTIONS: Record<number, string> = {
  201: 'Explore Standard Room 201 at Hotel Green Garden, Tajpur Road, Ludhiana. This room belongs to our Standard category and is priced at ₹1,500 per night.',
  202: 'Standard Room 202 is an accommodation option at Hotel Green Garden, Ludhiana. Contact our team for booking availability and stay details.',
  203: 'Discover Standard Room 203 at Hotel Green Garden on Tajpur Road, Ludhiana. Check the room information and request a booking for your preferred dates.',
  204: 'Room 204 is part of the Standard Room category at Hotel Green Garden, Ludhiana. Explore the photographs and check availability.',
  205: 'Discover Deluxe Room 205 at Hotel Green Garden, Ludhiana. This room belongs to our Deluxe category, with a published rate of ₹1,700 per night.',
  206: 'Explore Deluxe Room 206 at Hotel Green Garden, Tajpur Road. View the room details and contact our team for booking confirmation.',
  207: 'Deluxe Room 207 is one of the accommodation options at Hotel Green Garden, Ludhiana. Check the nightly price and availability.',
  208: 'Explore Room 208 in our Deluxe category at Hotel Green Garden, Tajpur Road, Ludhiana. Send a booking request for your preferred dates.',
  209: 'Deluxe Room 209 offers another accommodation option at Hotel Green Garden, Ludhiana. Contact the hotel for booking details.',
  210: 'Room 210 completes our Deluxe category collection at Hotel Green Garden. Check availability for your stay in Ludhiana.',
  211: 'Explore Luxury Suite 211 at Hotel Green Garden, Ludhiana. This room category accommodates up to 2 guests and costs ₹2,500 per night.',
  212: 'Luxury Suite 212 is part of the Luxury category at Hotel Green Garden. It accommodates up to 2 guests. Contact us for availability.',
  213: 'Discover Luxury Suite 213 at Hotel Green Garden, Tajpur Road, Ludhiana. Explore the room details and request a booking.',
  214: 'Room 214 is one of our Luxury Suites at Hotel Green Garden. It accommodates up to 2 guests at ₹2,500 per night.',
  215: 'Explore Luxury Suite 215 at Hotel Green Garden, Ludhiana. Check its published rate and booking availability for your dates.',
  216: 'Premium Room 216 at Hotel Green Garden, Ludhiana accommodates up to 4 guests. The published room rate is ₹3,000 per night.',
  217: 'Premium Room 217 at Hotel Green Garden, Tajpur Road, Ludhiana accommodates up to 4 guests. Check availability and submit a booking request.',
};

export default function RoomDetailsModal({
  room,
  onClose,
  onBook,
}: RoomDetailsModalProps) {
  const roomNumber = Number(room.room_number);

  const roomTitle =
    room.room_name || room.room_type || 'Hotel Room';

  const price = Number(room.price_per_night || 0);

  const available = Number(room.available_rooms) > 0;

  const maxGuests =
    roomNumber >= 211 && roomNumber <= 215
      ? 2
      : roomNumber >= 216 && roomNumber <= 217
        ? 4
        : 2;

  const description =
    ROOM_DESCRIPTIONS[roomNumber] ||
    room.description ||
    `Explore ${roomTitle} at Hotel Green Garden, Tajpur Road, Ludhiana. Contact us for room details and availability.`;

  const images = useMemo(() => {
    const gallery = Array.isArray(room.gallery_images)
      ? room.gallery_images.filter(
          (image): image is string =>
            typeof image === 'string' &&
            image.trim().length > 0
        )
      : [];

    const allImages = [
      room.image_url,
      ...gallery,
    ].filter(
      (image): image is string =>
        typeof image === 'string' &&
        image.trim().length > 0
    );

    const uniqueImages = [...new Set(allImages)];

    return uniqueImages.length > 0
      ? uniqueImages
      : [FALLBACK_IMAGE];
  }, [room.image_url, room.gallery_images]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isZoomMode, setIsZoomMode] = useState(false);
  const [translate, setTranslate] = useState({
    x: 0,
    y: 0,
  });
  const [imageFailed, setImageFailed] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const resetZoom = () => {
    setZoom(1);
    setIsZoomMode(false);
    setTranslate({ x: 0, y: 0 });
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
    setImageFailed(false);
    resetZoom();
  };

  const nextImage = () => {
    goToImage((currentIndex + 1) % images.length);
  };

  const prevImage = () => {
    goToImage(
      (currentIndex - 1 + images.length) % images.length
    );
  };

  const zoomIn = () => {
    setIsZoomMode(true);
    setZoom((prev) => Math.min(prev + 0.5, 3));
  };

  const zoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(prev - 0.5, 1);

      if (next === 1) {
        setIsZoomMode(false);
        setTranslate({ x: 0, y: 0 });
      }

      return next;
    });
  };

  const toggleZoom = () => {
    if (zoom > 1) {
      resetZoom();
    } else {
      setIsZoomMode(true);
      setZoom(2);
    }
  };

  const handleTouchStart = (
    e: TouchEvent<HTMLDivElement>
  ) => {
    touchEndX.current = null;
    touchStartX.current =
      e.targetTouches[0]?.clientX ?? null;
  };

  const handleTouchMove = (
    e: TouchEvent<HTMLDivElement>
  ) => {
    touchEndX.current =
      e.targetTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchEndX.current === null
    ) {
      return;
    }

    const distance =
      touchStartX.current - touchEndX.current;

    if (distance > 50) {
      nextImage();
    } else if (distance < -50) {
      prevImage();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleMouseMove = (
    e: MouseEvent<HTMLDivElement>
  ) => {
    if (!isZoomMode || zoom <= 1) return;

    const rect = e.currentTarget.getBoundingClientRect();

    const x =
      ((e.clientX - rect.left) / rect.width - 0.5) * 60;

    const y =
      ((e.clientY - rect.top) / rect.height - 0.5) * 60;

    setTranslate({ x, y });
  };

  const handleImageError = (
    e: SyntheticEvent<HTMLImageElement>
  ) => {
    const image = e.currentTarget;

    if (image.dataset.fallback !== 'true') {
      image.dataset.fallback = 'true';
      image.src = FALLBACK_IMAGE;
    } else {
      setImageFailed(true);
    }
  };

  // Reset gallery whenever a different room is selected.
  useEffect(() => {
    setCurrentIndex(0);
    setImageFailed(false);
    resetZoom();
  }, [room.id]);

  // Keyboard navigation and Escape.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }

      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) =>
          (prev + 1) % images.length
        );
        setImageFailed(false);
        resetZoom();
      }

      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) =>
          (prev - 1 + images.length) % images.length
        );
        setImageFailed(false);
        resetZoom();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, images.length]);

  const roomImageAlt =
    `${roomTitle}, Room ${room.room_number || ''}, ` +
    `Hotel Green Garden, Tajpur Road, Ludhiana, Punjab`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-details-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b px-5 py-4 sm:px-6">
          <div>
            <h2
              id="room-details-title"
              className="text-xl font-bold text-gray-900 sm:text-2xl"
            >
              {roomTitle}
              {room.room_number
                ? ` - Room ${room.room_number}`
                : ''}
            </h2>

            <p className="text-sm text-gray-500">
              Hotel Green Garden, Tajpur Road, Ludhiana
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close room details"
            className="rounded-full p-2 transition hover:bg-gray-100"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-0 overflow-y-auto lg:grid-cols-2">

          {/* Image Gallery */}
          <div className="bg-black">
            <div
              className="relative h-[280px] select-none overflow-hidden bg-neutral-900 sm:h-[500px]"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseMove={handleMouseMove}
            >
              {imageFailed ? (
                <div className="flex h-full items-center justify-center px-6 text-center text-white">
                  Room image is temporarily unavailable.
                </div>
              ) : (
                <img
                  key={`${room.id}-${currentIndex}`}
                  src={images[currentIndex] || FALLBACK_IMAGE}
                  alt={roomImageAlt}
                  width={800}
                  height={600}
                  loading="eager"
                  decoding="async"
                  onError={handleImageError}
                  onClick={toggleZoom}
                  className={`h-full w-full object-cover transition-transform duration-300 ${
                    isZoomMode
                      ? 'cursor-zoom-out'
                      : 'cursor-zoom-in'
                  }`}
                  style={{
                    transform: `scale(${zoom}) translate(${translate.x}px, ${translate.y}px)`,
                  }}
                />
              )}

              {/* Previous / Next */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous room image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-900 shadow transition hover:bg-white"
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next room image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-900 shadow transition hover:bg-white"
                  >
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </>
              )}

              {/* Image Counter and Zoom */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="rounded-full bg-black/60 px-3 py-1 text-xs text-white">
                  {currentIndex + 1} / {images.length}
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={zoomOut}
                    aria-label="Zoom out"
                    className="rounded-full bg-white/90 p-2 text-gray-900 shadow"
                  >
                    <ZoomOut size={18} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={zoomIn}
                    aria-label="Zoom in"
                    className="rounded-full bg-white/90 p-2 text-gray-900 shadow"
                  >
                    <ZoomIn size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto bg-neutral-950 p-3">
                {images.map((img, index) => (
                  <button
                    key={`${img}-${index}`}
                    type="button"
                    onClick={() => goToImage(index)}
                    aria-label={`View ${roomTitle} image ${index + 1}`}
                    aria-current={
                      currentIndex === index ? 'true' : undefined
                    }
                    className={`h-16 w-24 flex-shrink-0 overflow-hidden rounded-lg border-2 ${
                      currentIndex === index
                        ? 'border-emerald-500'
                        : 'border-transparent opacity-80'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${roomImageAlt}, photograph ${index + 1}`}
                      width={96}
                      height={64}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        const image = e.currentTarget;

                        if (image.dataset.fallback !== 'true') {
                          image.dataset.fallback = 'true';
                          image.src = FALLBACK_IMAGE;
                        }
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Room Details */}
          <div className="overflow-y-auto p-5 sm:p-8">

            {/* Price */}
            <div className="mb-6">
              <p className="mb-2 text-sm font-medium text-gray-500">
                Room Price
              </p>

              <div className="mb-1 text-3xl font-bold text-emerald-700">
                ₹{price.toLocaleString('en-IN')}
              </div>

              <p className="text-sm text-gray-600">
                Per room per night
              </p>
            </div>

            {/* Capacity */}
            <div className="mb-6 flex items-center gap-2 text-gray-700">
              <Users size={18} aria-hidden="true" />
              <span>Up to {maxGuests} guests</span>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                About This Room
              </h3>

              <p className="leading-relaxed text-gray-600">
                {description}
              </p>
            </div>

            {/* Room Information */}
            <div className="mb-8">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Room Information
              </h3>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-gray-50 p-3">
                  {room.room_type || 'Hotel Room'}
                </div>

                <div className="rounded-lg bg-gray-50 p-3">
                  {room.room_number
                    ? `Room No. ${room.room_number}`
                    : 'Room accommodation'}
                </div>
              </div>
            </div>

            {/* Breakfast Information */}
            <div className="mb-6 rounded-lg border border-gray-200 bg-gray-50 p-4">
              <p className="text-sm leading-6 text-gray-700">
                <strong>Optional Breakfast:</strong>{' '}
                Available at an additional ₹200 per room per night.
              </p>

              <p className="mt-2 text-xs text-gray-600">
                Swimming pool access is available at an additional
                charge. Contact the hotel for details.
              </p>
            </div>

            {/* Availability */}
            {!available && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 font-medium text-red-700">
                Room availability is currently not confirmed.
                Please contact the hotel for confirmation.
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-gray-300 px-6 py-3 text-gray-700 transition hover:bg-gray-50"
              >
                Close
              </button>

              <button
                type="button"
                onClick={onBook}
                disabled={!available}
                className={`rounded-xl px-6 py-3 font-semibold transition ${
                  available
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                    : 'cursor-not-allowed bg-gray-300 text-gray-500'
                }`}
              >
                {available ? 'Book Now' : 'Check Availability'}
              </button>
            </div>

            <p className="mt-4 text-xs leading-5 text-gray-500">
              Hotel Green Garden, Opposite HDFC Bank,
              Tajpur Road, Bhamian Khurd, Ludhiana,
              Punjab 141015.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
