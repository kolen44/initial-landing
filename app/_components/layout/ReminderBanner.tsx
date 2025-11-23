'use client';

import Link from 'next/link';
import { MouseEventHandler } from 'react';

import cn from '@/_utils/basic/cn';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import Banner, { BannerProps } from '@/_components/ui/Banner';
import { buttonVariants } from '@/_components/ui/Button';

type ReminderBannerProps = BannerProps;

const ReminderBanner = (props: ReminderBannerProps) => {
  const { className, children, ...rest } = props;

  const handleScrollToForm: MouseEventHandler<HTMLAnchorElement> = (e) => {
    e.preventDefault();
    scrollToElement('application-form');
  };

  return (
    <Banner
      className={cn(
        'bg-gradient-to-r from-[#65ccff] from-10% via-[#ffe566] via-50% to-[#ff7fff] to-90%',
        className
      )}
      {...rest}
    >
      {children}
      <Link
        href="#application-form"
        onClick={handleScrollToForm}
        className={buttonVariants({ size: 'sm' })}
      >
        Записаться
      </Link>
    </Banner>
  );
};

export default ReminderBanner;
