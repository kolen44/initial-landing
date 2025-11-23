import Image from 'next/image';

import Section from '@/_components/ui/Section';

import greenCreditCard from '/public/images/greenCreditCard.png';
import greenGlasses from '/public/images/greenGlasses.png';
import greenLocationMark from '/public/images/greenLocationMark.png';
import greenMirror from '/public/images/greenMirror.png';
import greenSmartphone from '/public/images/greenSmartphone.png';
import greenSparkles from '/public/images/greenSparkles.png';

const programElements = [
  {
    image: greenGlasses,
    text: 'Как выбрать, что\u00A0продавать — мини-распаковка личности',
  },
  {
    image: greenMirror,
    text: 'Назад в\u00A0прошлое: как\u00A0детство подсказывает, кем нам быть',
  },
  {
    image: greenLocationMark,
    text: 'Одна главная вещь, которую я\u00A0делаю в\u00A0соцсетях, чтобы зарабатывать',
  },
  {
    image: greenSmartphone,
    text: 'Как вести соцсети в\u00A02024, чтобы всем хотелось купить',
  },
  {
    image: greenSparkles,
    text: 'Техника, как\u00A0использовать свои сильные стороны для\u00A0заработка',
  },
  {
    image: greenCreditCard,
    text: 'Как соединить все\u00A0свои навыки в\u00A0понятную и\u00A0востребованную услугу и\u00A0зарабатывать на\u00A0ней больше 100\u00A0000\u00A0руб.',
  },
];

const Program = () => {
  return (
    <Section
      title="В программе марафона — 3&nbsp;дня:"
      titleClassName="text-2xl md:text-3xl"
      contentWrapperClassName="gap-10 grid md:grid-cols-2 md:gap-y-12 md:gap-x-16"
      className="max-w-[870px] gap-10 md:gap-12"
    >
      {programElements.map(({ image, text }, index) => (
        <div key={`program-element-${index}`} className="flex flex-col gap-3">
          <Image
            src={image}
            alt="Программа получения доступа"
            className="h-20 w-20 object-contain"
          />
          <p className="text-lg font-medium text-black/60">{text}</p>
        </div>
      ))}
    </Section>
  );
};

export default Program;
