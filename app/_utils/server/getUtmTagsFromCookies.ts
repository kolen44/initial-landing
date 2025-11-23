import { cookies } from 'next/headers';

import utmTags from '@/_data/utmTags';

const getUtmTagsFromCookies = () => {
  const cookiesStore = cookies();

  const utmTagsFromCookies: { [key: string]: string } = {};

  utmTags.forEach((tag) => {
    const utmTagFromCookie = cookiesStore.get(tag)?.value;

    if (utmTagFromCookie && utmTagFromCookie.length > 0) {
      utmTagsFromCookies[tag] = utmTagFromCookie;
    }
  });

  return utmTagsFromCookies;
};

export default getUtmTagsFromCookies;
