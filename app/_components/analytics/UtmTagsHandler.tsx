'use client';

import Cookies from 'js-cookie';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

import utmTags from '@/_data/utmTags';

const UtmTagsHandler = () => {
  const searchParams = useSearchParams();

  useEffect(() => {
    utmTags.forEach((tag) => {
      const utmTagFromUrl = searchParams.get(tag);

      if (utmTagFromUrl && utmTagFromUrl.length > 0) {
        const utmTagFromCookies = Cookies.get(tag);

        if (!utmTagFromCookies || utmTagFromUrl !== utmTagFromCookies) {
          Cookies.set(tag, utmTagFromUrl);
        }
      }
    });
  }, [searchParams]);

  return null;
};

export default UtmTagsHandler;
