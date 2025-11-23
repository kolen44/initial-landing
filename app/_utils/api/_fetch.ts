import omit from '../basic/omit';

type FetchInit = RequestInit & {
  baseUrl?: string;
};

const _fetch = async <T>(url: string, init?: FetchInit) => {
  const headers = new Headers();
  let fullUrl: string;

  // Set provided headers to the headers variable that will be used in fetch
  if (init?.headers) {
    Object.entries(init.headers).forEach(([key, value]) => {
      headers.set(key, value);
    });
  }

  // If custom base url is provided, we don't use BASE_API_URL for fullUrl
  if (init?.baseUrl) {
    fullUrl = `${init.baseUrl}${url}`;
  } else {
    fullUrl = `${process.env.NEXT_PUBLIC_BASE_API_URL}${url}`;
  }

  const preparedRequestInit = omit(init, ['baseUrl', 'headers']);

  // Execute the request itself and handle the response
  try {
    const response = await fetch(fullUrl, { headers, ...preparedRequestInit });

    return response.json() as Promise<T>;
  } catch (error) {
    console.error(error);

    throw error;
  }
};

export default _fetch;
