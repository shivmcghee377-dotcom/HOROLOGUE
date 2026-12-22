import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import type { CollectionCategory } from '../data/timepieces';

export type RouteView = 'home' | 'catalogue' | 'detail';

interface LayoutProps {
  children: ReactNode;
  activeView: RouteView;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCatalogue: (category?: CollectionCategory | 'All') => void;
}

export function Layout({
  children,
  activeView,
  onNavigateHome,
  onNavigateCatalogue,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHomeClick = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const handleCatalogueClick = (category: CollectionCategory | 'All' = 'All') => {
    setMobileMenuOpen(false);
    onNavigateCatalogue(category);
  };

  const navLinkClass = (isActive: boolean) =>
    `horologue-eyebrow uppercase whitespace-nowrap shrink-0 pb-1 border-b transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
      isActive
        ? 'text-on-surface border-primary'
        : 'text-on-surface-muted border-transparent hover:text-on-surface'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline">
        <div className="max-w-7xl mx-auto px-6 md:px-8 h-20 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleHomeClick()}
            className="horologue-wordmark text-[20px] md:text-[26px] leading-none text-on-surface uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            HOROLOGUE
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            <button
              type="button"
              onClick={() => handleHomeClick()}
              className={`${navLinkClass(activeView === 'home')} cursor-pointer`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleCatalogueClick('All')}
              className={`${navLinkClass(
                activeView === 'catalogue' || activeView === 'detail'
              )} cursor-pointer`}
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleHomeClick('our-story')}
              className={`${navLinkClass(false)} cursor-pointer`}
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => handleHomeClick('our-craft')}
              className={`${navLinkClass(false)} cursor-pointer`}
            >
              Our Craft
            </button>
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleHomeClick('contact')}
              className="horologue-cta-label uppercase px-5 py-2.5 border border-outline text-on-surface hover:border-primary hover:bg-surface-container whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Private Enquiry
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-outline text-on-surface hover:border-primary transition-colors duration-150 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-outline bg-surface-container px-6 py-6">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => handleHomeClick()}
                className="text-left horologue-eyebrow uppercase text-on-surface py-1 cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleCatalogueClick('All')}
                className="text-left horologue-eyebrow uppercase text-on-surface-muted hover:text-on-surface py-1 cursor-pointer"
              >
                Collections
              </button>
              <button
                type="button"
                onClick={() => handleHomeClick('our-story')}
                className="text-left horologue-eyebrow uppercase text-on-surface-muted hover:text-on-surface py-1 cursor-pointer"
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => handleHomeClick('our-craft')}
                className="text-left horologue-eyebrow uppercase text-on-surface-muted hover:text-on-surface py-1 cursor-pointer"
              >
                Our Craft
              </button>
              <button
                type="button"
                onClick={() => handleHomeClick('contact')}
                className="text-left horologue-eyebrow uppercase text-primary py-1 cursor-pointer"
              >
                Private Enquiry
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-outline bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-outline">
            <div className="md:col-span-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleHomeClick()}
                className="text-left horologue-wordmark text-[20px] leading-6 text-on-surface uppercase w-fit cursor-pointer"
              >
                HOROLOGUE
              </button>
              <p className="text-[13px] leading-5 text-on-surface-muted">
                Time is your signature.
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3">
              <span className="horologue-eyebrow uppercase text-primary">
                Navigation
              </span>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <button
                  type="button"
                  onClick={() => handleHomeClick()}
                  className="text-[13px] leading-5 text-on-surface-muted hover:text-on-surface transition-colors duration-150 cursor-pointer"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleCatalogueClick('All')}
                  className="text-[13px] leading-5 text-on-surface-muted hover:text-on-surface transition-colors duration-150 cursor-pointer"
                >
                  Collections
                </button>
                <button
                  type="button"
                  onClick={() => handleHomeClick('our-story')}
                  className="text-[13px] leading-5 text-on-surface-muted hover:text-on-surface transition-colors duration-150 cursor-pointer"
                >
                  Our Story
                </button>
                <button
                  type="button"
                  onClick={() => handleHomeClick('our-craft')}
                  className="text-[13px] leading-5 text-on-surface-muted hover:text-on-surface transition-colors duration-150 cursor-pointer"
                >
                  Our Craft
                </button>
                <button
                  type="button"
                  onClick={() => handleHomeClick('contact')}
                  className="text-[13px] leading-5 text-on-surface-muted hover:text-on-surface transition-colors duration-150 cursor-pointer"
                >
                  Contact
                </button>
              </div>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <span className="horologue-eyebrow uppercase text-primary">
                Connect
              </span>
              <div className="flex flex-wrap gap-6">
                <button
                  type="button"
                  onClick={() => handleHomeClick('contact')}
                  className="text-[13px] leading-5 text-on-surface-muted hover:text-on-surface transition-colors duration-150 cursor-pointer"
                >
                  Instagram
                </button>
                <button
                  type="button"
                  onClick={() => handleHomeClick('contact')}
                  className="text-[13px] leading-5 text-on-surface-muted hover:text-on-surface transition-colors duration-150 cursor-pointer"
                >
                  LinkedIn
                </button>
                <button
                  type="button"
                  onClick={() => handleHomeClick('contact')}
                  className="text-[13px] leading-5 text-on-surface-muted hover:text-on-surface transition-colors duration-150 cursor-pointer"
                >
                  Press
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="text-[13px] leading-5 text-on-surface-muted">
              © 2026 HOROLOGUE SA, Genève. All rights reserved.
            </span>
            <span className="horologue-eyebrow uppercase text-on-surface-muted">
              Swiss Haute Horlogerie
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
