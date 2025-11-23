import Image from 'next/image';

import Section from '@/_components/ui/Section';

import calendar from '/public/images/calendar.png';
import money from '/public/images/money.png';
import rocket from '/public/images/rocket.png';

const list = [
  {
    image: money,
    title: 'Челлендж с\u00A0Мари «Окупи год Ньюми за\u00A0неделю».',
  },
  {
    image: calendar,
    title:
      'Один день с\u00A0Мари\u00A0—\u00A03\u00A0онлайн-встречи за\u00A03 месяца.',
  },
  {
    image: rocket,
    title: 'Поставка свежих трендов: каждую пятницу.',
  },
];

const Schedule = () => {
  return (
    <Section
      title="Расписание Ньюминца"
      titleClassName="text-2xl md:text-3xl"
      contentWrapperClassName="gap-6"
      className="max-w-[900px] gap-12"
    >
      {list.map((item) => (
        <div key={item.title} className="flex w-full items-center gap-4">
          <Image
            src={item.image}
            alt={item.title}
            width={48}
            height={48}
            quality={100}
            className="mb-auto h-10 w-10 object-contain md:h-10 md:w-12"
          />
          <p className="text-lg font-semibold md:text-xl">{item.title}</p>
        </div>
      ))}
    </Section>
  );
};

export default Schedule;
