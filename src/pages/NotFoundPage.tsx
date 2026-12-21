import React from 'react';
import { useRouter } from '../router/RouterContext';
import { SEOHead } from '../components/seo/SEOHead';
import { AlertCircle, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div className="py-24 text-center space-y-6 max-w-md mx-auto">
      <SEOHead title="Page Not Found (404) | DigiQuant" description="The requested calculator or page was not found." noindex={true} />
      <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
        <AlertCircle className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-black text-slate-900 dark:text-white">404 - Page Not Found</h1>
      <p className="text-xs text-slate-600 dark:text-slate-400">
        The calculator or URL path you requested does not exist or has been moved.
      </p>
      <div>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-md hover:bg-indigo-700 transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
      </div>
    </div>
  );
};
