
import {
  X,
  Calendar,
  Users,
  Bed,
  Wifi,
  Coffee,
  Car,
  Tv,
  Wind,
  Mail,
  Phone,
  User,
  MessageSquare
} from 'lucide-react';

import { useState, useEffect, useMemo } from 'react';
import { supabase } from '../lib/supabase';

// DATE HELPERS
const getLocalDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const addOneDay = (dateString: string): string => {
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + 1);
  return getLocalDate(date);
};

interface Amenity {
  name: string;
  price: number;
  included: boolean;
}

interface BookingModalProps {
  isOpen?: boolean;
  onClose: () => void;
  room: {
    id: number;
    name: string;
    image: string;
    description: string;
    basePrice: number;
    maxGuests: number;
    bookable?: boolean;
  };
  selectedAmenities?: Amenity[];
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

interface EmailFunctionResponse {
  success?: boolean;
  ownerEmailSent?: boolean;
  guestEmailSent?: boolean;
  bookingId?: number;
  message?: string;
  error?: string;
}

export default function BookingModal({
  isOpen = true,
  onClose,
  room,
  selectedAmenities = [],
  checkIn = '',
  checkOut = '',
  guests: initialGuests = 2
}: BookingModalProps) {

  const [bookingCheckIn, setBookingCheckIn] = useState(
    () => checkIn || getLocalDate(new Date())
  );

  const [bookingCheckOut, setBookingCheckOut] = useState(
    () => checkOut || addOneDay(checkIn || getLocalDate(new Date()))
  );

  const [bookingGuests, setBookingGuests] = useState(initialGuests);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // EMAIL RETRY STATES
  const [bookingId, setBookingId] = useState<number | null>(null);
  const [isRetryingEmail, setIsRetryingEmail] = useState(false);
  const [retryError, setRetryError] = useState<string | null>(null);

  const today = getLocalDate(new Date());

  // UPDATE DATES WHEN BOOKING MODAL OPENS OR PROPS CHANGE
  useEffect(() => {
    const newCheckIn = checkIn || getLocalDate(new Date());

    const newCheckOut =
      checkOut && checkOut > newCheckIn
        ? checkOut
        : addOneDay(newCheckIn);

    setBookingCheckIn(newCheckIn);
    setBookingCheckOut(newCheckOut);
    setBookingGuests(initialGuests);
  }, [checkIn, checkOut, initialGuests]);

  // CURRENCY FORMAT
  const formatCurrency = (
    value: number | undefined | null
  ): string => {
    if (value == null || !Number.isFinite(value)) return '₹0';

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // CALCULATE NIGHTS
  const nights = useMemo(() => {
    if (!bookingCheckIn || !bookingCheckOut) return 0;

    const start = new Date(`${bookingCheckIn}T12:00:00`);
    const end = new Date(`${bookingCheckOut}T12:00:00`);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;
    if (start >= end) return 0;

    const diffTime = end.getTime() - start.getTime();

    return Math.round(diffTime / (1000 * 60 * 60 * 24));
  }, [bookingCheckIn, bookingCheckOut]);

  // PRICE PER NIGHT
  const pricePerNight = useMemo(() => {
    const base = Number(room.basePrice) || 0;

    const amenitiesTotal = selectedAmenities.reduce(
      (sum, amenity) => sum + (Number(amenity.price) || 0),
      0
    );

    return base + amenitiesTotal;
  }, [room.basePrice, selectedAmenities]);

  // GRAND TOTAL
  const grandTotal = useMemo(() => {
    return Number(pricePerNight) * Number(nights) || 0;
  }, [pricePerNight, nights]);

  // FORM VALIDATION
  const isFormValid =
    customerName.trim() !== '' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim()) &&
    customerPhone.trim() !== '' &&
    bookingCheckIn !== '' &&
    bookingCheckOut !== '' &&
    bookingCheckIn >= today &&
    bookingCheckOut > bookingCheckIn &&
    nights > 0 &&
    bookingGuests >= 1 &&
    bookingGuests <= room.maxGuests &&
    Number.isFinite(grandTotal) &&
    grandTotal > 0;

  // GUEST COUNTER
  const incrementGuests = () => {
    if (bookingGuests < room.maxGuests) {
      setBookingGuests(prev => prev + 1);
    }
  };

  const decrementGuests = () => {
    if (bookingGuests > 1) {
      setBookingGuests(prev => prev - 1);
    }
  };

  // HANDLE CHECK-IN CHANGE
  const handleCheckInChange = (newDate: string) => {
    setBookingCheckIn(newDate);

    if (!bookingCheckOut || bookingCheckOut <= newDate) {
      setBookingCheckOut(addOneDay(newDate));
    }
  };

  // HANDLE CHECK-OUT CHANGE
  const handleCheckOutChange = (newDate: string) => {
    setBookingCheckOut(newDate);
  };

  // SEND OR RETRY BOOKING EMAILS
  const sendBookingEmails = async (
    existingBookingId: number
  ): Promise<EmailFunctionResponse> => {

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error('Supabase environment variables are missing.');
    }

    const response = await fetch(
      `${supabaseUrl}/functions/v1/resend-email`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${supabaseAnonKey}`,
          apikey: supabaseAnonKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          bookingId: existingBookingId
        })
      }
    );

    let result: EmailFunctionResponse | null = null;

    try {
      result = await response.json();
    } catch {
      throw new Error('Invalid email server response.');
    }

    if (!response.ok) {
      throw new Error(
        result?.error ||
        result?.message ||
        `Email request failed with status ${response.status}.`
      );
    }

    return result || {};
  };

  // RETRY FAILED EMAILS WITHOUT CREATING ANOTHER BOOKING
  const handleRetryEmails = async () => {
    if (!bookingId || isRetryingEmail || emailSent) return;

    try {
      setIsRetryingEmail(true);
      setRetryError(null);

      const result = await sendBookingEmails(bookingId);

      const bothEmailsSent =
        result.success === true &&
        result.ownerEmailSent === true &&
        result.guestEmailSent === true;

      if (!bothEmailsSent) {
        throw new Error(
          result.error ||
          result.message ||
          'One or more emails are still pending. Please try again shortly.'
        );
      }

      setEmailSent(true);
      setRetryError(null);

    } catch (error) {
      console.error('BOOKING EMAIL RETRY ERROR:', error);

      setRetryError(
        error instanceof Error
          ? error.message
          : 'Email retry failed. Please try again.'
      );

    } finally {
      setIsRetryingEmail(false);
    }
  };

  // BOOKING SUBMISSION
  const handleConfirmBooking = async () => {
    if (isSubmitting) return;

    try {
      if (room.bookable === false) {
        setSubmitError('This room is currently not available.');
        return;
      }

      if (!isFormValid) {
        setSubmitError('Please check your booking details and try again.');
        return;
      }

      setIsSubmitting(true);
      setSubmitError(null);

      // FIND THE EXACT ROOM USING ITS ROOM NUMBER.
      const { data: roomData, error: roomError } = await supabase
        .from('rooms')
        .select('id, room_number, room_type, price_per_night')
        .eq('room_number', String(room.id))
        .maybeSingle();

      if (roomError) {
        console.error('ROOM LOOKUP ERROR:', roomError);
        throw new Error(`Room lookup failed: ${roomError.message}`);
      }

      if (!roomData) {
        throw new Error(`Room ${room.id} was not found in the database.`);
      }

      // VERIFY DATABASE PRICE AGAINST WEBSITE PRICE.
      const databasePrice = Number(roomData.price_per_night);
      const websitePrice = Number(room.basePrice);

      if (
        !Number.isFinite(databasePrice) ||
        databasePrice <= 0 ||
        databasePrice !== websitePrice
      ) {
        throw new Error(
          'Room price has changed or does not match. Please contact the hotel before booking.'
        );
      }

      // CALCULATE TOTAL FROM VERIFIED DATABASE PRICE.
      const amenitiesTotal = selectedAmenities.reduce(
        (sum, amenity) => sum + (Number(amenity.price) || 0),
        0
      );

      const verifiedPricePerNight = databasePrice + amenitiesTotal;
      const verifiedGrandTotal = verifiedPricePerNight * nights;

      if (!Number.isFinite(verifiedGrandTotal) || verifiedGrandTotal <= 0) {
        throw new Error('Invalid booking amount. Please check your dates.');
      }

      // CREATE BOOKING THROUGH SECURE RPC.
      const { data: newBookingId, error: bookingError } = await supabase.rpc(
        'create_booking_and_get_id',
        {
          p_hotel_id: '418d39b5-659d-4f0b-be4a-062ec24e22d9',
          p_room_id: roomData.id,
          p_guest_name: customerName.trim(),
          p_guest_email: customerEmail.trim(),
          p_guest_phone: customerPhone.trim(),
          p_check_in: bookingCheckIn,
          p_check_out: bookingCheckOut,
          p_num_guests: bookingGuests,
          p_total_price: verifiedGrandTotal,
          p_special_requests: specialRequests.trim()
        }
      );

      if (bookingError) {
        console.error('BOOKING RPC ERROR:', {
          message: bookingError.message,
          code: bookingError.code,
          details: bookingError.details,
          hint: bookingError.hint
        });

        const diagnosticMessage = [
          bookingError.message,
          bookingError.code ? `Code: ${bookingError.code}` : '',
          bookingError.details ? `Details: ${bookingError.details}` : '',
          bookingError.hint ? `Hint: ${bookingError.hint}` : ''
        ].filter(Boolean).join(' | ');

        throw new Error(`Database booking error: ${diagnosticMessage}`);
      }

      if (!newBookingId) {
        throw new Error(
          'Booking ID was not returned. Please contact the hotel before trying again.'
        );
      }

      // BOOKING IS SAVED. RETAIN ID FOR FUTURE EMAIL RETRIES.
      const savedBookingId = Number(newBookingId);

      if (!Number.isSafeInteger(savedBookingId) || savedBookingId <= 0) {
        throw new Error(
          'Invalid booking ID returned. Please contact the hotel.'
        );
      }

      setBookingId(savedBookingId);

      // EMAIL FAILURE MUST NOT INSERT THE BOOKING AGAIN.
      let emailWasSent = false;

      try {
        const result = await sendBookingEmails(savedBookingId);

        emailWasSent =
          result.success === true &&
          result.ownerEmailSent === true &&
          result.guestEmailSent === true;

        if (!emailWasSent) {
          console.error('BOOKING EMAIL NOT SENT:', result);
        }

      } catch (emailError) {
        console.error('BOOKING EMAIL ERROR:', emailError);
        emailWasSent = false;
      }

      setEmailSent(emailWasSent);
      setSubmitSuccess(true);

    } catch (err: unknown) {
      console.error('BOOKING ERROR:', err);

      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  // CLOSE MODAL
  if (!isOpen) return null;

  // BOOKING SUCCESS SCREEN
  if (submitSuccess) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-50 to-emerald-100 z-50 flex items-center justify-center overflow-y-auto p-4">
        <div className="text-center px-4 max-w-md w-full">

          <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h2
            className="text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "'Gilda Display', serif" }}
          >
            Booking Request Received!
          </h2>

          <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
            <p
              className="text-gray-700 mb-3"
              style={{ fontFamily: "'Roboto', sans-serif" }}
            >
              Thank you for your booking request,{' '}
              <span className="font-semibold text-emerald-600">
                {customerName}
              </span>
            </p>

            <div className="border-t border-gray-200 pt-4 mt-4 space-y-2 text-sm text-gray-600">
              <p><strong>Booking ID:</strong> {bookingId}</p>

              <p><strong>Room:</strong> {room.name}</p>

              <p>
                <strong>Check-in:</strong>{' '}
                {new Date(`${bookingCheckIn}T12:00:00`).toLocaleDateString('en-IN', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>

              <p>
                <strong>Check-out:</strong>{' '}
                {new Date(`${bookingCheckOut}T12:00:00`).toLocaleDateString('en-IN', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>

              <p><strong>Guests:</strong> {bookingGuests}</p>
              <p><strong>Nights:</strong> {nights}</p>

              <p>
                <strong>Total Amount:</strong> {formatCurrency(grandTotal)}
              </p>

              <p className="text-xs text-amber-700 pt-2">
                Your booking request is pending hotel confirmation.
              </p>
            </div>
          </div>

          {emailSent ? (
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <p
                className="text-emerald-700 text-sm font-medium"
                style={{ fontFamily: "'Roboto', sans-serif" }}
              >
                <span className="inline-flex items-center gap-2">
                  <span>✓</span>
                  Both booking emails have been sent successfully.
                </span>
              </p>

              <p className="text-gray-500 text-xs mt-2">
                Please also check your inbox and spam folder.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <p
                className="text-amber-800 text-sm"
                style={{ fontFamily: "'Roboto', sans-serif" }}
              >
                Your booking request has been saved, but one or more automatic
                emails could not be sent. You can retry below without submitting
                another booking.
              </p>

              {retryError && (
                <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-left">
                  <p className="text-red-700 text-xs break-words">
                    {retryError}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={handleRetryEmails}
                disabled={isRetryingEmail || !bookingId}
                className="w-full mt-4 px-6 py-3 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all"
              >
                {isRetryingEmail
                  ? 'Retrying Emails...'
                  : 'Retry Failed Emails'}
              </button>

              <p className="text-gray-500 text-xs mt-3">
                Your existing booking will be used. No duplicate booking will be created.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-6 px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-medium"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">

      <button
        type="button"
        onClick={onClose}
        className="fixed top-6 right-6 text-gray-700 hover:text-gray-900 transition-colors z-20 bg-white rounded-full p-2 shadow-lg"
        aria-label="Close booking form"
      >
        <X size={24} />
      </button>

      {/* ROOM HERO */}
      <div className="relative h-[60vh] min-h-[500px]">
        <img
          src={room.image}
          alt={room.name}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

        <div className="absolute bottom-0 left-0 right-0 px-8 pb-12 text-white">
          <div className="max-w-7xl mx-auto">

            <h1 className="text-5xl md:text-6xl font-serif mb-4">
              {room.name}
            </h1>

            <div className="flex flex-wrap items-center gap-8 text-sm uppercase tracking-widest">

              <div className="flex items-center gap-2">
                <Users size={18} />
                <span>{room.maxGuests} Guests</span>
              </div>

              <div className="flex items-center gap-2">
                <Bed size={18} />
                <span>Room {room.id}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold">
                  {formatCurrency(pricePerNight)}
                </span>
                <span className="text-base">/ Per Night</span>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

          {/* ROOM INFORMATION */}
          <div className="lg:col-span-2">

            <section className="mb-12">
              <h2 className="text-3xl font-serif mb-6 text-gray-900">
                Description
              </h2>

              <p className="text-gray-700 leading-relaxed mb-4">
                {room.description}
              </p>

              <p className="text-gray-700 leading-relaxed">
                Enjoy a comfortable stay at Hotel Green Garden, Ludhiana.
                Our team is available to assist guests during their stay.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-serif mb-6 text-gray-900">
                Room Services
              </h2>

              <div className="grid grid-cols-2 gap-4">

                <div className="flex items-center gap-3 text-gray-700">
                  <Tv size={20} className="text-gray-500" />
                  <span>Television</span>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Wifi size={20} className="text-gray-500" />
                  <span>Wifi</span>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Wind size={20} className="text-gray-500" />
                  <span>No Smoking</span>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Car size={20} className="text-gray-500" />
                  <span>Car Booking</span>
                </div>

              </div>
            </section>

            <section>
              <h2 className="text-3xl font-serif mb-4 text-gray-900">
                Booking Details
              </h2>

              <div className="space-y-3 text-sm text-gray-700">

                <div className="flex items-start gap-3">
                  <Coffee size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
                  <span>
                    Breakfast is optional and costs ₹200 per room, per night.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
                  <span>
                    Select your check-in and check-out dates in the booking form.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <Users size={18} className="text-gray-500 mt-0.5 flex-shrink-0" />
                  <span>
                    Guest limit depends on the selected room category.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-gray-500 mt-0.5 flex-shrink-0">₹</span>
                  <span>Taxes as applicable.</span>
                </div>

              </div>
            </section>

          </div>

          {/* BOOKING FORM */}
          <div className="lg:col-span-1">

            <div className="bg-neutral-900 text-white p-6 sm:p-8 lg:sticky lg:top-6 w-full lg:max-w-md max-h-screen overflow-y-auto rounded-lg">

              <h3 className="text-2xl font-serif mb-8 text-center uppercase tracking-wider">
                Complete Your Booking
              </h3>

              {/* CHECK-IN AND CHECK-OUT */}
              <div className="space-y-5 mb-6 relative z-10">

                <div>
                  <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">
                    Check-In Date
                  </label>

                  <input
                    type="date"
                    value={bookingCheckIn}
                    min={today}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">
                    Check-Out Date
                  </label>

                  <input
                    type="date"
                    value={bookingCheckOut}
                    min={bookingCheckIn ? addOneDay(bookingCheckIn) : addOneDay(today)}
                    onChange={(e) => handleCheckOutChange(e.target.value)}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  />
                </div>

              </div>

              {/* DURATION */}
              {bookingCheckIn && bookingCheckOut && nights > 0 && (
                <div className="mb-6 p-4 bg-neutral-800 rounded-lg border border-neutral-700">
                  <div className="flex items-center justify-center relative text-sm">
                    <span className="absolute left-0 text-gray-400">Duration</span>
                    <span className="text-white font-semibold">
                      {nights} night{nights !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
              )}

              {/* GUEST COUNTER */}
              <div className="mb-8">
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">
                  Number of Guests
                </label>

                <div className="flex items-center justify-between bg-neutral-800 border border-neutral-700 rounded-lg px-6 py-4">
                  <button
                    type="button"
                    onClick={decrementGuests}
                    disabled={bookingGuests <= 1}
                    className="text-2xl text-white hover:text-emerald-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    −
                  </button>

                  <div className="flex items-center gap-3 text-white">
                    <Users size={20} />
                    <span className="font-bold text-2xl">
                      {bookingGuests}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={incrementGuests}
                    disabled={bookingGuests >= room.maxGuests}
                    className="text-2xl text-white hover:text-emerald-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* AMENITIES */}
              {selectedAmenities.length > 0 && (
                <div className="mb-8 pb-8 border-b border-neutral-800">
                  <h4 className="text-xs text-gray-400 uppercase tracking-wider mb-4">
                    Optional Services
                  </h4>

                  <div className="space-y-2">
                    {selectedAmenities.map((amenity, index) => (
                      <div
                        key={`${amenity.name}-${index}`}
                        className="flex items-center justify-between gap-2 text-sm text-gray-300"
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                          {amenity.name}
                        </span>
                        <span>
                          {formatCurrency(amenity.price)} / night
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PRICE DETAILS */}
              {nights > 0 && (
                <div className="space-y-4 mb-8 pb-8 border-b border-neutral-800">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Room Rate</span>
                    <span className="text-white">
                      {formatCurrency(Number(room.basePrice))} / night
                    </span>
                  </div>

                  {selectedAmenities.some(a => a.price > 0) && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Breakfast / Extras</span>
                      <span>
                        {formatCurrency(
                          selectedAmenities.reduce(
                            (sum, a) => sum + Number(a.price || 0),
                            0
                          )
                        )} / night
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-sm pt-2 border-t border-neutral-700">
                    <span className="text-gray-400">Price per Night</span>
                    <span className="text-white font-semibold">
                      {formatCurrency(pricePerNight)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">
                      {nights} night{nights !== 1 ? 's' : ''}
                    </span>
                    <span className="text-white font-semibold">
                      {formatCurrency(grandTotal)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-neutral-800">
                    <span className="text-lg font-serif uppercase tracking-wider">
                      Total Amount
                    </span>
                    <span className="text-3xl font-bold text-emerald-400">
                      {formatCurrency(grandTotal)}
                    </span>
                  </div>
                </div>
              )}

              {/* GUEST INFORMATION */}
              <div className="space-y-5 mb-6">
                <h4 className="text-xs text-gray-400 uppercase tracking-wider mb-4">
                  Guest Information
                </h4>

                <div>
                  <label className="block text-xs text-gray-400 mb-2">
                    Full Name *
                  </label>

                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    />

                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full min-w-0 bg-neutral-800 border border-neutral-700 rounded-lg pl-9 pr-3 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-2">
                    Email Address *
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    />

                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full min-w-0 bg-neutral-800 border border-neutral-700 rounded-lg pl-9 pr-3 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-2">
                    Phone Number *
                  </label>

                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    />

                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full min-w-0 bg-neutral-800 border border-neutral-700 rounded-lg pl-9 pr-3 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-2">
                    Special Requests (Optional)
                  </label>

                  <div className="relative">
                    <MessageSquare
                      size={18}
                      className="absolute left-3 top-3 text-gray-500 pointer-events-none"
                    />

                    <textarea
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Any special requirements..."
                      rows={3}
                      className="w-full min-w-0 bg-neutral-800 border border-neutral-700 rounded-lg pl-9 pr-3 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* ERROR MESSAGE */}
              {submitError && (
                <div className="mb-6 p-4 bg-red-900/30 border border-red-700/50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>

                    <div>
                      <h4 className="text-red-300 font-semibold text-sm mb-1">
                        Booking Failed
                      </h4>

                      <p className="text-red-200 text-xs leading-relaxed break-words">
                        {submitError}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* CONFIRM BOOKING BUTTON */}
              <button
                type="button"
                onClick={handleConfirmBooking}
                disabled={!isFormValid || isSubmitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 font-semibold uppercase tracking-widest transition-all text-sm rounded-lg"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />

                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l-2.647z"
                      />
                    </svg>

                    Processing Booking...
                  </span>
                ) : (
                  'Submit Booking Request'
                )}
              </button>

              {!isFormValid && !submitError && (
                <p className="text-center text-xs text-gray-400 mt-3">
                  Please fill in all required fields to submit your booking request.
                </p>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
