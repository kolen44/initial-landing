import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
import Egg from '@/_components/sections/Egg';
import FAQ from '@/_components/sections/FAQ';
import Features from '@/_components/sections/Features';
import Possibilities from '@/_components/sections/Possibilities';
import Reviews from '@/_components/sections/Reviews';
import Usage from '@/_components/sections/Usage';
import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import BecomeUser from './_components/BecomeUser';
import CTA from './_components/CTA';
import GoToApp from './_components/GoToApp';
import Hero from './_components/Hero';
import Soon from './_components/Soon';

const Page = () => {
  const t = useTranslations();

  return (
    <Fragment>
      <Header withLogin={true} loginButtonText="Попробовать" />
      <MainWrapper>
        <Hero />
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
          <GradientLink
            href="https://salebot.site/54b6334b01eb95840883e9cfdebd3afa_1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Попробовать
          </GradientLink>
        </Section>
        <Possibilities />
        <Soon />
        <Features />
        <FAQ />
        <GoToApp />
        <CTA />
      </MainWrapper>
      <Footer />
    </Fragment>
  );
};

export default Page;
