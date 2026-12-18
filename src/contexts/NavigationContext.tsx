
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';

type Page =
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
  | 'not-found';

interface NavigationContextType {
  currentPage: Page;
  history: Page[];
  navigateTo: (page: Page) => void;
  goBack: () => void;
  canGoBack: boolean;
}

const NavigationContext = createContext<
  NavigationContextType | undefined
>(undefined);

const pagePaths: Record<Page, string> = {
  home: '/',
  rooms: '/rooms/',
  'hotel-details': '/hotel-details/',
  'search-results': '/search/',
  contact: '/contact/',
  about: '/about/',
  facilities: '/facilities/',
  around: '/around-us/',
  'wedding-and-events': '/wedding-and-events/',
  'banquet-hall-ludhiana': '/banquet-hall-ludhiana/',
  'conference-room-ludhiana': '/conference-room-ludhiana/',
  'not-found': '/404/',
};

function getPageFromPath(pathname: string): Page {
  const path = pathname.replace(/\/+$/, '') || '/';

  const pathPages: Record<string, Page> = {
    '/': 'home',
    '/rooms': 'rooms',

    // Both URLs are supported for compatibility.
    '/hotel-details': 'hotel-details',
    '/room-details': 'hotel-details',

    '/search': 'search-results',
    '/contact': 'contact',
    '/about': 'about',
    '/facilities': 'facilities',
    '/around-us': 'around',
    '/wedding-and-events': 'wedding-and-events',
    '/banquet-hall-ludhiana': 'banquet-hall-ludhiana',
    '/conference-room-ludhiana': 'conference-room-ludhiana',
    '/404': 'not-found',
  };

  return pathPages[path] || 'not-found';
}

export function NavigationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [currentPage, setCurrentPage] = useState<Page>(() =>
    getPageFromPath(window.location.pathname)
  );

  const [history, setHistory] = useState<Page[]>(() => [
    getPageFromPath(window.location.pathname),
  ]);

  const navigateTo = useCallback((page: Page) => {
    const currentPathPage = getPageFromPath(
      window.location.pathname
    );

    if (page === currentPathPage) {
      window.scrollTo({
        top: 0,
        behavior: 'auto',
      });
      return;
    }

    window.history.pushState(
      { appPage: page },
      '',
      pagePaths[page]
    );

    setCurrentPage(page);

    setHistory((previous) => [...previous, page]);

    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  }, []);

  const goBack = useCallback(() => {
    if (window.history.length > 1) {
      window.history.back();
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const page = getPageFromPath(
        window.location.pathname
      );

      setCurrentPage(page);

      setHistory((previous) => {
        const currentIndex = previous.lastIndexOf(page);

        if (currentIndex > 0) {
          return previous.slice(0, currentIndex + 1);
        }

        return [page];
      });

      window.scrollTo({
        top: 0,
        behavior: 'auto',
      });
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const canGoBack = history.length > 1;

  return (
    <NavigationContext.Provider
      value={{
        currentPage,
        history,
        navigateTo,
        goBack,
        canGoBack,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);

  if (context === undefined) {
    throw new Error(
      'useNavigation must be used within a NavigationProvider'
    );
  }

  return context;
}
