import { cookies, headers } from 'next/headers';

const getUserId = () => {
  const headersList = headers();
  const cookiesStore = cookies();

  const userIdFromHeaders = headersList.get('x-user-id');
  const userIdCookie = cookiesStore.get('user_id');

  return userIdCookie?.value || userIdFromHeaders;
};

export default getUserId;
