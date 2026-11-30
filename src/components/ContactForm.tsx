
import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = 'service_12y6xre';
const EMAILJS_TEMPLATE_ID = 'template_mz16rsu';
const EMAILJS_PUBLIC_KEY = 'bsmrGxOAEmpS7_WtU';

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current) return;

    setIsSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setSubmitSuccess(true);
        formRef.current?.reset();
      })
      .catch((error) => {
        console.error('Email sending error:', error);
        setSubmitError('Failed to send message. Please try again.');
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <header className="text-center mb-16">
          <p className="text-emerald-700 uppercase tracking-widest text-sm font-semibold mb-4">
            Hotel Green Garden, Ludhiana
          </p>

          <h1
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-5"
            style={{ fontFamily: "'Gilda Display', serif" }}
          >
            Contact Hotel Green Garden, Ludhiana
          </h1>

          <p
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
            style={{ fontFamily: "'Roboto', sans-serif", fontWeight: 300 }}
          >
            Looking for a hotel in Ludhiana? Contact Hotel Green Garden
            for room enquiries, restaurant information, banquet hall
            bookings and conference facilities on Tajpur Road.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">

          {/* Contact Information */}
          <section className="bg-white rounded-2xl shadow-xl p-7 md:p-8">
            <h2
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
              style={{ fontFamily: "'Gilda Display', serif" }}
            >
              Get in Touch with Our Hotel
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8">
              Contact our team for information about our 17 hotel rooms,
              luxury room options, garden view rooms, restaurant dining,
              banquet hall and conference facilities in Ludhiana.
            </p>

            <div className="space-y-7">

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-emerald-700" size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Hotel Address
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    Hotel Green Garden
                    <br />
                    Opp. HDFC Bank, Tajpur Road
                    <br />
                    Guru Ram Das Nagar, Bhamian Khurd
                    <br />
                    Ludhiana, Punjab, India
                  </p>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Hotel+Green+Garden+Opposite+HDFC+Bank+Tajpur+Road+Ludhiana"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-emerald-700 font-semibold mt-3 hover:text-emerald-900"
                  >
                    Get Directions on Google Maps →
                  </a>
                </div>
              </div>

              {/* Correct Phone Number */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-emerald-700" size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Phone Number
                  </h3>

                  <a
                    href="tel:+917814391779"
                    className="text-gray-600 hover:text-emerald-700 font-medium"
                  >
                    78143-91779
                  </a>

                  <p className="text-gray-500 text-sm mt-1">
                    Call for hotel room and booking enquiries.
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-emerald-700" size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Email Address
                  </h3>

                  <a
                    href="mailto:hotelgreengarden0112@gmail.com"
                    className="text-gray-600 hover:text-emerald-700 break-all"
                  >
                    hotelgreengarden0112@gmail.com
                  </a>
                </div>
              </div>

            </div>

            {/* Location Information */}
            <div className="mt-9 pt-7 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">
                Our Location in Ludhiana
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Hotel Green Garden is located opposite HDFC Bank
                on Tajpur Road, Ludhiana, Punjab. Contact us for
                directions, room reservations and hotel booking information.
              </p>
            </div>
          </section>

          {/* Contact Form */}
          <section className="bg-white rounded-2xl shadow-xl p-7 md:p-8">
            <h2
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
              style={{ fontFamily: "'Gilda Display', serif" }}
            >
              Send Us a Message
            </h2>

            <p className="text-gray-600 mb-7">
              Have a question about staying at Hotel Green Garden
              or booking our facilities? Send us your enquiry.
            </p>

            {submitSuccess && (
              <div
                role="status"
                className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg"
              >
                <p className="text-emerald-800 font-medium">
                  Thank you! Your message has been sent successfully.
                </p>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg"
              >
                <p className="text-red-800 font-medium">
                  {submitError}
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
      </div>
    </main>
  );
}
