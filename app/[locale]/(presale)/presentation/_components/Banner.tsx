'use client';

import { throttle } from 'lodash';
import { useState, useEffect } from 'react';

import cn from '@/_utils/basic/cn';

import TimerBanner, {
  TimerBannerProps,
} from '@/_components/layout/TimerBanner';

const Banner = (props: TimerBannerProps) => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handleScroll = throttle(() => {
      if (window.scrollY > 200) {
        setShowBanner(true);
      } else {
        setShowBanner(false);
      }
    }, 200); // Throttle the function to be called at most once every 200ms

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      handleScroll.cancel(); // Cancel any pending throttled calls
    };
  }, []);

  return (
    <TimerBanner
      {...props}
      className={cn(
        'fixed inset-x-0 top-0 z-30 bg-gradient-to-r from-[#69DBA2] from-0% to-[#ADFFD7] to-90% duration-300',
        {
          'translate-y-0 transform opacity-100': showBanner,
          '-translate-y-full transform opacity-0': !showBanner,
        }
      )}
    >
      <p className="text-xs font-medium leading-[14px]">
        Часов до начала
        <br />
        бесплатного марафона
      </p>
    </TimerBanner>
  );
};

export default Banner;
