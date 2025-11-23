import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Fragment } from 'react';

import getNumbersFromPhone from '@/_utils/helpers/getNumbersFromPhone';
import prepareCookieValue from '@/_utils/helpers/prepareCookieValue';
import getUtmTagsFromCookies from '@/_utils/server/getUtmTagsFromCookies';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
import Section from '@/_components/ui/Section';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import ApplicationService from '../_services/application.service';

import OrderForm from './_components/OrderForm';
import prepareUrlForRedirect from './_utils/prepareUrlForRedirect';

type PageProps = {
  searchParams?: {
    url?: string;
    auto?: string;
    title?: string;
    name?: string;
    phone?: string;
    email?: string;
  };
};

const Page = async (props: PageProps) => {
  const { searchParams } = props;

  // Data from url
  const url = searchParams?.url;
  const auto = searchParams?.auto;
  const title =
    searchParams?.title ||
    'Введите свои данные, чтобы получить доступ к урокам «Контент-маркетолог Ньюми»';
  const nameFromUrl = searchParams?.name;
  const phoneFromUrl = searchParams?.phone;
  const emailFromUrl = searchParams?.email;

  const cookiesStore = cookies();
  const headersList = headers();

  // Data from headers
  const pathname = headersList.get('x-pathname');

  // Data from Cookies
  const nameFromCookies = cookiesStore.get('name')?.value;
  const phoneFromCookies = cookiesStore.get('phone')?.value;
  const emailFromCookies = cookiesStore.get('email')?.value;

  // Initial user data that is necessary for form and to decide whether we have
  // to redirect him automatically or not to specified url
  const initialName = nameFromUrl || prepareCookieValue(nameFromCookies);
  const initialPhone = phoneFromUrl || prepareCookieValue(phoneFromCookies);
  const initialEmail = emailFromUrl || prepareCookieValue(emailFromCookies);

  if (url && auto && initialName && initialPhone && initialEmail) {
    const preparedUrl = prepareUrlForRedirect({
      name: initialName,
      phone: initialPhone,
      email: initialEmail,
      redirectUrl: url,
      initialSearchParams: searchParams,
    });
    const utmTagsFromCookies = getUtmTagsFromCookies();

    await ApplicationService.storeRedirect({
      name: initialName,
      phone: getNumbersFromPhone(initialPhone),
      url: url,
      email: initialEmail,
      person_info: {
        ...utmTagsFromCookies,
        ...(pathname && { event_url: pathname }),
      },
    }).finally(() => redirect(preparedUrl));
  }

  return (
    <Fragment>
      <Header />
      <MainWrapper>
        <Section
          title={title}
          titleClassName="max-w-md md:max-w-xl text-xl md:text-2xl"
          className="gap-8"
        >
          <OrderForm
            redirectUrl={url}
            initialName={initialName}
            initialPhone={initialPhone}
            initialEmail={initialEmail}
          />
        </Section>
      </MainWrapper>
      <Footer />
    </Fragment>
  );
};

export default Page;
