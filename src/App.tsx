
import {
  lazy,
  Suspense,
  useEffect,
  useState,
} from 'react';

import Header from './components/Header';
import Hero, { SearchFilters } from './components/Hero';
import Footer from './components/Footer';
import FAQ from './components/FAQ';
import FeaturedRooms from './components/FeaturedRooms';
import EventFacilitiesLinks from './components/EventFacilitiesLinks';

import {
  useNavigation,
  type Page,
} from './contexts/NavigationContext';

import type { Hotel } from './lib/database.types';

// Secondary pages are loaded only when required.
const RoomsPage = lazy(() => import('./components/RoomsPage'));
const RoomDetailsPage = lazy(() => import('./components/RoomDetailsPage'));
const ContactForm = lazy(() => import('./components/ContactForm'));
const Facilities = lazy(() => import('./components/Facilities'));
const AroundUs = lazy(() => import('./components/AroundUs'));
const About = lazy(() => import('./components/About'));
const WeddingEvents = lazy(() => import('./components/WeddingEvents'));
const BanquetHallPage = lazy(() => import('./components/BanquetHallPage'));
const ConferenceRoomPage = lazy(() => import('./components/ConferenceRoomPage'));

type ViewMode =
  | 'home'
  | 'hotels'
  | 'details'
  | 'about'
  | 'contact'
  | 'search'
  | 'facilities'
  | 'around'
  | 'wedding-events'
  | 'banquet-hall'
  | 'conference-room'
  | 'not-found';

const BASE_URL = 'https://hotelgreengarden.in';

function getViewFromPage(page: Page): ViewMode {
  const pageMap: Record<Page, ViewMode> = {
    home: 'home',
    rooms: 'hotels',
    'hotel-details': 'details',
    'search-results': 'search',
    contact: 'contact',
    about: 'about',
    facilities: 'facilities',
    around: 'around',
    'wedding-and-events': 'wedding-events',
    'banquet-hall-ludhiana': 'banquet-hall',
    'conference-room-ludhiana': 'conference-room',
    'not-found': 'not-found',
  };

  return pageMap[page];
}

function updateSEO(
  title: string,
  description: string,
  canonicalPath: string,
  noIndex = false
) {
  const normalizedPath =
    canonicalPath === '/'
      ? '/'
      : `/${canonicalPath.replace(/^\/+|\/+$/g, '')}/`;

  const canonicalUrl = `${BASE_URL}${normalizedPath}`;
  const socialImage = `${BASE_URL}/PROPERTY%20PHOTO.webp`;

  document.title = title;

  const setMeta = (
    selector: string,
    attribute: string,
    value: string
  ) => {
    let element = document.querySelector<HTMLMetaElement>(selector);

    if (!element) {
      element = document.createElement('meta');

      const match = selector.match(/\[(name|property)="([^"]+)"\]/);

      if (match) {
        element.setAttribute(match[1], match[2]);
      }

      document.head.appendChild(element);
    }

    element.setAttribute(attribute, value);
  };

  // Set exactly one canonical link.
  const setCanonical = (url: string) => {
    const canonicalElements = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="canonical"]'
    );

    let canonicalElement = canonicalElements[0];

    if (!canonicalElement) {
      canonicalElement = document.createElement('link');
      canonicalElement.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalElement);
    }

    canonicalElement.setAttribute('href', url);

    canonicalElements.forEach((element, index) => {
      if (index > 0) {
        element.remove();
      }
    });
  };

  // Basic SEO metadata.
  setMeta('meta[name="description"]', 'content', description);

  setMeta(
    'meta[name="robots"]',
    'content',
    noIndex ? 'noindex, follow' : 'index, follow'
  );

  setCanonical(canonicalUrl);

  // Open Graph metadata.
  setMeta('meta[property="og:type"]', 'content', 'website');
  setMeta('meta[property="og:site_name"]', 'content', 'Hotel Green Garden');
  setMeta('meta[property="og:locale"]', 'content', 'en_IN');
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[property="og:image"]', 'content', socialImage);

  setMeta(
    'meta[property="og:image:alt"]',
    'content',
    'Hotel Green Garden, Tajpur Road, Ludhiana'
  );

  // Twitter metadata.
  setMeta(
    'meta[name="twitter:card"]',
    'content',
    'summary_large_image'
  );

  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('meta[name="twitter:image"]', 'content', socialImage);

  setMeta(
    'meta[name="twitter:image:alt"]',
    'content',
    'Hotel Green Garden, Ludhiana'
  );
}

function PageLoading() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center bg-[#faf9f5]"
      role="status"
      aria-live="polite"
    >
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#d8bd83] border-t-[#193729]" />

        <p className="mt-4 font-medium text-[#193729]">
          Loading Hotel Green Garden...
        </p>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#faf9f5] px-4 py-16">
      <div className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B38B42]">
          Error 404
        </p>

        <h1 className="mt-4 text-3xl font-bold text-[#123B2D] sm:text-4xl">
          Page Not Found
        </h1>

        <p className="mt-4 leading-7 text-gray-600">
          The page you are looking for may have been moved or is
          no longer available. Visit Hotel Green Garden's homepage
          to explore our rooms and facilities in Ludhiana.
        </p>

        <a
          href="/"
          className="mt-7 inline-flex rounded-lg bg-[#123B2D] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#1D5943]"
        >
          Back to Homepage
        </a>
      </div>
    </div>
  );
}

function App() {
  const {
    currentPage,
    navigateTo,
    goBack,
    canGoBack,
  } = useNavigation();

  const [currentView, setCurrentView] = useState<ViewMode>(() =>
    getViewFromPage(currentPage)
  );

  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  const [, setSearchFilters] = useState<SearchFilters>({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
  });

  const handleSearch = (filters: SearchFilters) => {
    setSearchFilters(filters);
    setSelectedHotel(null);
    navigateTo('search-results');
  };

  const handleHotelSelect = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    navigateTo('hotel-details');
  };

  const handleNavigate = (section: string) => {
    setSelectedHotel(null);

    const pageMap: Record<string, Page> = {
      home: 'home',
      hotels: 'rooms',
      search: 'search-results',
      contact: 'contact',
      about: 'about',
      facilities: 'facilities',
      around: 'around',
      wedding: 'wedding-and-events',
      banquet: 'banquet-hall-ludhiana',
      conference: 'conference-room-ludhiana',
    };

    const page = pageMap[section];

    if (page) {
      navigateTo(page);
    }
  };

  const handleBackClick = () => {
    goBack();
  };

  // Keep visible page synchronized with browser navigation.
  useEffect(() => {
    setCurrentView(getViewFromPage(currentPage));

    if (currentPage === 'home') {
      setSelectedHotel(null);
    }
  }, [currentPage]);

  // Centralized page-specific SEO metadata.
  useEffect(() => {
    const path =
      window.location.pathname.replace(/\/+$/, '') || '/';

    const seoPages: Record<
      string,
      {
        title: string;
        description: string;
        canonical: string;
        noIndex?: boolean;
      }
    > = {
      '/': {
        title: 'Hotel in Ludhiana | Hotel Green Garden, Tajpur Road',
        description:
          'Looking for a hotel in Ludhiana? Hotel Green Garden on Tajpur Road offers 17 rooms, a pure vegetarian restaurant, banquet hall, conference facilities, swimming pool and garden area.',
        canonical: '/',
      },

      '/rooms': {
        title: 'Hotel Rooms in Ludhiana | Hotel Green Garden',
        description:
          'Explore Standard, Deluxe, Luxury Suite and Premium rooms at Hotel Green Garden, Tajpur Road, Ludhiana. View room options, facilities and booking details.',
        canonical: '/rooms/',
      },

      '/about': {
        title: 'About Hotel Green Garden | Ludhiana',
        description:
          'Learn about Hotel Green Garden on Tajpur Road, Ludhiana, including its accommodation, pure vegetarian restaurant and event facilities.',
        canonical: '/about/',
      },

      '/facilities': {
        title: 'Hotel Facilities in Ludhiana | Hotel Green Garden',
        description:
          'Explore Hotel Green Garden facilities in Ludhiana, including a pure vegetarian restaurant, banquet hall, conference room, swimming pool, lawn and indoor parking.',
        canonical: '/facilities/',
      },

      '/around-us': {
        title: 'Places Around Hotel Green Garden | Ludhiana',
        description:
          'Find Hotel Green Garden on Tajpur Road, Ludhiana, and explore nearby areas, landmarks and places of interest around the hotel.',
        canonical: '/around-us/',
      },

      '/contact': {
        title: 'Contact Hotel Green Garden | Ludhiana',
        description:
          'Contact Hotel Green Garden, Opp. HDFC Bank, Tajpur Road, Guru Ram Das Nagar, Bhamian Khurd, Ludhiana, Punjab 141015. Call 78143-91779.',
        canonical: '/contact/',
      },

      '/wedding-and-events': {
        title: 'Wedding & Events Venue in Ludhiana | Hotel Green Garden',
        description:
          'Enquire about wedding functions, Haldi, Mehndi, receptions, ring ceremonies, birthdays and family events at Hotel Green Garden, Tajpur Road, Ludhiana.',
        canonical: '/wedding-and-events/',
      },

      '/banquet-hall-ludhiana': {
        title: 'Banquet Hall in Ludhiana | Wedding & Marriage Venue – Hotel Green Garden',
        description:
          'Looking for a banquet hall in Ludhiana? Enquire about weddings, marriage functions, Haldi, Mehndi, engagements, receptions, birthdays and family celebrations at Hotel Green Garden, Tajpur Road, Ludhiana.',
        canonical: '/banquet-hall-ludhiana/',
      },

      '/conference-room-ludhiana': {
        title: 'Conference Room in Ludhiana | Hotel Green Garden',
        description:
          'Looking for a conference room in Ludhiana? Enquire about business meetings, corporate gatherings, professional discussions and presentations at Hotel Green Garden, Tajpur Road, opposite HDFC Bank, Ludhiana.',
        canonical: '/conference-room-ludhiana/',
      },

      '/search': {
        title: 'Hotel Search Results | Hotel Green Garden',
        description:
          'View hotel room search results from Hotel Green Garden, Ludhiana.',
        canonical: '/search/',
        noIndex: true,
      },

      '/hotel-details': {
        title: 'Hotel Room Details | Hotel Green Garden',
        description:
          'View room details and booking information at Hotel Green Garden, Ludhiana.',
        canonical: '/hotel-details/',
        noIndex: true,
      },
    };

    const pageSEO = seoPages[path];

    if (pageSEO) {
      updateSEO(
        pageSEO.title,
        pageSEO.description,
        pageSEO.canonical,
        pageSEO.noIndex ?? false
      );
    } else {
      updateSEO(
        'Page Not Found | Hotel Green Garden',
        'The requested page could not be found on the Hotel Green Garden website.',
        path === '/' ? '/' : `${path}/`,
        true
      );
    }
  }, [currentPage]);

  const isRoomDetailsPage = currentPage === 'hotel-details';

  const whatsappMessage =
    'Hello Hotel Green Garden! I want to enquire about room availability and direct booking rates. Please share the details.';

  const whatsappLink =
    `https://wa.me/917814391779?text=${encodeURIComponent(whatsappMessage)}`;

  const directionsLink =
    'https://www.google.com/maps/dir/?api=1&destination=Hotel+Green+Garden%2C+Opp.+HDFC+Bank%2C+Tajpur+Road%2C+Guru+Ram+Das+Nagar%2C+Bhamian+Khurd%2C+Ludhiana%2C+Punjab+141015';

  const showBackButton =
    canGoBack &&
    (currentView === 'details' || currentPage === 'hotel-details');

  const headerSection =
    currentView === 'wedding-events'
      ? 'wedding'
      : currentView === 'banquet-hall'
        ? 'banquet'
        : currentView === 'conference-room'
          ? 'conference'
          : currentView === 'hotels'
            ? 'hotels'
            : currentView;

  // Room details page: one main landmark.
  if (isRoomDetailsPage) {
    return (
      <div className="min-h-screen bg-white">
        <main id="main-content">
          <Suspense fallback={<PageLoading />}>
            <RoomDetailsPage />
          </Suspense>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      {showBackButton && (
        <button
          type="button"
          onClick={handleBackClick}
          className="fixed left-4 top-24 z-40 flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-gray-700 shadow-lg transition-all hover:bg-gray-50 hover:shadow-xl"
          aria-label="Go back to previous page"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>

          <span className="font-medium">Back</span>
        </button>
      )}

      <Header
        onNavigate={handleNavigate}
        currentSection={headerSection}
      />

      {/* SINGLE MAIN LANDMARK FOR PAGE CONTENT */}
      <main id="main-content">

        {currentView === 'home' && (
          <>
            <Hero onSearch={handleSearch} />

            <section className="bg-[#faf9f5] px-4 py-8 sm:py-10">
              <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-2xl border border-[#D8BD83] bg-white px-6 py-7 shadow-sm sm:flex-row sm:px-10">
                <div className="text-center sm:text-left">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B38B42]">
                    Visit Hotel Green Garden
                  </p>

                  <h2 className="mt-2 text-xl font-bold text-[#123B2D] sm:text-2xl">
                    Find Us on Google Maps
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Opp. HDFC Bank, Tajpur Road, Bhamian Khurd,
                    Ludhiana, Punjab 141015.
                  </p>
                </div>

                <a
                  href={directionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get directions to Hotel Green Garden on Google Maps"
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-[#123B2D] px-7 py-4 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D5943] hover:shadow-lg"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M3 11l19-9-9 19-2-8-8-2z" />
                    <path d="M11 13l5-5" />
                  </svg>

                  Get Directions
                </a>
              </div>
            </section>

            <FeaturedRooms />
            <EventFacilitiesLinks />
            <FAQ />
          </>
        )}

        <Suspense fallback={<PageLoading />}>

          {(currentView === 'search' || currentView === 'hotels') && (
            <RoomsPage />
          )}

          {currentView === 'details' && selectedHotel && (
            <div>
              {/* Existing hotel details view */}
            </div>
          )}

          {currentView === 'about' && <About />}

          {currentView === 'facilities' && <Facilities />}

          {currentView === 'around' && <AroundUs />}

          {currentView === 'contact' && <ContactForm />}

          {currentView === 'wedding-events' && <WeddingEvents />}

          {currentView === 'banquet-hall' && <BanquetHallPage />}

          {currentView === 'conference-room' && <ConferenceRoomPage />}

          {currentView === 'not-found' && <NotFoundPage />}

        </Suspense>

      </main>

      <Footer onNavigate={handleNavigate} />

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Hotel Green Garden on WhatsApp"
        title="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-4 text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#1ebe5d]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path d="M16.04 3C8.88 3 3.05 8.83 3.05 15.99c0 2.28.6 4.51 1.74 6.48L3 29l6.7-1.76a12.94 12.94 0 0 0 6.34 1.65h.01C23.2 28.89 29 23.06 29 15.9 29 8.74 23.2 3 16.04 3zm0 23.73h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.23-3.98 1.04 1.06-3.88-.26-.42a10.75 10.75 0 0 1-1.65-5.75c0-5.96 4.85-10.81 10.82-10.81 2.89 0 5.6 1.13 7.64 3.18a10.74 10.74 0 0 1 3.16 7.65c0 5.97-4.86 10.72-10.88 10.72zm5.94-8.08c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69s1.16 3.12 1.32 3.34c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.62-.37z" />
        </svg>

        <span className="text-sm font-semibold">
          WhatsApp
        </span>
      </a>

    </div>
  );
}

export default App;
