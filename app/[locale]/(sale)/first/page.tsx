import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from '@tanstack/react-query';
import { DateTime } from 'luxon';
import { redirect } from 'next/navigation';
import { Fragment } from 'react';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
import CTA from '@/_components/sections/CTA';
import Egg from '@/_components/sections/Egg';
import FAQ from '@/_components/sections/FAQ';
import Features from '@/_components/sections/Features';
import Hero from '@/_components/sections/Hero';
import Possibilities from '@/_components/sections/Possibilities';
// import Reviews from '@/_components/sections/Reviews';
import ReviewsCarousel from '@/_components/sections/ReviewsCarousel';
import Soon from '@/_components/sections/Soon';
import Usage from '@/_components/sections/Usage';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import GoToPayment from '../_components/GoToPayment';
import Helper from '../_components/Helper';
import Products from '../_components/Products';
import Schedule from '../_components/Schedule';
import BillingService from '../_services/billing.service';

export const fetchCache = 'force-no-store';

const Page = async () => {
  redirect('/waitlist');
  return;

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['products', 'launch_2'],
    queryFn: () => BillingService.getProducts({ paywall_slug: 'launch_2' }),
  });

  const saleEndDate = process.env.NEXT_PUBLIC_SALE_END_DATE as string;
  const currentDate = DateTime.now().setZone('Europe/Moscow').toMillis();

  return (
    <Fragment>
      <Header withButtons={true} />
      <MainWrapper>
        <Hero buttonType="try-newme" />
        <Egg />
        <Helper />
        <Usage />
        {/* <Reviews /> */}
        <Possibilities />
        <Soon />
        <Features />
        <HydrationBoundary state={dehydrate(queryClient)}>
          <Products saleEndDate={saleEndDate} currentDate={currentDate} />
        </HydrationBoundary>
        <ReviewsCarousel />
        <Schedule />
        <FAQ />
        <GoToPayment />
        <CTA />
      </MainWrapper>
      <Footer />
    </Fragment>
  );
};

export default Page;
