'use client';

import { useEffect } from 'react';

export function UTMLinksHandler() {
  useEffect(() => {
    const utmParams = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
    ];
    const urlParams = new URLSearchParams(window.location.search);

    const externalLinks = document.querySelectorAll(
      'a[href^="http"]:not([href*="' + window.location.hostname + '"])'
    );

    externalLinks.forEach((link) => {
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href);

      utmParams.forEach((param) => {
        const value = urlParams.get(param);
        if (value) {
          url.searchParams.set(param, value);
        }
      });

      link.href = url.toString();
    });
  }, []);

  return null;
}
