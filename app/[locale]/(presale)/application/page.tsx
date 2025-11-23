import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
import ReminderBanner from '@/_components/layout/ReminderBanner';
import CTA from '@/_components/sections/CTA';
import Egg from '@/_components/sections/Egg';
import FAQ from '@/_components/sections/FAQ';
import Features from '@/_components/sections/Features';
import Hero from '@/_components/sections/Hero';
import Possibilities from '@/_components/sections/Possibilities';
import Reviews from '@/_components/sections/Reviews';
import Soon from '@/_components/sections/Soon';
import Usage from '@/_components/sections/Usage';

import Section from '@/_components/ui/Section';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import ApplicationForm from '../_components/ApplicationForm';
import GoToForm from '../_components/GoToForm';

const Page = () => {
  const t = useTranslations('ApplicationForm');

  const webinarDate = process.env.NEXT_PUBLIC_WEBINAR_DATE as string;
  const date = new Date(webinarDate).toLocaleDateString('ru', {
    day: 'numeric',
    month: 'long',
  });

  return (
    <Fragment>
      <ReminderBanner>
        <p className="hidden font-bold md:block">
          Оставьте заявку на&nbsp;закрытую продажу Ньюми {date}
        </p>
        <p className="block font-bold md:hidden">
          Закрытая продажа
          <br />
          Ньюми {date}
        </p>
      </ReminderBanner>
      <Header />
      <MainWrapper>
        <Hero buttonType="to-application" />
        <Egg />
        <Usage />
        <Reviews />
        <Section
          id="application-form"
          verticalSpacing="lg"
          title={t('first-row')}
          subtitle={t('private-sale')}
          className="gap-8 md:gap-16"
        >
          <ApplicationForm submitButtonTitle={`До встречи ${date}`} />
        </Section>
        <Possibilities />
        <Soon />
        <Features />
        <FAQ />
        <GoToForm />
        <CTA />
      </MainWrapper>
      <Footer />
    </Fragment>
  );
};

export default Page;
