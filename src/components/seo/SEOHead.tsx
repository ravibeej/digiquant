import React, { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string[];
  type?: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
}

const DEFAULT_OG_IMAGE = 'https://digiquant.in/og-image.png';
const DEFAULT_IMAGE_ALT = 'DigiQuant — 99 Free Pro Online Calculators';

const DEFAULT_KEYWORDS = [
  'free online calculators',
  'online calculator',
  'gst calculator',
  'emi calculator',
  'car emi calculator',
  'bike emi calculator',
  'motorcycle emi calculator',
  'home loan emi calculator',
  'personal loan emi calculator',
  'tractor emi calculator',
  'sip calculator',
  'age calculator',
  'currency converter',
  'percentage calculator',
  'bmi calculator',
  'scientific calculator',
  'all in one calculator',
  'indian calculator',
  'digiquant',
];

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalPath = window.location.pathname,
  keywords,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_IMAGE_ALT,
  noindex = false,
}) => {
  useEffect(() => {
    const formattedTitle = title.includes('DigiQuant')
      ? title
      : `${title} | DigiQuant`;

    document.title = formattedTitle;

    const setMetaTag = (attribute: string, attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const pathOnly = (canonicalPath || '/').split('?')[0].split('#')[0];
    const normalizedPath = pathOnly === '/' ? '/' : pathOnly.replace(/\/+$/, '') || '/';
    const canonicalUrl = `https://digiquant.in${normalizedPath}`;
    const absoluteImage = image.startsWith('http') ? image : `https://digiquant.in${image.startsWith('/') ? '' : '/'}${image}`;

    // 1. Meta Description
    setMetaTag('name', 'description', description);

    // 2. Meta Keywords
    const combinedKeywords = Array.from(new Set([...(keywords || []), ...DEFAULT_KEYWORDS])).join(', ');
    setMetaTag('name', 'keywords', combinedKeywords);

    // 3. Robots & Author
    setMetaTag(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    );
    setMetaTag('name', 'author', 'DigiQuant');

    // 4. OpenGraph Tags
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:locale', 'en_IN');
    setMetaTag('property', 'og:title', formattedTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:site_name', 'DigiQuant');
    if (noindex) {
      document.querySelector('meta[property="og:url"]')?.remove();
    } else {
      setMetaTag('property', 'og:url', canonicalUrl);
    }
    setMetaTag('property', 'og:image', absoluteImage);
    setMetaTag('property', 'og:image:type', 'image/png');
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:image:alt', imageAlt);

    // 5. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', formattedTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', absoluteImage);
    setMetaTag('name', 'twitter:image:alt', imageAlt);

    // 6. Canonical Link (never emit canonical on 404 / noindex pages)
    if (noindex) {
      document.querySelector('link[rel="canonical"]')?.remove();
      document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove());
    } else {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);

      // 7. Hreflang alternate tags for India English & Hindi discovery
      ['en-IN', 'hi-IN', 'x-default'].forEach(lang => {
        let alt = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`);
        if (!alt) {
          alt = document.createElement('link');
          alt.setAttribute('rel', 'alternate');
          alt.setAttribute('hreflang', lang);
          document.head.appendChild(alt);
        }
        alt.setAttribute('href', canonicalUrl);
      });
    }
  }, [title, description, canonicalPath, keywords, type, image, imageAlt, noindex]);

  return null;
};
