import Image from 'next/image';

import Section from '@/_components/ui/Section';

import greenCalculator from '/public/images/greenCalculator.png';

const texts = [
  'Вас ждет калькулятор, который поможет рассчитать, сколько денег\u00A0вы\u00A0можете заработать уже этим летом.',
  'Ждите первый день марафона — 30 июля.\nДам ссылку уже в\u00A0первый день.',
];

const Calculator = () => {
  return (
    <Section contentWrapperClassName="gap-8" className="max-w-[800px]">
      <Image
        src={greenCalculator}
        width={88}
        height={88}
        alt="Green calculator"
        className="object-contain"
      />
      <div className="flex w-full flex-col gap-4">
        <h2 className="text-center text-2xl font-bold md:text-3xl">
          Калькулятор ваших денег
        </h2>
        {texts.map((text, index) => (
          <p
            key={`calculator-text-${index}`}
            className="whitespace-pre-line text-center text-lg font-semibold text-black/60 md:text-xl"
          >
            {text}
          </p>
        ))}
      </div>
    </Section>
  );
};

export default Calculator;
