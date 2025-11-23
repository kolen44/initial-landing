'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MouseEventHandler } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import useNewCountdownTimer from '@/_hooks/useCountdownTimer';

import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';

import curvedLine3 from '/public/images/curvedLine3.png';

type RemainingTimeProps = {
  releaseDate: string;
  currentDate: number;
};

const RemainingTime = (props: RemainingTimeProps) => {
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
      verticalSpacing="lg"
      className="relative"
      contentWrapperClassName="gap-8 md:gap-12"
    >
      <div className="flex w-full flex-col gap-8 md:items-center">
        {/* <h2 className="text-lg font-semibold text-black/30 md:text-center md:text-xl">
          До закрытой презентации осталось:
        </h2>
        <div className="flex items-center gap-2 rounded-2xl bg-white md:gap-3 md:rounded-[32px]">
          <TimeCard time={hours} title={t('hours', { number: hoursNumber })} />
          <ColonIcon className="h-3.5 w-1.5 shrink-0 fill-black md:h-7 md:w-3" />
          <TimeCard
            time={minutes}
            title={t('minutes', { number: minutesNumber })}
          />
          <ColonIcon className="h-3.5 w-1.5 shrink-0 fill-black md:h-7 md:w-3" />
          <TimeCard
            time={seconds}
            title={t('seconds', { number: secondsNumber })}
          />
        </div> */}
        <h3 className="max-w-xl text-lg font-semibold md:text-center md:text-xl">
          &nbsp;На&nbsp;презентацию попадут только те, кто зарегистрируется,{' '}
          <span className="text-[#8269FF]">открытых продаж не&nbsp;будет</span>.
        </h3>
      </div>
      <GradientLink
        onClick={handleScrollToElement}
        href="#application-form"
        className="w-full md:w-auto"
      >
        Зарегистрироваться
      </GradientLink>

      <Image
        src={curvedLine3}
        alt="Curved line"
        className="absolute -right-1/4 bottom-[-38%] -z-10 hidden md:block"
      />
    </Section>
  );
};

export default RemainingTime;
