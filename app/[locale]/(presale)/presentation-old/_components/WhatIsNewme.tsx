import Image from 'next/image';

import Section from '@/_components/ui/Section';

import curvedLine1 from '/public/images/curvedLine1.png';
import curvedLine2 from '/public/images/curvedLine2.png';
import eggCovered from '/public/images/eggCovered.png';

const WhatIsNewme = () => {
  return (
    <Section
      title={'Что\u00A0такое Ньюми?'}
      subtitle={
        'Сервис, который помогает экспертам, продюсерам и\u00A0SMM специалистам с\u00A0прогревами, контент-планом, сториз, постами, телеграм-каналом и\u00A0рилз.'
      }
      headerClassName="order-2 items-start md:items-center"
      titleClassName="text-left text-2xl font-bold md:text-center md:text-3xl"
      subtitleClassName="text-left text-black/60 text-lg md:text-center md:text-xl"
      contentWrapperClassName="order-1"
      className="relative max-w-[800px] gap-8 py-12 md:py-16"
    >
      <Image src={eggCovered} alt="Egg covered" className="w-full max-w-md" />
      <Image
        src={curvedLine1}
        alt="Curved line"
        className="absolute right-[-45%] top-[-37%] -z-10 hidden md:block"
      />
      <Image
        src={curvedLine2}
        alt="Curved line"
        className="absolute -left-1/2 bottom-[-22%] -z-10 hidden md:block"
      />
    </Section>
  );
};

export default WhatIsNewme;
