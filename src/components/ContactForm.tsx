import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Navigation,
} from 'lucide-react';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = 'service_12y6xre';
const EMAILJS_TEMPLATE_ID = 'template_mz16rsu';
const EMAILJS_PUBLIC_KEY = 'bsmrGxOAEmpS7_WtU';

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    try {
      const response = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      console.log('EmailJS Success:', response.status, response.text);

      setSubmitSuccess(true);
      formRef.current.reset();
    } catch (error: unknown) {
      console.error('EmailJS Error Details:', error);

      let errorMessage = 'Unknown error. Please try again later.';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'object' && error !== null) {
        const emailError = error as {
          text?: string;
          message?: string;
          status?: number;
        };

        errorMessage =
          emailError.text ||
          emailError.message ||
          `EmailJS request failed. Status: ${emailError.status || 'Unknown'}`;
      }

      setSubmitError(
        `Your message could not be sent. Error: ${errorMessage}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const mapsSearchUrl =
    'https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Opposite+HDFC+Bank+Tajpur+Road+Bhamian+Khurd+Ludhiana+Punjab+141015';

  const mapsDirectionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=Hotel+Green+Garden%2C+Opp.+HDFC+Bank%2C+Tajpur+Road%2C+Bhamian+Khurd%2C+Ludhiana%2C+Punjab+141015';

  const mapEmbedUrl =
    'https://maps.google.com/maps?q=Hotel%20Green%20Garden%2C%20Opposite%20HDFC%20Bank%2C%20Tajpur%20Road%2C%20Bhamian%20Khurd%2C%20Ludhiana%2C%20Punjab%20141015&t=&z=15&ie=UTF8&iwloc=&output=embed';

  const whatsappMessage =
    'Hello Hotel Green Garden! I would like to enquire about room availability, bookings and hotel facilities. Please share the details.';

  const whatsappUrl =
    `https://wa.me/917814391779?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* PAGE INTRODUCTION */}
        <header className="text-center mb-14 md:mb-16">
          <p className="text-emerald-700 uppercase tracking-widest text-sm font-semibold mb-4">
            Hotel Green Garden | Ludhiana, Punjab
          </p>

          <h1
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-5"
            style={{ fontFamily: "'Gilda Display', serif" }}
          >
            Contact Hotel Green Garden, Ludhiana
          </h1>

          <p
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Roboto', sans-serif", fontWeight: 300 }}
          >
            Get in touch with Hotel Green Garden on Tajpur Road, Ludhiana,
            for hotel room enquiries, direct booking information, restaurant
            dining, banquet hall reservations and conference facilities.
            Our team is available to help with your enquiries.
          </p>
        </header>

        {/* CONTACT INFORMATION AND FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* CONTACT DETAILS */}
          <section
            className="bg-white rounded-2xl shadow-xl p-7 md:p-8"
            aria-labelledby="contact-details-heading"
          >
            <h2
              id="contact-details-heading"
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: "'Gilda Display', serif" }}
            >
              Get in Touch with Hotel Green Garden
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8">
              Contact our hotel team for information about our 17 rooms,
              Standard, Deluxe, Luxury Suite and Premium Room categories,
              in-house restaurant, banquet hall, conference room and
              other hotel facilities in Ludhiana.
            </p>

            <div className="space-y-8">

              {/* ADDRESS */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-emerald-700" size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Hotel Address in Ludhiana
                  </h3>

                  <address className="text-gray-600 leading-relaxed not-italic">
                    <strong>Hotel Green Garden</strong>
                    <br />
                    Opp. HDFC Bank, Tajpur Road
                    <br />
                    Guru Ram Das Nagar, Bhamian Khurd
                    <br />
                    Ludhiana, Punjab, India - 141015
                  </address>

                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-emerald-700 font-semibold mt-3 hover:text-emerald-900"
                    aria-label="Get directions to Hotel Green Garden in Ludhiana on Google Maps"
                  >
                    <Navigation size={17} />
                    Get Directions on Google Maps
                  </a>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-emerald-700" size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Call Hotel Green Garden
                  </h3>

                  <a
                    href="tel:+917814391779"
                    className="text-gray-600 hover:text-emerald-700 font-semibold"
                  >
                    78143-91779
                  </a>

                  <p className="text-gray-500 text-sm mt-1">
                    Call us for room availability, booking enquiries
                    and hotel information.
                  </p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-emerald-700" size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Email Hotel Green Garden
                  </h3>

                  <a
                    href="mailto:hotelgreengarden0112@gmail.com"
                    className="text-gray-600 hover:text-emerald-700 break-all"
                  >
                    hotelgreengarden0112@gmail.com
                  </a>

                  <p className="text-gray-500 text-sm mt-1">
                    Send us your questions and booking enquiries by email.
                  </p>
                </div>
              </div>

              {/* WHATSAPP */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="text-emerald-700" size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    WhatsApp Enquiries
                  </h3>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-semibold hover:text-emerald-900"
                  >
                    Chat with us on WhatsApp →
                  </a>

                  <p className="text-gray-500 text-sm mt-1">
                    Message us for hotel room and facility enquiries.
                  </p>
                </div>
              </div>
            </div>

            {/* LOCATION INFORMATION */}
            <div className="mt-9 pt-7 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">
                Find Our Hotel on Tajpur Road, Ludhiana
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Hotel Green Garden is located opposite HDFC Bank on
                Tajpur Road, in Guru Ram Das Nagar, Bhamian Khurd,
                Ludhiana, Punjab. Use the Google Maps directions link
                above to locate the hotel.
              </p>
            </div>
          </section>

          {/* CONTACT FORM */}
          <section
            className="bg-white rounded-2xl shadow-xl p-7 md:p-8"
            aria-labelledby="contact-form-heading"
          >
            <h2
              id="contact-form-heading"
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
              style={{ fontFamily: "'Gilda Display', serif" }}
            >
              Send an Enquiry to Our Hotel
            </h2>

            <p className="text-gray-600 mb-7 leading-relaxed">
              Have a question about room bookings, restaurant information,
              banquet reservations or conference facilities at Hotel Green
              Garden, Ludhiana? Fill in the form below and send us your message.
            </p>

            {submitSuccess && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg"
              >
                <p className="text-emerald-800 font-medium">
                  Thank you! Your message has been sent successfully.
                  Our team will get back to you.
                </p>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                aria-live="assertive"
                className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg"
              >
                <p className="text-red-800 font-medium break-words">
                  {submitError}
                </p>
                <p className="text-red-700 text-sm mt-2">
                  You can also contact us directly at 78143-91779
                  or through WhatsApp.
                </p>
              </div>
            )}

            <form
              ref={formRef}
              onSubmit={sendEmail}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Full Name *
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Address *
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  required
                  maxLength={150}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone Number *
                </label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  autoComplete="tel"
                  required
                  maxLength={20}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Your Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={2000}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
                  placeholder="Write your hotel booking or other enquiry..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-4 rounded-lg hover:from-emerald-700 hover:to-emerald-800 transition-all shadow-lg hover:shadow-xl font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </section>
        </div>

        {/* GOOGLE MAP SECTION */}
        <section
          className="mt-14 md:mt-16 bg-white rounded-2xl shadow-xl overflow-hidden"
          aria-labelledby="hotel-map-heading"
        >
          <div className="p-7 md:p-9 text-center">
            <p className="text-emerald-700 uppercase tracking-widest text-sm font-semibold mb-3">
              Our Location
            </p>

            <h2
              id="hotel-map-heading"
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
              style={{ fontFamily: "'Gilda Display', serif" }}
            >
              Find Hotel Green Garden on Google Maps
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Visit Hotel Green Garden on Tajpur Road, opposite HDFC Bank,
              Bhamian Khurd, Ludhiana, Punjab 141015.
              Use the map below to view our location.
            </p>
          </div>

          <div className="w-full h-[320px] sm:h-[400px] md:h-[450px]">
            <iframe
              src={mapEmbedUrl}
              title="Google Map showing Hotel Green Garden, Tajpur Road, Ludhiana"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="p-6 md:p-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-emerald-700 text-white px-7 py-3 rounded-lg font-semibold hover:bg-emerald-800 transition-all"
            >
              <Navigation size={19} />
              Get Directions
            </a>

            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border border-emerald-700 text-emerald-800 px-7 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-all"
            >
              <MapPin size={19} />
              View on Google Maps
            </a>
          </div>
        </section>

        {/* INTERNAL NAVIGATION LINKS */}
        <section
          className="mt-14 md:mt-16 bg-white rounded-2xl shadow-lg p-7 md:p-9"
          aria-labelledby="explore-hotel-heading"
        >
          <h2
            id="explore-hotel-heading"
            className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 text-center"
            style={{ fontFamily: "'Gilda Display', serif" }}
          >
            Explore Hotel Green Garden, Ludhiana
          </h2>

          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-8 leading-relaxed">
            Learn more about our accommodation and facilities before
            contacting us. Visit the following pages for additional
            information about Hotel Green Garden.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            <a
              href="/rooms/"
              className="rounded-xl border border-gray-200 p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Hotel Rooms in Ludhiana
              </h3>
              <p className="text-sm text-gray-600">
                Explore our room categories and booking information.
              </p>
            </a>

            <a
              href="/facilities/"
              className="rounded-xl border border-gray-200 p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Hotel Facilities
              </h3>
              <p className="text-sm text-gray-600">
                Discover the restaurant, pool area and hotel facilities.
              </p>
            </a>

            <a
              href="/banquet-hall-ludhiana/"
              className="rounded-xl border border-gray-200 p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Banquet Hall in Ludhiana
              </h3>
              <p className="text-sm text-gray-600">
                Enquire about banquet hall bookings and celebrations.
              </p>
            </a>

            <a
              href="/conference-room-ludhiana/"
              className="rounded-xl border border-gray-200 p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Conference Room
              </h3>
              <p className="text-sm text-gray-600">
                Find information about meetings and conference facilities.
              </p>
            </a>

            <a
              href="/wedding-and-events/"
              className="rounded-xl border border-gray-200 p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Weddings and Events
              </h3>
              <p className="text-sm text-gray-600">
                Enquire about weddings and family celebrations.
              </p>
            </a>

            <a
              href="/"
              className="rounded-xl border border-gray-200 p-5 hover:border-emerald-500 hover:bg-emerald-50 transition-all"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                Hotel Green Garden Homepage
              </h3>
              <p className="text-sm text-gray-600">
                Return to our hotel homepage.
              </p>
            </a>

          </div>
        </section>

        {/* FINAL CONTACT CTA */}
        <section className="text-center mt-12">
          <h2
            className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "'Gilda Display', serif" }}
          >
            Looking for a Hotel in Ludhiana?
          </h2>

          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Contact Hotel Green Garden on Tajpur Road for room,
            restaurant and event facility enquiries.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+917814391779"
              className="inline-flex items-center justify-center gap-2 bg-emerald-700 text-white px-7 py-3 rounded-lg font-semibold hover:bg-emerald-800 transition-all"
            >
              <Phone size={18} />
              Call 78143-91779
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-7 py-3 rounded-lg font-semibold hover:bg-[#1ebe5d] transition-all"
            >
              <MessageCircle size={18} />
              WhatsApp Enquiry
            </a>
          </div>
        </section>

      </div>
    </main>
  );
}
