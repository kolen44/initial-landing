'use client';

import { useTranslations } from 'next-intl';
import { MouseEventHandler } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';

const BecomeUser = () => {
  const t = useTranslations('BecomeUser');

  const handleScrollToElement: MouseEventHandler<HTMLAnchorElement> = (e) => {
    // Prevent the default behavior
    e.preventDefault();

    // Extract element id
    const href = e.currentTarget.href;
    const targetId = href.replace(/.*\#/, '');

    scrollToElement(targetId);
  };

  return (
    <Section
      title={t('how-to-become-user')}
      subtitle={t('submit-application')}
      verticalSpacing="lg"
    >
      <GradientLink
        className="mt-8"
        onClick={handleScrollToElement}
        href="#application-form"
      >
        Оставить заявку
      </GradientLink>
    </Section>
  );
};

export default BecomeUser;
