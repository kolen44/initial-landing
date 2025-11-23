import _fetch from '@/_utils/api/_fetch';

type PersonInfo = {
  utm_source?: string;
  utm_medium?: string;
  utm_term?: string;
  utm_campaign?: string;
  utm_content?: string;
  event_url?: string;
};

// Get products
type GerProductsParams = { paywall_slug?: string };
export type GetProductsResponse = Array<{
  id: string;
  title: string;
  key: string;
  price: string;
  period_in_days: number;
  note_text: string;
  button_text: string;
  auto_rebill: boolean;
  installment_price: number | null;
  choose_benefit: string | null;
  choose_benefit_2: string | null;
  choose_title: string;
  choose_title_2: string;
  choose_description: string;
  detailed_description: string | null;
}>;

// Create order
export type CreateOrderParams = {
  customer_data: {
    name: string;
    phone_number: string;
    email: string;
  };
  product_key: string;
  provider_key: string;
  person_info: PersonInfo;
};
type CreateOrderResponse = {
  order: {
    updated_at: string;
    last_touched_at: string;
    id: string;
    product_id: string;
    email: string;
    phone_number: string;
    name: string;
    created_at: string;
    state: string;
    subscription_id?: any;
    user_id: string;
    short_id?: any;
    data: Array<{ [key: string]: any }>;
    payed_at?: any;
    payment_provider_key?: any;
    amount: number;
  };
  payment_link?: string | null;
  error?: string;
};

// Get new link
export type GetNewLinkParams = {
  orderId: string;
};
type GetNewLinkResponse = CreateOrderResponse;

const BillingService = {
  getProducts: async (params?: GerProductsParams) => {
    const urlSearchParams = new URLSearchParams();

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value && value.length > 0) {
          urlSearchParams.set(key, value);
        }
      });
    }

    return await _fetch<GetProductsResponse>(
      `/billing/products?${urlSearchParams.toString()}`
    );
  },
  createOrder: async (params: CreateOrderParams) => {
    return await _fetch<CreateOrderResponse>('/billing/orders', {
      method: 'POST',
      body: JSON.stringify(params),
      headers: { 'Content-type': 'application/json' },
    });
  },
  getNewLink: async (params: GetNewLinkParams) => {
    const { orderId } = params;

    return await _fetch<GetNewLinkResponse>(
      `/billing/orders/${orderId}/get_link?provider_key=cloud_payments`,
      {
        method: 'POST',
        headers: { 'Content-type': 'application/json' },
      }
    );
  },
};

export default BillingService;
