import Cookies from 'js-cookie';

import utmTags from '@/_data/utmTags';

const getUtmTagsFromCookies = () => {
  const utmTagsFromCookies: { [key: string]: string } = {};

  utmTags.forEach((tag) => {
    const utmTagFromCookie = Cookies.get(tag);

    if (utmTagFromCookie && utmTagFromCookie.length > 0) {
      utmTagsFromCookies[tag] = utmTagFromCookie;
    }
  });

  return utmTagsFromCookies;
};

export default getUtmTagsFromCookies;
