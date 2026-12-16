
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

import { useNavigation } from './contexts/NavigationContext';
import type { Hotel } from './lib/database.types';

// Load secondary pages only when required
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
  | 'room-details'
  | 'wedding-events'
  | 'banquet-hall'
  | 'conference-room';

function getViewFromPage(page: string): ViewMode {
  const pageMap: Record<string, ViewMode> = {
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
  };

  return pageMap[page] || 'home';
}

function updateSEO(
  title: string,
  description: string,
  canonicalPath: string,
  noIndex = false
) {
  const baseUrl = 'https://hotelgreengarden.in';
  const canonicalUrl = `${baseUrl}${canonicalPath}`;
  const socialImage = `${baseUrl}/PROPERTY%20PHOTO.webp`;

  document.title = title;

  const setMeta = (
    selector: string,
    attribute: string,
    value: string,
    createTag?: string
  ) => {
    let element = document.querySelector(selector);

    if (!element && createTag) {
      element = document.createElement(createTag);
      document.head.appendChild(element);
    }

    if (element) {
      element.setAttribute(attribute, value);
    }
  };

  const setLink = (
    selector: string,
    attribute: string,
    value: string
  ) => {
    let element = document.querySelector(selector);

    if (!element) {
      element = document.createElement('link');
      element.setAttribute('rel', 'canonical');
      document.head.appendChild(element);
    }

    element.setAttribute(attribute, value);
  };

  // Basic SEO
  setMeta(
    'meta[name="description"]',
    'content',
    description,
    'meta'
  );

  setMeta(
    'meta[name="robots"]',
    'content',
    noIndex ? 'noindex, follow' : 'index, follow',
    'meta'
  );

  setLink(
    'link[rel="canonical"]',
    'href',
    canonicalUrl
  );

  // Open Graph metadata
  setMeta('meta[property="og:type"]', 'content', 'website', 'meta');
  setMeta('meta[property="og:site_name"]', 'content', 'Hotel Green Garden', 'meta');
  setMeta('meta[property="og:locale"]', 'content', 'en_IN', 'meta');
  setMeta('meta[property="og:title"]', 'content', title, 'meta');
  setMeta('meta[property="og:description"]', 'content', description, 'meta');
  setMeta('meta[property="og:url"]', 'content', canonicalUrl, 'meta');
  setMeta('meta[property="og:image"]', 'content', socialImage, 'meta');
  setMeta(
    'meta[property="og:image:alt"]',
    'content',
    'Hotel Green Garden, Ludhiana',
    'meta'
  );

  // Twitter metadata
  setMeta(
    'meta[name="twitter:card"]',
    'content',
    'summary_large_image',
    'meta'
  );
  setMeta('meta[name="twitter:title"]', 'content', title, 'meta');
  setMeta('meta[name="twitter:description"]', 'content', description, 'meta');
  setMeta('meta[name="twitter:image"]', 'content', socialImage, 'meta');
  setMeta(
    'meta[name="twitter:image:alt"]',
    'content',
    'Hotel Green Garden, Ludhiana',
    'meta'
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
    setCurrentView('search');
    navigateTo('search-results');
  };

  const handleHotelSelect = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setCurrentView('details');
    navigateTo('hotel-details');
  };

  const handleNavigate = (section: string) => {
    setSelectedHotel(null);

    const pageMap: Record<string, string> = {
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
      setCurrentView(getViewFromPage(page));

      navigateTo(
        page as
          | 'home'
          | 'rooms'
          | 'hotel-details'
          | 'search-results'
          | 'contact'
          | 'about'
          | 'facilities'
          | 'around'
          | 'wedding-and-events'
          | 'banquet-hall-ludhiana'
          | 'conference-room-ludhiana'
      );
    }
  };

  const handleBackClick = () => {
    goBack();
  };

  useEffect(() => {
    setCurrentView(getViewFromPage(currentPage));

    if (currentPage === 'home') {
      setSelectedHotel(null);
    }
  }, [currentPage]);

  useEffect(() => {
    const path =
      window.location.pathname.replace(/\/+$/, '') || '/';

    const seoPages: Record<
      string,
      {
        title: string;
        description: string;
        canonical: string;
      }
    > = {
      '/': {
        title: 'Hotel in Ludhiana | Hotel Green Garden, Tajpur Road',
        description:
          'Looking for a hotel in Ludhiana? Hotel Green Garden on Tajpur Road offers 17 rooms, an in-house restaurant, banquet hall, conference facilities and garden views.',
        canonical: '/',
      },

      '/rooms': {
        title: 'Hotel Rooms in Ludhiana | Hotel Green Garden',
        description:
          'Explore Standard, Deluxe and Luxury rooms at Hotel Green Garden, Tajpur Road, Ludhiana. Check room options and booking details.',
        canonical: '/rooms/',
      },

      '/about': {
        title: 'About Hotel Green Garden | Ludhiana',
        description:
          'Learn about Hotel Green Garden on Tajpur Road, Ludhiana, and its rooms, hospitality, restaurant and event facilities.',
        canonical: '/about/',
      },

      '/facilities': {
        title: 'Hotel Facilities in Ludhiana | Hotel Green Garden',
        description:
          'Explore the facilities at Hotel Green Garden, Ludhiana, including its restaurant, banquet hall, conference facilities and pool area.',
        canonical: '/facilities/',
      },

      '/around-us': {
        title: 'Places Around Hotel Green Garden | Ludhiana',
        description:
          'Explore the location of Hotel Green Garden on Tajpur Road, Ludhiana, and nearby areas and places of interest.',
        canonical: '/around-us/',
      },

      '/contact': {
        title: 'Contact Hotel Green Garden | Ludhiana',
        description:
          'Contact Hotel Green Garden, Opp. HDFC Bank, Tajpur Road, Ludhiana, Punjab 141015. Call 78143-91779 for enquiries.',
        canonical: '/contact/',
      },

      '/wedding-and-events': {
        title: 'Wedding & Events Venue in Ludhiana | Hotel Green Garden',
        description:
          'Enquire about wedding venues, marriage functions, Haldi, Mehndi, reception, ring ceremonies, birthdays and family events at Hotel Green Garden, Tajpur Road, Ludhiana.',
        canonical: '/wedding-and-events/',
      },

      '/banquet-hall-ludhiana': {
        title: 'Banquet Hall in Ludhiana | Hotel Green Garden',
        description:
          'Enquire about the banquet hall at Hotel Green Garden, Tajpur Road, Ludhiana for weddings, birthdays, family functions and special celebrations. Call 78143-91779.',
        canonical: '/banquet-hall-ludhiana/',
      },

      '/conference-room-ludhiana': {
        title: 'Conference Room in Ludhiana | Hotel Green Garden',
        description:
          'Explore the conference room at Hotel Green Garden, Tajpur Road, Ludhiana for business meetings, conferences and corporate gatherings. Call 78143-91779.',
        canonical: '/conference-room-ludhiana/',
      },
    };

    const pageSEO = seoPages[path];

    if (pageSEO) {
      updateSEO(
        pageSEO.title,
        pageSEO.description,
        pageSEO.canonical
      );
    } else {
      const fallbackCanonical =
        path === '/' ? '/' : `${path}/`;

      updateSEO(
        'Hotel Green Garden | Ludhiana',
        'Hotel Green Garden, Tajpur Road, Ludhiana.',
        fallbackCanonical,
        true
      );
    }
  }, [currentPage]);

  const isRoomDetailsPage =
    window.location.pathname.replace(/\/+$/, '') === '/room-details';

  const whatsappMessage =
    'Hello Hotel Green Garden! I want to enquire about room availability and direct booking rates. Please share the details.';

  const whatsappLink =
    `https://wa.me/917814391779?text=${encodeURIComponent(whatsappMessage)}`;

  const showBackButton =
    canGoBack &&
    (currentView === 'details' || currentPage === 'hotel-details');

  const headerSection =
    currentView === 'wedding-events' ? 'wedding' : currentView;

  if (isRoomDetailsPage) {
    return (
      <Suspense fallback={<PageLoading />}>
        <RoomDetailsPage />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      {showBackButton && (
        <button
          onClick={handleBackClick}
          className="fixed top-24 left-4 z-40 flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-gray-700 shadow-lg transition-all hover:bg-gray-50 hover:shadow-xl"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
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

      {currentView === 'home' && (
        <>
          <Hero onSearch={handleSearch} />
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

      </Suspense>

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
