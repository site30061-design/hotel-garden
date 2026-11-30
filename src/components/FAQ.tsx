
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
  featured?: boolean;
}

const faqs: FAQItem[] = [
  {
    question: 'Where is Hotel Green Garden located in Ludhiana?',
    answer:
      'Hotel Green Garden is located on Tajpur Road, opposite HDFC Bank, Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab, India. Contact our team if you need directions or assistance reaching the hotel.',
    featured: true,
  },
  {
    question: 'How many rooms does Hotel Green Garden have?',
    answer:
      'Hotel Green Garden offers 17 rooms in Ludhiana, including comfortable room options, luxury rooms and garden view rooms. Please contact us to check room availability and current rates for your dates.',
    featured: true,
  },
  {
    question: 'Does Hotel Green Garden have a restaurant?',
    answer:
      'Yes, Hotel Green Garden has an in-house restaurant where guests can enjoy food during their visit. Contact the hotel for current menu details and restaurant information.',
    featured: true,
  },
  {
    question: 'Does the hotel have a banquet hall in Ludhiana?',
    answer:
      'Yes, Hotel Green Garden has a banquet hall for celebrations and gatherings. Contact our team to discuss your event requirements, arrangements and availability.',
    featured: true,
  },
  {
    question: 'Does Hotel Green Garden offer conference facilities?',
    answer:
      'Yes, Hotel Green Garden has a conference room for business meetings and professional gatherings. Please contact us for details about availability and arrangements.',
    featured: true,
  },
  {
    question: 'Does Hotel Green Garden have a swimming pool?',
    answer:
      'Hotel Green Garden has a pool area. Pool access is available at an additional charge. Please contact the hotel for current access details and applicable charges.',
  },
  {
    question: 'Are garden view and luxury rooms available?',
    answer:
      'Yes, Hotel Green Garden offers luxury room options and garden view rooms. Room availability and prices may vary depending on your selected dates. Contact us to enquire about your preferred room.',
  },
  {
    question: 'How can I book a room at Hotel Green Garden?',
    answer:
      'You can enquire about room availability and reservations through our website or contact Hotel Green Garden directly by phone or email. Our team can help you with room options and booking details.',
  },
  {
    question: 'What is the check-in process?',
    answer:
      'Guests are required to present a valid government-approved identity document at check-in. For check-in timing and other arrival-related information, please contact the hotel before your visit.',
  },
  {
    question: 'Can I book multiple rooms for my family or group?',
    answer:
      'Yes, you can contact Hotel Green Garden to enquire about multiple rooms for family stays, group visits or other requirements. Reservations are subject to room availability.',
  },
  {
    question: 'How can I enquire about room prices?',
    answer:
      'Room prices depend on the selected room category and booking dates. Contact Hotel Green Garden directly for current rates and availability.',
  },
  {
    question: 'How can I contact Hotel Green Garden?',
    answer:
      'You can contact Hotel Green Garden by calling +91 78143 91779 or emailing hotelgreengarden0112@gmail.com for room enquiries, reservations, restaurant information and event-related questions.',
  },
];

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

    if (!query) {
      return faqs.filter((faq) => faq.featured);
    }

    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <section
      className="bg-gradient-to-br from-emerald-50 via-white to-green-50 py-20"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* FAQ INTRODUCTION */}
        <div className="text-center mb-12">
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Hotel Green Garden Ludhiana – FAQs
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about hotel rooms,
            restaurant, banquet hall, conference facilities,
            pool access and reservations at Hotel Green Garden,
            Tajpur Road, Ludhiana.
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
            filteredFAQs.map((faq) => {
              const isOpen = openQuestion === faq.question;

              return (
                <article
                  key={faq.question}
                  className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl border border-gray-100"
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(faq.question)}
                    aria-expanded={isOpen}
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
                        />
                      ) : (
                        <ChevronDown
                          className="text-emerald-600"
                          size={20}
                        />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 md:px-8 pb-6">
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
              href="mailto:hotelgreengarden0112@gmail.com"
              className="group bg-white text-emerald-700 px-7 py-4 rounded-xl hover:bg-emerald-50 transition-all font-semibold shadow-lg flex items-center gap-3"
            >
              <Mail
                className="group-hover:scale-110 transition-transform"
                size={20}
              />
              Email Us
            </a>

            <a
              href="tel:+917814391779"
              className="group bg-emerald-800 text-white px-7 py-4 rounded-xl hover:bg-emerald-900 transition-all font-semibold shadow-lg flex items-center gap-3"
            >
              <Phone
                className="group-hover:scale-110 transition-transform"
                size={20}
              />
              Call Us
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
