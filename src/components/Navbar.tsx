import { Link, NavLink } from 'react-router';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/resume', label: 'Resume' },
  { path: '/projects', label: 'Projects' },
  { path: '/crosswords', label: 'Crosswords' },
] as const;

const ICON_BUTTON_CLASS =
  'p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';

// NavLink matches nested paths too, so /crosswords/:id highlights "Crosswords".
const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
    isActive
      ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
  }`;

const ThemeToggle = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  return (
    <button onClick={toggleDarkMode} className={ICON_BUTTON_CLASS} aria-label="Toggle dark mode">
      {isDarkMode ? (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </button>
  );
};

const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
  <>
    {NAV_ITEMS.map((item) => (
      <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={onNavigate} className={navLinkClass}>
        {item.label}
      </NavLink>
    ))}
  </>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm relative transition-colors duration-200">
      <div className="container max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-xl font-semibold text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
              <span className="font-thin">Michael</span> Black
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex items-center space-x-4">
            <NavLinks />
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="sm:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen((open) => !open)}
              className={`${ICON_BUTTON_CLASS} focus:outline-none`}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <div className="w-6 h-6 flex flex-col justify-around">
                <span className={`block w-full h-0.5 bg-current transform transition-transform ${isMenuOpen ? 'rotate-45 translate-y-2.5' : ''}`} />
                <span className={`block w-full h-0.5 bg-current transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`block w-full h-0.5 bg-current transform transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu: animating grid rows from 0fr to 1fr collapses to the content's height in pure CSS.
          `invisible` keeps the hidden links out of the tab order once the transition ends. */}
      <div
        id="mobile-menu"
        className={`sm:hidden absolute z-10 w-full grid bg-white dark:bg-gray-800 shadow-lg transition-[grid-template-rows,opacity,visibility] duration-200 motion-reduce:transition-none ${
          isMenuOpen ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'
        }`}
      >
        <div className="overflow-hidden">
          <div className="container max-w-4xl mx-auto px-4 py-2">
            <div className="flex flex-col space-y-1">
              <NavLinks onNavigate={() => setIsMenuOpen(false)} />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
