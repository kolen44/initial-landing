import Image from 'next/image';
import { useTranslations } from 'next-intl';

import Section from '@/_components/ui/Section';

import Feature from './Feature';

import circle3D from '/public/images/circle3D.png';
import circledStar3D from '/public/images/circledStar3D.png';
import clock3D from '/public/images/clock3D.png';
import stars3D from '/public/images/stars3D.png';

const Features = () => {
  const t = useTranslations('Features');

  return (
    <Section
      verticalSpacing="lg"
      className="relative"
      contentWrapperClassName="horizontal-scroll relative gap-2 overflow-y-hidden md:flex-row"
    >
      <Feature
        title={t('speed-10x-title')}
        description={t('speed-10x-description')}
        animationDelay={0}
      >
        <Image
          src={clock3D}
          className="absolute right-[-55px] top-[79px] h-[185px] w-[185px] md:left-[-46px] md:right-auto"
          alt="3D Sand clock"
        />
        <Image
          src={circle3D}
          className="absolute right-[-74px] top-[111px] hidden h-[148px] w-[148px] md:block"
          alt="3D Circle"
        />
      </Feature>
      <Feature
        title={t('hyper-personalization-title')}
        description={t('hyper-personalization-description')}
        animationDelay={0.2}
      >
        <Image
          src={circle3D}
          className="absolute left-[-82px] top-[111px] hidden h-[148px] w-[148px] md:block"
          alt="3D Circle"
        />
        <Image
          src={stars3D}
          className="absolute -left-12 top-24 h-[180px] w-[180px] rotate-[42deg] md:-right-10 md:left-auto"
          alt="3D Stars"
        />
      </Feature>
      <Feature
        title={t('trainable-ai-title')}
        description={t('trainable-ai-description')}
        animationDelay={0.4}
      >
        <Image
          src={stars3D}
          className="absolute -left-36 top-24 hidden h-[180px] w-[180px] rotate-[42deg] md:block"
          alt="3D Stars"
        />
        <Image
          src={circledStar3D}
          className="absolute right-[-50px] top-[111px] h-[174px] w-[174px]"
          alt="3D Circled star"
        />
      </Feature>
    </Section>
  );
};

export default Features;
