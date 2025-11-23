import { cookies, headers } from 'next/headers';

import externalUrls from '@/_data/externalUrls';

const getSupportUrl = () => {
  const supportUrl = externalUrls.support;

  const headersList = headers();
  const cookiesStore = cookies();

  const origin = headersList.get('x-origin');
  const pathname = headersList.get('x-pathname');

  const supportUrlSearchParams = new URLSearchParams({
    context_url: `${origin}${pathname}`,
  });

  const emailCookie = cookiesStore.get('email');

  if (emailCookie) supportUrlSearchParams.set('email', emailCookie.value);

  return `${supportUrl}?${supportUrlSearchParams.toString()}`;
};

export default getSupportUrl;
