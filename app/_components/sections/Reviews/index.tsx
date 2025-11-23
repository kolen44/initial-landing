'use client';

import { useTranslations } from 'next-intl';
import { ReactNode, useState } from 'react';

import cn from '@/_utils/basic/cn';

import Button from '@/_components/ui/Button';
import Section from '@/_components/ui/Section';

import Review, { ReviewProps } from './Review';

import mockAvatar1 from '/public/images/mockAvatar1.png';
import mockAvatar2 from '/public/images/mockAvatar2.png';
import mockAvatar3 from '/public/images/mockAvatar3.png';
import mockAvatar4 from '/public/images/mockAvatar4.png';
import mockAvatar5 from '/public/images/mockAvatar5.png';
import mockAvatar6 from '/public/images/mockAvatar6.png';
import mockAvatar7 from '/public/images/mockAvatar7.png';
import mockAvatar8 from '/public/images/mockAvatar8.png';

type ReviewsProps = {
  title?: string;
  subtitle?: string;
};

type ReviewsColumnProps = {
  className?: string;
  children: ReactNode;
};

const ReviewsColumn = (props: ReviewsColumnProps) => {
  const { className, children } = props;

  return <div className={cn('flex flex-col gap-2', className)}>{children}</div>;
};

const Reviews = (props: ReviewsProps) => {
  const t = useTranslations('Reviews');

  const {
    title = t('what-users-say'),
    subtitle = t('we-limited-users-amount'),
  } = props;

  const [isAllReviewsDisplayedOnMobile, setIsAllReviewsDisplayedOnMobile] =
    useState<boolean>(false);

  const firstColumnMockReviews: ReviewProps[] = [
    {
      avatar: mockAvatar1,
      name: 'Людмила Идрисова',
      username: 'Idrisova_ya',
      rating: 5,
      text: 'Это просто <b>революция на&nbsp;рынке инфобизнеса</b>, спасибо ребята',
    },
    {
      avatar: mockAvatar2,
      name: 'Татьяна Шатская',
      username: 'shatskaya_tatiana',
      rating: 5,
      text: 'Спасибо вам! <b>Решение задач в&nbsp;пару кликов!</b>&nbsp;А&nbsp;какая работа команды за кадром🔥🔥🔥',
    },
    {
      avatar: mockAvatar6,
      name: 'Юлия Переверзева',
      username: 'inspiringproducer',
      rating: 5,
      text: 'Сделала вчера по Ньюми сторис: <b>ни одного изменения не&nbsp;внесла- все&nbsp;как&nbsp;есть вставила😍</b>',
    },
    {
      avatar: mockAvatar5,
      name: 'Евгения',
      username: 'Evgenia_Malina',
      rating: 5,
      text: 'Ньюми действительно <b>сильно облегчает работу</b>, сейчас в&nbsp;работе 2 проекта и&nbsp;без Ньюми пока сложно представить как&nbsp;успевать дальше 😅',
    },
  ];

  const secondColumnMockReviews: ReviewProps[] = [
    {
      avatar: mockAvatar4,
      name: 'Женя Иванова',
      username: 'rockmeenglish',
      rating: 5,
      text: 'ОМГ!!&nbsp;Я что\u00A0попала в&nbsp;сказку?! Он и&nbsp;сценарии пишет 😭😭😭 Держите меня, я&nbsp;сейчас улечу в&nbsp;стратосферу. Блин, простите эти эмоции, но&nbsp;этот сервис - <b>то, чего мне не&nbsp;хватало ПЯТЬ ЛЕТ ведения блога!!!</b>&nbsp;Я&nbsp;реально сижу со слезами на&nbsp;глазах сейчас.',
    },
    {
      avatar: mockAvatar7,
      name: 'Олеся Балакина',
      username: 'Leseok',
      rating: 5,
      text: 'Итак, хочу поделиться первыми результатами: <b>я в&nbsp;восторге</b>, сделала два поста для&nbsp;своего телеграмм канала, и&nbsp;мои <b>подписчики</b> уже ночью <b>начали давать свои комментарии</b>, да ещё и&nbsp;такие развёрнутые, что&nbsp;бывает, точнее бывало пока очень редко',
    },
    {
      avatar: mockAvatar3,
      name: 'Анна Агикова',
      username: 'agikova',
      rating: 5,
      text: 'Круто, что&nbsp;вы&nbsp;так всё фиксируете, и&nbsp;такую работу провели 🫰🏼. <b>Поднялась мотивация к&nbsp;созданию контента 🙌🏻 🥳</b>',
    },
    {
      avatar: mockAvatar8,
      name: 'Анна Ципан',
      username: 'tsipan_lab',
      rating: 5,
      text: 'Нужно предупреждение писать ещё: ОСТОРОЖНО! <b>Вызывает привыкание🤪</b>',
    },
  ];

  return (
    <Section
      title={title}
      subtitle={subtitle}
      verticalSpacing="lg"
      className="gap-6 md:gap-10"
      contentWrapperClassName="grid w-full gap-2 items-start md:grid-cols-2"
    >
      <ReviewsColumn>
        {firstColumnMockReviews.map((item, index) => (
          <Review key={index} {...item} />
        ))}
      </ReviewsColumn>
      <ReviewsColumn
        className={cn({ 'hidden md:flex': !isAllReviewsDisplayedOnMobile })}
      >
        {secondColumnMockReviews.map((item, index) => (
          <Review key={index} {...item} />
        ))}
      </ReviewsColumn>
      <Button
        variant="secondary"
        size="lg"
        onClick={() => setIsAllReviewsDisplayedOnMobile(true)}
        className={cn('flex md:hidden', {
          hidden: isAllReviewsDisplayedOnMobile,
        })}
      >
        {t('show-all-reviews')}
      </Button>
    </Section>
  );
};

export default Reviews;
