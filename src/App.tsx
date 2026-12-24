import React from 'react';
import { RouterProvider, useRouter } from './router/RouterContext';
import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';
import { ToastProvider } from './components/ui/ToastContext';
import { AppLayout } from './components/layout/AppLayout';

import { HomePage } from './pages/HomePage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryCollectionPage } from './pages/CategoryCollectionPage';
import { CalculatorComparisonHubPage } from './pages/CalculatorComparisonHubPage';
import { CagrXirrComparisonPage } from './pages/CagrXirrComparisonPage';
import { CalculatorViewPage } from './pages/CalculatorViewPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { CompliancePage } from './pages/CompliancePage';
import { SitemapPage } from './pages/SitemapPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { getCalculatorByRoute } from './registry/searchIndex';
import { CATEGORIES } from './registry/categories';
import { getGuideBySlug } from './registry/guides';

const AppRouterContent: React.FC = () => {
  const { currentPath } = useRouter();

  // 1. Home
  if (currentPath === '/' || currentPath === '') {
    return <HomePage />;
  }

  // 2. Calculators directory
  if (currentPath === '/calculators') {
    return <CalculatorsPage />;
  }

  // 3. Categories directory
  if (currentPath === '/categories') {
    return <CategoriesPage />;
  }

  // 4. Comparison Hub
  if (currentPath === '/compare') {
    return <CalculatorComparisonHubPage />;
  }
  if (currentPath === '/compare/cagr-vs-xirr') {
    return <CagrXirrComparisonPage />;
  }

  // 5. Informational pages
  if (currentPath === '/about') {
    return <AboutPage />;
  }
  if (currentPath === '/contact') {
    return <ContactPage />;
  }
  if (currentPath === '/terms') {
    return <TermsPage />;
  }
  if (currentPath === '/privacy') {
    return <PrivacyPolicyPage />;
  }
  if (currentPath === '/disclaimer') {
    return <DisclaimerPage />;
  }
  if (currentPath === '/compliance' || currentPath === '/legal') {
    return <CompliancePage />;
  }
  if (currentPath === '/sitemap' || currentPath === '/sitemap.html') {
    return <SitemapPage />;
  }

  // 5b. Original SEO Guides hub & article pages
  if (currentPath === '/guides') {
    return <GuidesPage />;
  }
  if (currentPath.startsWith('/guides/')) {
    const slug = currentPath.replace('/guides/', '');
    const guide = getGuideBySlug(slug);
    if (guide) {
      return <GuideDetailPage guide={guide} />;
    }
  }

  // 6. Category collection pages (e.g. /categories/finance)
  if (currentPath.startsWith('/categories/')) {
    const catId = currentPath.replace('/categories/', '');
    const cat = CATEGORIES.find(c => c.id === catId);
    if (cat) {
      return <CategoryCollectionPage categoryId={cat.id} />;
    }
  }

  // 7. Individual Calculator routes (e.g. /calculators/emi-calculator or /calculators/:id)
  const calc = getCalculatorByRoute(currentPath);
  if (calc) {
    return <CalculatorViewPage calculator={calc} />;
  }

  // 8. 404
  return <NotFoundPage />;
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RouterProvider>
          <ToastProvider>
            <AppLayout>
              <AppRouterContent />
            </AppLayout>
          </ToastProvider>
        </RouterProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};
export default App;
