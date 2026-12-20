import React, { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string[];
  type?: string;
}

const DEFAULT_KEYWORDS = [
  'no 1 calculator website',
  'no 1 calulater website',
  'best calculator website',
  'calculator',
  'calulater',
  'calci',
  'online calculator',
  'free calculator',
  'gst calculator',
  'emi calculator',
  'sip calculator',
  'age calculator',
  'currency converter',
  'percentage calculator',
  'income tax calculator',
  'bmi calculator',
  'scientific calculator',
  'all in one calculator',
  'indian calculator',
  'digiquant'
];

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalPath = window.location.pathname,
  keywords,
  type = 'website',
}) => {
  useEffect(() => {
    // Format formatted title ensuring branding & keywords
    const formattedTitle = title.includes('DigiQuant')
      ? title
      : `${title} | No. 1 Calculator Website DigiQuant`;

    document.title = formattedTitle;

    // Helper to set or create meta tag
    const setMetaTag = (attribute: string, attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 1. Meta Description
    setMetaTag('name', 'description', description);

    // 2. Meta Keywords (including user typo variations like 'calulater', 'calci')
    const combinedKeywords = Array.from(new Set([...(keywords || []), ...DEFAULT_KEYWORDS])).join(', ');
    setMetaTag('name', 'keywords', combinedKeywords);

    // 3. Robots & Author
    setMetaTag('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
    setMetaTag('name', 'author', 'DigiQuant');

    // 4. OpenGraph Tags
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:locale', 'en_IN');
    setMetaTag('property', 'og:title', formattedTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:site_name', 'DigiQuant - No. 1 Calculator Website');
    setMetaTag('property', 'og:url', `${window.location.origin}${canonicalPath}`);

    // 5. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', formattedTitle);
    setMetaTag('name', 'twitter:description', description);

    // 6. Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}${canonicalPath}`);
  }, [title, description, canonicalPath, keywords, type]);

  return null;
};
