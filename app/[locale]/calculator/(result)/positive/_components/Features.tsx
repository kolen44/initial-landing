import Feature from '../../_components/Feature';

import greenCalculator from '/public/images/greenCalculator.png';
import greenCreditCard from '/public/images/greenCreditCard.png';
import greenHearts from '/public/images/greenHearts.png';
import greenLocationMark from '/public/images/greenLocationMark.png';
import greenMirror from '/public/images/greenMirror.png';
import greenSmartphone from '/public/images/greenSmartphone.png';

const features = [
  {
    image: greenMirror,
    description:
      '<strong>Распаковать себя</strong> и\u00A0найти новые неожиданные продукты и\u00A0услуги, способы монетизации',
  },
  {
    image: greenCalculator,
    description:
      'Посчитать в\u00A0профессиональном калькуляторе с\u00A0подсказками от\u00A0Мари и\u00A0искусственного интеллекта свой <strong>план дохода</strong> на\u00A0каждый проект и\u00A0каждый месяц',
  },
  {
    image: greenCreditCard,
    description:
      '<strong>Освоить профессию контент-маркетолога Ньюми</strong> и\u00A0зарабатывать от\u00A030\u00A0000\u00A0руб.\u00A0/\u00A0мес. на\u00A0одном проекте',
  },
  {
    image: greenSmartphone,
    description:
      'Kаждую неделю просматривать <strong>тренды в\u00A0продажах и\u00A0соцсетях</strong>',
  },
  {
    image: greenLocationMark,
    description:
      'Генерировать контент-план, <strong>план прогрева вместе с\u00A0Ньюми</strong>, основываясь на\u00A0методологии от\u00A0Мари',
  },
  {
    image: greenHearts,
    description:
      '<strong>Оказаться в\u00A0теплом сообществе</strong> профессионалов и\u00A0просто хороших людей',
  },
];

const Features = () => {
  return (
    <div className="flex flex-col gap-x-16 gap-y-12 md:grid md:grid-cols-2">
      {features.map((feature) => (
        <Feature
          key={feature.description}
          image={feature.image}
          description={feature.description}
        />
      ))}
    </div>
  );
};

export default Features;
