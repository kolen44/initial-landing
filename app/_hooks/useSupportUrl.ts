import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';

import externalUrls from '@/_data/externalUrls';

const useSupportUrl = () => {
  const [supportUrl, setSupportUrl] = useState<string>(externalUrls.support);

  useEffect(() => {
    const supportUrlSearchParams = new URLSearchParams({
      context_url: `${window.location.origin}${window.location.pathname}`,
    });
    const emailCookieValue = Cookies.get('email');

    if (emailCookieValue) supportUrlSearchParams.set('email', emailCookieValue);

    setSupportUrl(
      `${externalUrls.support}?${supportUrlSearchParams.toString()}`
    );
  }, []);

  return supportUrl;
};

export default useSupportUrl;
