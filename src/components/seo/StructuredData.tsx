import React, { useEffect } from 'react';

interface StructuredDataProps {
  data: Record<string, any>;
}

export const StructuredData: React.FC<StructuredDataProps> = ({ data }) => {
  useEffect(() => {
    // Remove static prerendered JSON-LD on hydration so the DOM has a single clean schema block
    document.querySelectorAll('script[data-prerender-seo="true"]').forEach(el => el.remove());

    const scriptId = 'structured-data-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }, [data]);

  return null;
};
