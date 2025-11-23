'use client';

import { MouseEventHandler } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import GradientLink from '@/_components/ui/GradientLink';

const GoToPayment = () => {
  const handleScrollToElement: MouseEventHandler<HTMLAnchorElement> = (e) => {
    // Prevent the default behavior
    e.preventDefault();
    scrollToElement('tariffs');
  };

  return (
    <GradientLink href="#tariffs" onClick={handleScrollToElement}>
      Получить доступ
    </GradientLink>
  );
};

export default GoToPayment;
