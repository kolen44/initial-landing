'use client';

import { MouseEventHandler } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';

import Egg from './Egg';

const Hero = () => {
  const handleScrollToForm: MouseEventHandler<HTMLAnchorElement> = (e) => {
    e.preventDefault();
    scrollToElement('application-form');
  };

  return (
    <Section contentWrapperClassName="gap-8" className="relative flex-col py-4">
      <div className="items-center justify-center rounded-[10px] px-2.5 text-center text-md font-semibold text-black/60">
        <span className="text-black">30 июля — 1&nbsp;августа</span>
        <br />
        <span className="text-md font-semibold">
          Бесплатный марафон от Мари — 3&nbsp;дня
        </span>
      </div>
      {/* <p className="font-bold uppercase tracking-[2px] text-black/60">
        марафон <span className="text-[#3ACE85]">@maria.galanter</span>
      </p> */}
      <div className="flex max-w-[736px] flex-col items-center gap-1 md:gap-8">
        <Egg />
        <h1 className="relative text-center text-2xl font-black md:text-7xl">
          Генератор денег
        </h1>
        <p className="text-center text-lg font-semibold text-black/60 md:text-xl">
          Контент на&nbsp;миллион с&nbsp;нейросетями и&nbsp;без. Теперь все
          изменится.
          {/* Теперь все&nbsp;изменится. Узнаете свой уникальный способ заработка в
          соцсетях и&nbsp;попробуете его&nbsp;уже&nbsp;
          <span className="text-[#3ACE85]">этим летом.</span> */}
        </p>
      </div>
      <GradientLink href="#application-form" onClick={handleScrollToForm}>
        Занять место за 0&nbsp;руб.
      </GradientLink>
    </Section>
  );
};

export default Hero;
