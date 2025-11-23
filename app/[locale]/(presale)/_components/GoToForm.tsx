'use client';

import { MouseEventHandler } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import GradientLink from '@/_components/ui/GradientLink';

const GoToForm = () => {
  const handleScrollToElement: MouseEventHandler<HTMLAnchorElement> = (e) => {
    // Prevent the default behavior
    e.preventDefault();
    scrollToElement('application-form');
  };

  return (
    <GradientLink href="#application-form" onClick={handleScrollToElement}>
      Зарегистрироваться
    </GradientLink>
  );
};

export default GoToForm;
