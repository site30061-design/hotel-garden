
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export default function Header({
  onNavigate,
  currentSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'hotels', label: 'Rooms' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'banquet', label: 'Banquet Hall' },
    { id: 'conference', label: 'Conference Room' },
    { id: 'wedding', label: 'Wedding & Events' },
    { id: 'around', label: 'Around Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavigation = (section: string) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex min-h-20 items-center justify-between py-3 sm:min-h-24">

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((previous) => !previous)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-emerald-50 hover:text-emerald-700 md:hidden"
            aria-label={
              mobileMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* Hotel Logo and Name */}
          <button
            type="button"
            className="group flex shrink-0 cursor-pointer items-center gap-2 text-left transition-transform hover:scale-105 sm:gap-3"
            onClick={() => handleNavigation('home')}
            aria-label="Hotel Green Garden Home"
          >
            <img
              src="/GREEN%20GARDEN%20LOGO%20PNG.png"
              alt="Hotel Green Garden Ludhiana Logo"
              className="h-14 w-14 object-contain transition-all group-hover:drop-shadow-lg sm:h-20 sm:w-20"
            />

            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-wide text-slate-800 sm:text-xl">
                HOTEL GREEN GARDEN
              </span>

              <span className="text-[10px] font-semibold tracking-widest text-emerald-600 sm:text-xs">
                LUDHIANA
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex lg:gap-3 xl:gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigation(item.id)}
                aria-current={
                  currentSection === item.id ? 'page' : undefined
                }
                className={`whitespace-nowrap pb-1 text-xs font-medium transition-colors lg:text-sm ${
                  currentSection === item.id
                    ? 'border-b-2 border-emerald-600 text-emerald-600'
                    : 'text-slate-600 hover:text-emerald-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Right Spacer */}
          <div className="w-11 shrink-0 md:hidden" />
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-slate-100 bg-white py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigation(item.id)}
                  aria-current={
                    currentSection === item.id ? 'page' : undefined
                  }
                  className={`w-full rounded-lg px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    currentSection === item.id
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-emerald-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
