import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import type { NavSection } from '../types';

interface TopNavProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: Array<{ id: NavSection; label: string }> = [
  { id: 'guests', label: 'Meet the Guests' },
  { id: 'stories', label: 'The Six Stories' },
  { id: 'symbols', label: 'Apple as a Symbol' },
  { id: 'explore', label: 'Explore More' },
];

export function TopNav({ activeSection, onNavigate, onOpenSearch }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#dfd4be] bg-[#faf6ee]/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single text-element wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#241d18] hover:text-[#8e1f1c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          The Apple Chronicles
        </button>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5c5047]"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#8e1f1c] font-semibold'
                    : 'text-[#5c5047] hover:text-[#241d18]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#8e1f1c]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Search) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-sm bg-[#8e1f1c] px-4 py-2 text-xs font-semibold text-[#faf6ee] hover:bg-[#6b1412] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-sm border border-[#dfd4be] bg-[#faf6ee] p-2 text-[#241d18] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-[#dfd4be] bg-[#f3ecde] px-4 py-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleSelect('home')}
              aria-current={activeSection === 'home' ? 'page' : undefined}
              className={`rounded-sm px-3 py-2.5 text-left text-sm font-medium ${
                activeSection === 'home'
                  ? 'bg-[#faf6ee] text-[#8e1f1c]'
                  : 'text-[#241d18] hover:bg-[#faf6ee]/70'
              }`}
            >
              Banquet Hall (Home)
            </button>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-sm px-3 py-2.5 text-left text-sm font-medium ${
                    isActive
                      ? 'bg-[#faf6ee] text-[#8e1f1c]'
                      : 'text-[#241d18] hover:bg-[#faf6ee]/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
