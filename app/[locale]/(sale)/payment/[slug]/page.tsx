import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from '@tanstack/react-query';

import { cookies } from 'next/headers';

import prepareCookieValue from '@/_utils/helpers/prepareCookieValue';

import MainWrapper from '@/_components/wrappers/MainWrapper';

import OrderForm from '../../_components/OrderForm';
import BillingService from '../../_services/billing.service';

type PageProps = {
  params: { slug: string };
  searchParams: {
    name?: string;
    phone?: string;
    email?: string;
    product_key?: string;
    hide_form?: string;
  };
};

const Page = async (props: PageProps) => {
  const {
    params: { slug },
    searchParams,
  } = props;

  const cookiesStore = cookies();

  // Data from url
  const nameFromUrl = searchParams?.name;
  const phoneFromUrl = searchParams?.phone;
  const emailFromUrl = searchParams?.email;

  // Data from Cookies
  const nameFromCookies = cookiesStore.get('name')?.value;
  const phoneFromCookies = cookiesStore.get('phone')?.value;
  const emailFromCookies = cookiesStore.get('email')?.value;

  // Initial user data that is necessary for form
  const initialName = nameFromUrl || prepareCookieValue(nameFromCookies);
  const initialPhone = phoneFromUrl || prepareCookieValue(phoneFromCookies);
  const initialEmail = emailFromUrl || prepareCookieValue(emailFromCookies);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['products', slug],
    queryFn: () => BillingService.getProducts({ paywall_slug: slug }),
  });

  return (
    <MainWrapper className="justify-start py-10">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <OrderForm
          name={initialName}
          phone={initialPhone}
          email={initialEmail}
          productKey={searchParams.product_key}
          paywall_slug={slug}
          insideModal={false}
          hideForm={Boolean(searchParams.hide_form)}
        />
      </HydrationBoundary>
    </MainWrapper>
  );
};

export default Page;
