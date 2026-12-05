
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export default function Header({ onNavigate, currentSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'hotels', label: 'Rooms' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'wedding', label: 'Wedding & Events' },
    { id: 'around', label: 'Around Us' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavigation = (section: string) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center min-h-20 sm:min-h-24 py-3">

          {/* MOBILE MENU BUTTON - LEFT CORNER */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center h-11 w-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors shrink-0"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>

          {/* HOTEL LOGO AND NAME */}
          <button
            type="button"
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group transition-transform hover:scale-105 shrink-0 text-left"
            onClick={() => handleNavigation('home')}
            aria-label="Hotel Green Garden Home"
          >
            <img
              src="/GREEN%20GARDEN%20LOGO%20PNG.png"
              alt="Hotel Green Garden Ludhiana Logo"
              className="h-14 w-14 sm:h-20 sm:w-20 object-contain transition-all group-hover:drop-shadow-lg"
            />

            <div className="flex flex-col">
              <span className="text-sm sm:text-xl font-bold text-slate-800 tracking-wide">
                HOTEL GREEN GARDEN
              </span>

              <span className="text-[10px] sm:text-xs font-semibold text-emerald-600 tracking-widest">
                LUDHIANA
              </span>
            </div>
          </button>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5 xl:gap-7">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigation(item.id)}
                className={`text-sm font-medium transition-colors pb-1 whitespace-nowrap ${
                  currentSection === item.id
                    ? 'text-emerald-600 border-b-2 border-emerald-600'
                    : 'text-slate-600 hover:text-emerald-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* MOBILE RIGHT SPACER FOR ALIGNMENT */}
          <div className="md:hidden w-11 shrink-0" />
        </div>

        {/* MOBILE DROPDOWN MENU */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 py-3 bg-white">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigation(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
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
