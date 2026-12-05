
interface HeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export default function Header({ onNavigate, currentSection }: HeaderProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'hotels', label: 'Rooms' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'wedding', label: 'Wedding & Events' },
    { id: 'around', label: 'Around Us' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center min-h-24 py-3">

          {/* HOTEL LOGO AND NAME */}
          <div
            className="flex items-center gap-3 cursor-pointer group transition-transform hover:scale-105 shrink-0"
            onClick={() => onNavigate('home')}
          >
            <img
              src="/GREEN%20GARDEN%20LOGO%20PNG.png"
              alt="Hotel Green Garden Ludhiana Logo"
              className="h-16 w-16 sm:h-20 sm:w-20 object-contain transition-all group-hover:drop-shadow-lg"
            />

            <div className="flex flex-col">
              <span className="text-base sm:text-xl font-bold text-slate-800 tracking-wide">
                HOTEL GREEN GARDEN
              </span>
              <span className="text-xs font-semibold text-emerald-600 tracking-widest">
                LUDHIANA
              </span>
            </div>
          </div>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5 xl:gap-7">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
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

        </div>
      </nav>
    </header>
  );
}
