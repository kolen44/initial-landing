import Feature from '../../_components/Feature';

import greenCreditCard from '/public/images/greenCreditCard.png';
import greenLocationMark from '/public/images/greenLocationMark.png';
import greenMessageBubble from '/public/images/greenSmartphone.png';

const features = [
  {
    image: greenCreditCard,
    description:
      'Поднимайте ценность вашего продукта! Что\u00A0вы\u00A0можете предложить, чтобы\u00A0клиенты с\u00A0удовольствием заплатили больше?',
  },
  {
    image: greenLocationMark,
    description:
      'Понизьте финансовую цель. Любой результат на\u00A0старте — это\u00A0уже успех!',
  },
  {
    image: greenMessageBubble,
    description:
      'Увеличьте аудиторию вашего блога. Этот способ для\u00A0тех, кто уже\u00A0в\u00A0теме. Новичкам лучше начать с\u00A0первых двух вариантов — это\u00A0просто и\u00A0бесплатно! Как\u00A0повысить ценность продукта и\u00A0продавать его\u00A0дороже, узнаете на\u00A0бесплатном марафоне «Генератор денег» 30 июля — 1 августа.',
  },
];

const Features = () => {
  return (
    <div className="flex flex-col gap-x-16 gap-y-12">
      {features.map((feature) => (
        <Feature
          key={feature.description}
          image={feature.image}
          description={feature.description}
          descriptionClassName="md:text-center"
          className="w-full items-center md:max-w-[544px] md:items-center"
        />
      ))}
    </div>
  );
};

export default Features;
