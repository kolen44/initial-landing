'use client';

import Image from 'next/image';

import { MouseEventHandler } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';

import chamomileWithPresentsDesktop from '/public/images/chamomileWithPresentsDesktop.png';
import chamomileWithPresentsMobile from '/public/images/chamomileWithPresentsMobile.png';

const Chamomile = () => {
  const handleScrollToForm: MouseEventHandler<HTMLAnchorElement> = (e) => {
    e.preventDefault();
    scrollToElement('application-form');
  };

  return (
    <Section
      title={'Погадаем этим летом на\u00A0ромашке?'}
      subtitle="После регистрации"
      titleClassName="text-2xl md:text-3xl order-2"
      subtitleClassName="order-1 !text-base text-black/60 uppercase tracking-[2px]"
      contentWrapperClassName="gap-8"
      className="max-w-[960px] gap-8 !py-16"
    >
      <Image
        src={chamomileWithPresentsDesktop}
        alt="Ромашка"
        className="hidden h-[320px] w-auto object-contain sm:block"
      />
      <Image
        src={chamomileWithPresentsMobile}
        alt="Ромашка"
        className="block h-auto w-full max-w-[360px] object-contain sm:hidden"
      />
      <p className="max-w-[800px] text-center text-lg font-semibold text-black/60 md:text-xl">
        Любит?&nbsp;Не&nbsp;любит? Это все&nbsp;приятно, но&nbsp;наш марафон —
        помогает генерировать деньги. Поэтому обрывайте лепестки у&nbsp;ромашки
        после регистрации и&nbsp;выигрывайте приятные призы.
      </p>
      <GradientLink href="#application-form" onClick={handleScrollToForm}>
        Занять место за 0&nbsp;руб.
      </GradientLink>
    </Section>
  );
};

export default Chamomile;
