import _fetch from '@/_utils/api/_fetch';

type PersonInfo = {
  utm_source?: string;
  utm_medium?: string;
  utm_term?: string;
  utm_campaign?: string;
  utm_content?: string;
  event_url?: string;
};

// Send application
export type SendApplicationParams = {
  name: string;
  email: string;
  phone_number: string;
  allow_newsletters: boolean;
  answers: { [key: string]: string | Array<string> };
  person_info: PersonInfo;
};
type SendApplicationResponse = {
  status: string;
};

// Store redirect
export type StoreRedirectParams = {
  name: string;
  phone: string;
  url?: string;
  email: string;
  person_info: PersonInfo;
};
type StoreRedirectResponse = {
  status: string;
};

const ApplicationService = {
  sendApplication: async (params: SendApplicationParams) => {
    return await _fetch<SendApplicationResponse>('/participants', {
      method: 'POST',
      body: JSON.stringify(params),
      headers: { 'Content-type': 'application/json' },
    });
  },
  storeRedirect: async (params: StoreRedirectParams) => {
    return await _fetch<StoreRedirectResponse>('/participants/store_redirect', {
      method: 'POST',
      body: JSON.stringify(params),
      headers: { 'Content-type': 'application/json' },
    });
  },
};

export default ApplicationService;
