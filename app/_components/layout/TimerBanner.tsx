'use client';

import Link from 'next/link';
import { MouseEventHandler } from 'react';

import cn from '@/_utils/basic/cn';
import scrollToElement from '@/_utils/helpers/scrollToElement';

import useCountdownTimer from '@/_hooks/useCountdownTimer';

import Banner, { BannerProps } from '@/_components/ui/Banner';
import { buttonVariants } from '@/_components/ui/Button';

export type TimerBannerProps = BannerProps & {
  endDate: string;
  currentDate: number;
  buttonTitle: string;
};

const TimerBanner = (props: TimerBannerProps) => {
  const { endDate, currentDate, buttonTitle, children, ...rest } = props;

  const { hours, minutes, seconds } = useCountdownTimer({
    endDate,
    currentDate,
  });

  const handleScrollToApplicationForm: MouseEventHandler<HTMLAnchorElement> = (
    e
  ) => {
    // Prevent the default behavior
    e.preventDefault();
    scrollToElement('application-form');
  };

  return (
    <Banner
      contentWrapperClassName="max-w-screen-sm flex-col md:flex-row md:justify-between"
      {...rest}
    >
      <div className="flex items-center gap-2">
        <p className="text-2xl font-black">
          {hours}:{minutes}:{seconds}
        </p>
        {children}
      </div>
      <Link
        href="#application-form"
        onClick={handleScrollToApplicationForm}
        className={cn(
          buttonVariants({ size: 'sm' }),
          'w-full rounded-full py-2 md:w-auto'
        )}
      >
        {buttonTitle}
      </Link>
    </Banner>
  );
};

export default TimerBanner;
