import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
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

import BecomeUser from './_components/BecomeUser';

const Page = () => {
  const t = useTranslations();

  return (
    <Fragment>
      <Header withLogin={true} />
      <MainWrapper>
        <Hero buttonType="to-application" />
        <Egg />
        <Usage />
        <BecomeUser />
        <Reviews
          title={t('Reviews.what-users-say-about-newme')}
          subtitle={t('Reviews.50-early-adopters')}
        />
        <Section
          id="application-form"
          verticalSpacing="lg"
          title={t('ApplicationForm.first-row')}
          subtitle={t('ApplicationForm.private-sale')}
          className="gap-8 md:gap-16"
        >
          <ApplicationForm />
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
