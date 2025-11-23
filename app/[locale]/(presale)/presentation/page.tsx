import { redirect } from 'next/navigation';
// import { DateTime } from 'luxon';
import { Fragment } from 'react';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
import ReviewsCarousel from '@/_components/sections/ReviewsCarousel';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import ApplicationForm from './_components/ApplicationForm';
// import Banner from './_components/Banner';
import Calculator from './_components/Calculator';
// import Chamomile from './_components/Chamomile';
import FAQ from './_components/FAQ';
import Hero from './_components/Hero';
import MarathonSchedule from './_components/MarathonSchedule';
import ParticipantKit from './_components/ParticipantKit';
import Program from './_components/Program';
import SeeYou from './_components/SeeYou';

const Page = () => {
  // const marathonDate = process.env.NEXT_PUBLIC_WEBINAR_DATE as string;
  // const currentDate = DateTime.now().setZone('Europe/Moscow').toMillis();
  redirect('/home');

  return (
    <Fragment>
      <Header isSticky={false} />
      {/* <Banner
        endDate={marathonDate}
        currentDate={currentDate}
        buttonTitle="Занять место"
      /> */}
      <MainWrapper className="px-6">
        <Hero />
        <Program />
        {/* <Chamomile /> */}
        <Calculator />
        <MarathonSchedule />
        <ParticipantKit />
        <ApplicationForm />
        <ReviewsCarousel />
        <SeeYou />
        <FAQ />
      </MainWrapper>
      <Footer />
    </Fragment>
  );
};

export default Page;
