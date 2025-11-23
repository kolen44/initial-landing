import { redirect } from 'next/navigation';

import getSupportUrl from '@/_utils/server/getSupportUrl';

const Page = () => {
  const supportUrl = getSupportUrl();

  redirect(supportUrl);
};

export default Page;
