'use client';

import { MouseEventHandler } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';

type HeroProps = {
  releaseDate: string;
};

const Hero = (props: HeroProps) => {
  const { releaseDate } = props;

  const releaseDateObject = new Date(releaseDate);

  const releaseDay = releaseDateObject.toLocaleDateString('ru', {
    day: 'numeric',
    month: 'long',
  });
  const releaseTime = releaseDateObject.toLocaleTimeString('ru', {
    hour: 'numeric',
    minute: 'numeric',
  });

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
      className="py-12 md:py-[120px]"
      contentWrapperClassName="gap-8 max-w-[800px] items-start md:items-center"
    >
      <h1 className="text-2xl font-bold md:text-center md:text-3xl">
        Закрытая презентация Ньюми только для&nbsp;
        <span className="text-[#8269FF]">первых</span>
      </h1>
      {/* {releaseDay && releaseTime && (
        <div className="flex flex-col gap-1 md:items-center">
          <h2 className="text-[56px] font-black leading-[64px] md:text-center md:text-8xl">
            {releaseDay} — {releaseTime}
          </h2>
          <h3 className="font-bold uppercase text-black/60 md:text-center">
            ПО МОСКОВСКОМУ ВРЕМЕНИ
          </h3>
        </div>
      )} */}
      <GradientLink
        href="#application-form"
        className="w-full md:w-auto"
        onClick={handleScrollToElement}
      >
        Зарегистрироваться
      </GradientLink>
    </Section>
  );
};

export default Hero;
