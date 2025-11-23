'use client';

import Image from 'next/image';
import { MouseEventHandler } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';

import AchievementCard, { AchievementCardProps } from './AchievementCard';

import team3D from '/public/images/team3D.png';

const achievementCards: Array<AchievementCardProps> = [
  {
    title: 'Автор методологии прогревов и\u00A0запусков',
    list: [
      '1,5+ млрд на\u00A0своих проектах по методологии, которая легла в\u00A0основу Ньюми',
      'Опыт 13 000 студентов, работавших по этой методологии',
    ],
  },
  {
    title: 'Команда, создающая лучшие приложения',
    list: [
      'Приложения года, по версии Apple',
      'Топ-1 приложения в\u00A0100+ странах',
      'Приложения команды появлялись в\u00A0рекламе iPad и\u00A0на\u00A0презентациях новых iPhone.',
    ],
  },
  {
    title: 'Совладелец группы компаний RTA',
    list: [
      'Топ-5 маркетинговых агентств в\u00A0России',
      'В клиентах — топ-100 рекламодателей мира: Coca-Cola, Danone, Открытие, Магнит',
      'Оборот в\u00A02,5 миллиарда',
    ],
  },
];

const Team = () => {
  const handleScrollToElement: MouseEventHandler<HTMLAnchorElement> = (e) => {
    // Prevent the default behavior
    e.preventDefault();

    // Extract element id
    const href = e.currentTarget.href;
    const targetId = href.replace(/.*\#/, '');

    scrollToElement(targetId);
  };

  return (
    <Section
      className="py-12 md:py-8"
      contentWrapperClassName="gap-8 md:gap-16"
    >
      <div className="flex flex-col items-center gap-8">
        <Image src={team3D} alt="Team 3D" className="w-full max-w-[490px]" />
        <h2 className="text-center text-2xl font-bold md:text-3xl">
          Для&nbsp;создания
          <br />
          объединились сильнейшие
        </h2>
      </div>
      <div className="flex w-full flex-col items-center gap-8">
        <div className="horizontal-scroll flex w-full flex-col gap-2 overflow-y-hidden md:flex-row md:gap-4">
          {achievementCards.map((card, index) => (
            <AchievementCard key={index} {...card} />
          ))}
        </div>
        <GradientLink href="#application-form" onClick={handleScrollToElement}>
          Зарегистрироваться
        </GradientLink>
      </div>
    </Section>
  );
};

export default Team;
