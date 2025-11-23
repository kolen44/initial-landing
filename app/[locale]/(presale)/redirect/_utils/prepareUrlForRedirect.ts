import { ReadonlyURLSearchParams } from 'next/navigation';

type PrepareUrlForRedirectParams = {
  name: string;
  phone: string;
  email: string;
  redirectUrl: string;
  initialSearchParams:
    | {
        url?: string;
        auto?: string;
        name?: string;
        phone?: string;
        email?: string;
      }
    | ReadonlyURLSearchParams;
};

const prepareUrlForRedirect = (params: PrepareUrlForRedirectParams) => {
  const { name, phone, email, redirectUrl, initialSearchParams } = params;

  const urlSearchParams = new URLSearchParams(initialSearchParams);

  const newParams: Array<[string, string]> = [
    ['username', name],
    ['email', email],
    ['phone', `+${phone.replace(/\D/g, '')}`],
  ];

  // Set name, phone, and email params to new url search params
  newParams.forEach(([paramName, paramValue]) => {
    urlSearchParams.set(paramName, paramValue);
  });
  // Delete unnesessary params
  ['auto', 'url', 'name'].forEach((name) => urlSearchParams.delete(name));

  return `${redirectUrl}?${urlSearchParams.toString()}`;
};

export default prepareUrlForRedirect;
