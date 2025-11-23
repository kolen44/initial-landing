import { DateTime } from 'luxon';
import { headers } from 'next/headers';
import { Fragment } from 'react';

import externalUrls from '@/_data/externalUrls';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
import Section from '@/_components/ui/Section';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import ApplicationForm from '../_components/ApplicationForm';

import Gradient from './_components/Gradient';
import Hero from './_components/Hero';
import Presentation from './_components/Presentation';
import RemainingTime from './_components/RemainingTime';
import Team from './_components/Team';
import WhatIsNewme from './_components/WhatIsNewme';

const Page = () => {
  const headersList = headers();
  const userAgent = headersList.get('User-Agent')?.toLowerCase();
  const isSafari = /^((?!chrome|android).)*safari/i.test(userAgent || '');

  const webinarDate = process.env.NEXT_PUBLIC_WEBINAR_DATE as string;
  // const date = new Date(webinarDate).toLocaleDateString('ru', {
  //   day: 'numeric',
  //   month: 'long',
  // });
  const currentDate = DateTime.now().setZone('Europe/Moscow').toMillis();

  return (
    <Fragment>
      <Header isSticky={false} />
      {/* <Header
        isSticky={false}
        bannerType="timer"
        bannerEndDate={webinarDate}
        bannerClassName="bg-gradient-to-r from-[10%] via-[50%] to-[90%] from-[#65ccff] via-[#ffe566] to-[#ff7fff]"
        currentDate={currentDate}
      /> */}
      <MainWrapper>
        <section className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex w-full justify-center overflow-hidden">
          <Gradient
            isSafari={isSafari}
            className="w-full min-w-[720px] max-w-screen-xl md:min-w-[960px] md:translate-y-[-40%]"
          />
        </section>
        <Hero releaseDate={webinarDate} />
        <WhatIsNewme />
        <RemainingTime releaseDate={webinarDate} currentDate={currentDate} />
        <Presentation />
        <Team />
        <Section
          id="application-form"
          verticalSpacing="lg"
          title="Получите доступ первым"
          titleClassName="text-2xl md:text-3xl"
          className="gap-8 md:gap-16"
        >
          <ApplicationForm
            successRedirectUrl={externalUrls.newmeZapusk1}
            submitButtonTitle="До встречи"
            // submitButtonTitle={`До встречи ${date}`}
          />
        </Section>
      </MainWrapper>
      <Footer />
    </Fragment>
  );
};

export default Page;
