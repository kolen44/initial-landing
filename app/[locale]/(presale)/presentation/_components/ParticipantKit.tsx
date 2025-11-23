'use client';

import Image, { StaticImageData } from 'next/image';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import Button from '@/_components/ui/Button';
import Section from '@/_components/ui/Section';

import egg from '/public/images/egg.png';
import gift from '/public/images/gift.png';
import handbook from '/public/images/handbook.png';

type KitItemProps = {
  image: StaticImageData;
  text: string;
};

const kitItems = [
  {
    image: handbook,
    text: 'Рабочая тетрадь «Генератор денег»',
  },
  {
    image: gift,
    text: 'Руководство к\u00A0деньгам, которое нам забыли выдать при рождении',
  },
  {
    image: egg,
    text: 'Открытие продаж Ньюми 2.0',
  },
];

const KitItem = (props: KitItemProps) => {
  const { image, text } = props;

  return (
    <div className="flex flex-col gap-4 rounded-[32px] bg-black/5 px-6 pb-8 pt-6 md:min-w-[300px]">
      <Image
        src={image}
        width={80}
        height={80}
        quality={100}
        alt="Элемент набора участника марафона"
        className="object-contain"
      />
      <p className="text-lg font-semibold text-black">{text}</p>
    </div>
  );
};

const ParticipantKit = () => {
  return (
    <Section
      title={'Доступно каждому\nучастнику марафона'}
      titleClassName="text-2xl md:text-3xl"
      contentWrapperClassName="gap-8"
      className="max-w-[960px] gap-8"
    >
      <div className="horizontal-scroll flex w-full flex-col gap-4 overflow-y-hidden md:flex-row">
        {kitItems.map((item, index) => (
          <KitItem key={`kit-item-${index}`} {...item} />
        ))}
      </div>
      <Button
        onClick={() => scrollToElement('application-form')}
        className="hidden px-8 py-4 md:flex"
      >
        Занять место
      </Button>
    </Section>
  );
};

export default ParticipantKit;
