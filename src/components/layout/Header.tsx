import React, { useState } from 'react';
import { useRouter } from '../../router/RouterContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useTheme } from '../../theme/ThemeContext';
import {
  Calculator,
  Search,
  Sun,
  Moon,
  Globe,
  Bookmark,
  History,
  Grid,
  Menu,
  X,
  Layers,
} from 'lucide-react';
import { SearchModal } from '../search/SearchModal';

export const Header: React.FC = () => {
  const { navigate, currentPath } = useRouter();
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  return (
    <>
      <header id="main-header" className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div
            id="brand-logo"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white block leading-none">
                DigiQuant
              </span>
              <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase block mt-0.5">
                Pro Suite
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <button
              id="nav-all-calculators"
              onClick={() => navigate('/calculators')}
              className={`px-3 py-1.5 rounded-lg transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${
                currentPath === '/calculators' ? 'text-indigo-600 dark:text-indigo-400 bg-slate-100 dark:bg-slate-900' : ''
              }`}
            >
              {t('nav.calculators')}
            </button>
            <button
              id="nav-categories"
              onClick={() => navigate('/categories')}
              className={`px-3 py-1.5 rounded-lg transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${
                currentPath === '/categories' ? 'text-indigo-600 dark:text-indigo-400 bg-slate-100 dark:bg-slate-900' : ''
              }`}
            >
              {t('nav.categories')}
            </button>
            <button
              id="nav-comparison-hub"
              onClick={() => navigate('/compare')}
              className={`px-3 py-1.5 rounded-lg transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${
                currentPath === '/compare' ? 'text-indigo-600 dark:text-indigo-400 bg-slate-100 dark:bg-slate-900' : ''
              }`}
            >
              {t('nav.comparison')}
            </button>
            <button
              id="nav-guides"
              onClick={() => navigate('/guides')}
              className={`px-3 py-1.5 rounded-lg transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${
                currentPath === '/guides' || currentPath.startsWith('/guides/')
                  ? 'text-indigo-600 dark:text-indigo-400 bg-slate-100 dark:bg-slate-900'
                  : ''
              }`}
            >
              {language === 'hi' ? 'गाइड्स' : 'Guides'}
            </button>
          </nav>

          {/* Action Tools & Search */}
          <div className="flex items-center gap-2">
            <button
              id="header-search-trigger"
              onClick={() => setSearchModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-medium text-slate-500 dark:text-slate-400 hover:border-indigo-500/50 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search 99 calculators...</span>
              <kbd className="hidden lg:inline px-1.5 py-0.5 text-[10px] font-mono bg-slate-200 dark:bg-slate-800 rounded">
                ⌘K
              </kbd>
            </button>

            {/* Language Switcher */}
            <button
              id="language-toggle"
              onClick={toggleLanguage}
              title="Switch English / हिन्दी"
              className="hidden sm:flex px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{language === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            {/* Dark Mode Switcher */}
            <button
              id="theme-toggle"
              onClick={toggleTheme}
              title="Toggle Theme"
              className="hidden sm:block p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-2">
            <button
              onClick={() => {
                navigate('/');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {t('nav.home')}
            </button>
            <button
              onClick={() => {
                navigate('/calculators');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {t('nav.calculators')}
            </button>
            <button
              onClick={() => {
                navigate('/categories');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {t('nav.categories')}
            </button>
            <button
              onClick={() => {
                navigate('/compare');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {t('nav.comparison')}
            </button>
            <button
              onClick={() => {
                navigate('/guides');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {language === 'hi' ? 'गाइड्स (20)' : 'Guides (20)'}
            </button>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
              <button
                onClick={toggleLanguage}
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200"
              >
                <Globe className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>{language === 'en' ? 'Switch to हिन्दी' : 'Switch to English'}</span>
              </button>
              <button
                onClick={toggleTheme}
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-slate-600" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </>
  );
};
