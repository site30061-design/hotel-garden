
import { useState } from 'react';

const faqs = [
  {
    question: 'What are the room prices at Hotel Green Garden in Ludhiana?',
    answer:
      'Hotel Green Garden offers Standard Rooms at ₹1,500 per night, Deluxe Rooms at ₹1,700 per night, Luxury Suites at ₹2,500 per night and Premium Rooms at ₹3,000 per night. Prices are per room, per night. Please contact the hotel to confirm availability and booking details.'
  },
  {
    question: 'Where is Hotel Green Garden located in Ludhiana?',
    answer:
      'Hotel Green Garden is opposite HDFC Bank on Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015.'
  },
  {
    question: 'How many rooms does Hotel Green Garden have?',
    answer:
      'Hotel Green Garden has 17 rooms, numbered 201 to 217. Guests can choose from four categories: Standard, Deluxe, Luxury Suite and Premium Rooms.'
  },
  {
    question: 'What types of rooms are available at Hotel Green Garden?',
    answer:
      'The hotel offers Standard Rooms (201–204), Deluxe Rooms (205–210), Luxury Suites (211–215) and Premium Rooms (216–217). You can explore the room photographs, prices and details on this page.'
  },
  {
    question: 'Is breakfast included in the hotel room price?',
    answer:
      'Breakfast is optional and is not included in the room price. It is available at an additional charge of ₹200 per room, per night.'
  },
  {
    question: 'How many guests can stay in a Premium Room?',
    answer:
      'Premium Rooms 216 and 217 have a maximum capacity of 4 guests. Please confirm the guest details with the hotel when making your booking request.'
  },
  {
    question: 'What is the maximum occupancy of a Luxury Suite?',
    answer:
      'Luxury Suites 211 to 215 have a maximum occupancy of 2 guests.'
  },
  {
    question: 'How can I book a room at Hotel Green Garden?',
    answer:
      'You can submit a booking request through the Rooms page at hotelgreengarden.in or call 78143-91779. The hotel will confirm room availability and booking details.'
  },
  {
    question: 'Is swimming pool access included in the room price?',
    answer:
      'Swimming pool access is available at an additional charge and is not included in the room price. Contact the hotel to confirm the applicable charges and access details.'
  }
];

export default function RoomsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="bg-[#F5F1E8] px-4 py-16"
      aria-labelledby="rooms-faq-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-[#A17A38] uppercase tracking-[0.2em] text-xs font-bold mb-3">
            Helpful Information
          </p>

          <h2
            id="rooms-faq-heading"
            className="text-2xl md:text-4xl font-serif font-bold text-[#173B2D]"
          >
            Hotel Green Garden – Room Booking FAQs
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
            Have questions about hotel room prices, room categories,
            guest capacity, breakfast or bookings? Find useful information
            about staying at Hotel Green Garden, Tajpur Road, Ludhiana.
          </p>

          <div className="w-20 h-1 bg-[#C5A15D] mx-auto mt-6 rounded-full" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `rooms-faq-answer-${index}`;

            return (
              <article
                key={faq.question}
                className="bg-white border border-[#E3D7C0] rounded-xl shadow-sm overflow-hidden"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    className="w-full flex items-center justify-between gap-4 text-left px-5 py-5 text-[#173B2D] font-semibold hover:bg-[#FAF8F2] transition-colors"
                  >
                    <span>{faq.question}</span>

                    <span
                      className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-lg ${
                        isOpen
                          ? 'bg-[#173B2D] text-[#D8B66A]'
                          : 'bg-[#F5F1E8] text-[#173B2D]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={answerId}
                    className="px-5 pb-5 text-sm md:text-base text-gray-600 leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="text-center mt-9">
          <p className="text-gray-600 text-sm mb-4">
            Need help with room availability or booking?
          </p>

          <a
            href="tel:+917814391779"
            aria-label="Call Hotel Green Garden at 78143 91779"
            className="inline-flex items-center justify-center bg-[#173B2D] text-white font-semibold px-7 py-3 rounded-full hover:bg-[#245640] transition-colors"
          >
            Call Hotel: 78143-91779
          </a>
        </div>
      </div>
    </section>
  );
}
