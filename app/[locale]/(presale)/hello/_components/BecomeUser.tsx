'use client';

import { useTranslations } from 'next-intl';

import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';

const BecomeUser = () => {
  const t = useTranslations('BecomeUser');

  return (
    <Section
      title={t('how-to-become-user')}
      subtitle={t('submit-application')}
      verticalSpacing="lg"
    >
      <GradientLink
        href="https://salebot.site/54b6334b01eb95840883e9cfdebd3afa_1"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8"
      >
        Попробовать
      </GradientLink>
    </Section>
  );
};

export default BecomeUser;
