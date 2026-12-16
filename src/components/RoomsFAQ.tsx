
import { useState } from 'react';

const faqs = [
  {
    question: 'What are the room prices at Hotel Green Garden, Ludhiana?',
    answer:
      'Room prices at Hotel Green Garden start at ₹1,500 per night for Standard Rooms, ₹1,700 for Deluxe Rooms, ₹2,500 for Luxury Suites and ₹3,000 for Premium Rooms. Final availability and booking details are confirmed by the hotel.'
  },
  {
    question: 'Where is Hotel Green Garden located in Ludhiana?',
    answer:
      'Hotel Green Garden is located opposite HDFC Bank on Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015.'
  },
  {
    question: 'How many rooms are available at Hotel Green Garden?',
    answer:
      'Hotel Green Garden has 17 rooms, numbered 201 to 217. The available categories are Standard, Deluxe, Luxury Suite and Premium Rooms.'
  },
  {
    question: 'Is breakfast included in the room price?',
    answer:
      'Breakfast is optional and is available at an additional charge of ₹200 per room, per night.'
  },
  {
    question: 'How many guests can stay in a Premium Room?',
    answer:
      'Premium Rooms 216 and 217 can accommodate up to 4 guests, subject to confirmation of booking details by the hotel.'
  },
  {
    question: 'How many guests can stay in a Luxury Suite?',
    answer:
      'Luxury Suites numbered 211 to 215 have a maximum occupancy of 2 guests.'
  },
  {
    question: 'How can I book a room at Hotel Green Garden?',
    answer:
      'You can submit a booking request through the Rooms page on hotelgreengarden.in or contact the hotel directly at 78143-91779 to enquire about room availability and booking details.'
  },
  {
    question: 'Is swimming pool access included in the room price?',
    answer:
      'Swimming pool access is available at an additional charge. Please contact Hotel Green Garden to confirm the applicable charges and access details.'
  }
];

export default function RoomsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <section
      className="bg-[#F5F1E8] px-4 py-16"
      aria-labelledby="rooms-faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema)
        }}
      />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-[#A17A38] uppercase tracking-[0.2em] text-xs font-bold mb-3">
            Helpful Information
          </p>

          <h2
            id="rooms-faq-heading"
            className="text-2xl md:text-4xl font-serif font-bold text-[#173B2D]"
          >
            Frequently Asked Questions About Hotel Rooms
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
            Find answers about room prices, accommodation categories,
            breakfast, guest capacity and booking at Hotel Green Garden,
            Tajpur Road, Ludhiana.
          </p>

          <div className="w-20 h-1 bg-[#C5A15D] mx-auto mt-6 rounded-full" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                key={faq.question}
                className="bg-white border border-[#E3D7C0] rounded-xl shadow-sm overflow-hidden"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`rooms-faq-answer-${index}`}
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
                    id={`rooms-faq-answer-${index}`}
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
            Need more information about room availability or bookings?
          </p>

          <a
            href="tel:7814391779"
            className="inline-flex items-center justify-center bg-[#173B2D] text-white font-semibold px-7 py-3 rounded-full hover:bg-[#245640] transition-colors"
          >
            Call Hotel: 78143-91779
          </a>
        </div>
      </div>
    </section>
  );
}
