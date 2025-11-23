'use client';

import { Fragment } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import Button from '@/_components/ui/Button';
import Section from '@/_components/ui/Section';
import Separator from '@/_components/ui/Separator';

type DayProps = {
  dateString: string;
  eventName: string;
  title: string;
  description: string;
};

const days = [
  {
    dateString: '30 июля в\u00A018:00 мск',
    eventName: 'Онлайн-лекция от Мари',
    title: 'Генератор денег в\u00A0соцсетях',
    description:
      '🥚 Инструкция: как\u00A0найти свой генератор денег в\u00A0соцсетях и\u00A0зарабатывать от\u00A0300\u00A0000\u00A0рублей ежемесячно\n🥚 Мини-распаковка: что\u00A0можете продавать именно вы\n🥚 Каким бывает контент: что\u00A0и\u00A0где\u00A0публиковать\n🥚 Кому подойдет работа с\u00A0контентом, а\u00A0кому нет\n🥚\u00A0Как\u00A0понять, что\u00A0ваш контент работает на\u00A0увеличение продаж, а\u00A0не наоборот\n🥚 Какой контент лучше всего продает: разбор успешных продаж 2024 года',
  },
  {
    dateString: '31 июля в\u00A018:00 мск',
    eventName: 'Онлайн-лекция от Мари',
    title:
      'Ошибки в\u00A0контенте и\u00A0соцсетях, которые лишают вас денег и\u00A0лояльности',
    description:
      '🥚 Красные флаги в\u00A0контенте: что\u00A0нельзя делать, если не\u00A0хотите потерять деньги\n🥚 Зеленые флаги в\u00A0контенте: как\u00A0понять, что\u00A0вы\u00A0делаете все\u00A0правильно\n🥚 Ошибки в\u00A0контенте в\u00A0соцсетях 2024\n🥚 Ошибки, из-за которых\u00A0вы\u00A0теряете клиентов',
  },
  {
    dateString: '1 августа в\u00A018:00 мск',
    eventName: 'Онлайн-лекция от Мари',
    title: 'Как запустить свой генератор денег уже этим летом',
    description:
      '🥚 4 шага для\u00A0роста в\u00A0доходе в\u00A0августе\n🥳 Презентация Ньюми 2.0',
  },
];

const Day = (props: DayProps) => {
  const { dateString, eventName, title, description } = props;

  return (
    <div className="flex w-full flex-col gap-5">
      <header className="flex flex-wrap items-center gap-4">
        <div className="flex items-center justify-center rounded-[10px] bg-black px-2.5 py-1.5 font-semibold text-white">
          {dateString}
        </div>
        <p className="font-semibold text-black/30">{eventName}</p>
      </header>
      <div className="flex flex-col gap-2">
        <h4 className="text-lg font-bold md:text-xl">{title}</h4>
        <p className="whitespace-pre-line font-medium text-black/60 md:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
};

const MarathonSchedule = () => {
  return (
    <Section
      title={'Что\u00A0вас ждет на\u00A0марафоне?'}
      titleClassName="text-2xl md:text-3xl"
      contentWrapperClassName="gap-8"
      className="max-w-[960px] gap-8"
    >
      <div className="e-full flex flex-col gap-6 rounded-[32px] bg-black/5 p-6 md:p-10">
        {days.map((day, index) => (
          <Fragment key={`marathon-schedule-day-${index}`}>
            <Day {...day} />
            <Separator
              key={`marathon-schedule-separator-${index}`}
              className="last:hidden"
            />
          </Fragment>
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

export default MarathonSchedule;
