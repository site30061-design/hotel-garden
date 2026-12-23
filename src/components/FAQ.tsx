
import { useState, useMemo } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Search,
  Mail,
  Phone,
  MessageCircle,
} from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'Where can I find a hotel near me in Ludhiana?',
    answer:
      'If you are looking for a hotel near you in Ludhiana, Hotel Green Garden is located opposite HDFC Bank on Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015. You can contact us to check room availability and directions.',
  },
  {
    question: 'Which are the best hotels in Ludhiana?',
    answer:
      'The best hotel depends on your location, budget and travel requirements. Hotel Green Garden in Ludhiana offers 17 rooms, a pure vegetarian restaurant, banquet hall, conference room, indoor parking and swimming pool access at an additional charge.',
  },
  {
    question: 'Is Hotel Green Garden a good option when searching for the best hotel around me?',
    answer:
      'Hotel Green Garden is an accommodation option on Tajpur Road, Bhamian Khurd, Ludhiana. Guests can explore Standard, Deluxe, Luxury Suite and Premium rooms, along with the hotel restaurant and event facilities. Contact us to confirm availability and suitability for your stay.',
  },
  {
    question: 'Which hotel is available on Tajpur Road, Ludhiana?',
    answer:
      'Hotel Green Garden is located on Tajpur Road, opposite HDFC Bank, near Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015. Call us to enquire about room availability and reservations.',
  },
  {
    question: 'Where is Hotel Green Garden located in Ludhiana?',
    answer:
      'Hotel Green Garden is located opposite HDFC Bank, Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015, India. Contact our team if you need directions or assistance reaching the hotel.',
  },
  {
    question: 'How many rooms does Hotel Green Garden have?',
    answer:
      'Hotel Green Garden offers 17 rooms, numbered 201 to 217, across Standard, Deluxe, Luxury Suite and Premium categories. Contact us to check room availability for your travel dates.',
  },
  {
    question: 'What are the room prices at Hotel Green Garden?',
    answer:
      'Our room rates per night are: Standard Room ₹1,500, Deluxe Room ₹1,700, Luxury Suite ₹2,500 and Premium Room ₹3,000. Rates and availability should be confirmed with the hotel for your selected dates.',
  },
  {
    question: 'Does Hotel Green Garden have a restaurant?',
    answer:
      'Yes, Hotel Green Garden has an in-house pure vegetarian restaurant. Please contact the hotel for current menu information, food options and restaurant details.',
  },
  {
    question: 'Does the hotel have a banquet hall in Ludhiana?',
    answer:
      'Yes, Hotel Green Garden has a banquet hall for weddings, receptions, ring ceremonies, birthdays and other celebrations. Contact our team to discuss event requirements, arrangements and availability.',
  },
  {
    question: 'Does Hotel Green Garden offer conference facilities?',
    answer:
      'Yes, Hotel Green Garden has a conference room for business meetings and professional gatherings. Contact us for information about availability and arrangements.',
  },
  {
    question: 'Does Hotel Green Garden have a swimming pool?',
    answer:
      'Yes, Hotel Green Garden has a swimming pool. Pool access is available at an additional charge. Please contact the hotel for current access details and applicable charges.',
  },
  {
    question: 'Are garden view rooms available?',
    answer:
      'Hotel Green Garden offers rooms with garden views. Please contact our team to enquire about the availability of a preferred room category for your dates.',
  },
  {
    question: 'What is the difference between Luxury Suite and Premium Room?',
    answer:
      'Hotel Green Garden offers Luxury Suites priced at ₹2,500 per night for up to 2 guests and Premium Rooms priced at ₹3,000 per night for up to 4 guests. Contact us to check availability and room details.',
  },
  {
    question: 'Is breakfast included in the room price?',
    answer:
      'Breakfast is optional and available at an additional charge of ₹200 per room per night. Please confirm your breakfast requirement while making your reservation.',
  },
  {
    question: 'How can I book a room at Hotel Green Garden?',
    answer:
      'You can enquire about room availability and reservations through the booking section of our website or contact Hotel Green Garden directly by calling +91 78143 91779 or emailing hotelgreengarden0112@gmail.com.',
  },
  {
    question: 'What documents are required at check-in?',
    answer:
      'Guests are required to present a valid government-approved identity document at check-in. Contact the hotel before arrival if you have questions about check-in requirements.',
  },
  {
    question: 'Can I book multiple rooms for my family or group?',
    answer:
      'Yes, you can contact Hotel Green Garden to enquire about multiple rooms for family stays and group visits. Reservations are subject to room availability.',
  },
  {
    question: 'Does Hotel Green Garden have parking facilities?',
    answer:
      'Yes, Hotel Green Garden provides indoor parking facilities for guests. Please contact the hotel if you need additional information about parking arrangements.',
  },
  {
    question: 'Can I organise wedding and family functions at the hotel?',
    answer:
      'Hotel Green Garden offers a banquet hall and lawn area for wedding-related functions, Haldi, Mehndi, receptions, birthdays and family celebrations. Contact our team to discuss your event requirements and availability.',
  },
  {
    question: 'How can I contact Hotel Green Garden?',
    answer:
      'Call Hotel Green Garden at +91 78143 91779 or email hotelgreengarden0112@gmail.com for room reservations, restaurant enquiries, banquet bookings and conference facilities.',
  },
];

const phoneNumber = '+917814391779';
const emailAddress = 'hotelgreengarden0112@gmail.com';

export default function FAQ() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFAQ = (question: string) => {
    setOpenQuestion((current) =>
      current === question ? null : question
    );
  };

  const filteredFAQs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return faqs;

    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // FAQ structured data for search engines.
  const faqSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    }),
    []
  );

  return (
    <section
      className="bg-gradient-to-br from-emerald-50 via-white to-green-50 py-20"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* FAQ INTRODUCTION */}
        <div className="text-center mb-12">
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Hotel in Ludhiana – Hotel Green Garden FAQs
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Looking for a hotel near you or exploring hotels in Ludhiana?
            Find answers about Hotel Green Garden's location on Tajpur Road,
            room prices, pure vegetarian restaurant, banquet hall,
            conference room, swimming pool, parking and reservations.
          </p>
        </div>

        {/* FAQ SEARCH */}
        <div className="mb-10">
          <div className="relative max-w-2xl mx-auto">
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
              size={24}
              aria-hidden="true"
            />

            <input
              type="search"
              aria-label="Search frequently asked questions"
              placeholder="Search your question..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenQuestion(null);
              }}
              className="w-full pl-16 pr-6 py-5 text-lg rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all shadow-lg"
            />
          </div>
        </div>

        {/* FAQ QUESTIONS */}
        <div className="space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => {
              const isOpen = openQuestion === faq.question;
              const answerId = `faq-answer-${index}`;

              return (
                <article
                  key={faq.question}
                  className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl border border-gray-100"
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => toggleFAQ(faq.question)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="w-full px-6 md:px-8 py-6 flex items-center justify-between text-left group"
                    >
                      <span className="text-base md:text-lg font-semibold text-gray-900 pr-4 group-hover:text-emerald-700 transition-colors">
                        {faq.question}
                      </span>

                      <span className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                        {isOpen ? (
                          <ChevronUp
                            className="text-emerald-600"
                            size={20}
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronDown
                            className="text-emerald-600"
                            size={20}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={answerId}
                      className="px-6 md:px-8 pb-6"
                    >
                      <div className="pt-4 border-t border-gray-100">
                        <p className="text-gray-700 leading-relaxed text-base mt-2">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl shadow-md">
              <MessageCircle
                className="mx-auto mb-4 text-gray-400"
                size={48}
                aria-hidden="true"
              />

              <p className="text-gray-600 text-lg">
                No questions found matching your search.
              </p>

              <p className="text-gray-500 mt-2">
                Try another keyword or contact Hotel Green Garden.
              </p>
            </div>
          )}
        </div>

        {/* CONTACT SECTION */}
        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-green-600 rounded-3xl shadow-2xl p-8 md:p-10 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Need More Information?
          </h3>

          <p className="text-emerald-50 text-lg mb-8 max-w-2xl mx-auto">
            Contact Hotel Green Garden for room reservations,
            restaurant enquiries, banquet bookings and conference
            facilities in Ludhiana.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${emailAddress}`}
              className="group bg-white text-emerald-700 px-7 py-4 rounded-xl hover:bg-emerald-50 transition-all font-semibold shadow-lg flex items-center gap-3"
            >
              <Mail
                className="group-hover:scale-110 transition-transform"
                size={20}
                aria-hidden="true"
              />
              Email Us
            </a>

            <a
              href={`tel:${phoneNumber}`}
              className="group bg-emerald-800 text-white px-7 py-4 rounded-xl hover:bg-emerald-900 transition-all font-semibold shadow-lg flex items-center gap-3"
            >
              <Phone
                className="group-hover:scale-110 transition-transform"
                size={20}
                aria-hidden="true"
              />
              Call Us
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
