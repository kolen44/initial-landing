'use client';

import Link from 'next/link';

import useSupportUrl from '@/_hooks/useSupportUrl';

import { FAQGroup, FAQGroupItem } from '@/_components/ui/FAQGroup';
import Section from '@/_components/ui/Section';

const FAQ = () => {
  const supportUrl = useSupportUrl();

  const faqList = [
    {
      question: 'В каком формате будут проходить уроки с\u00A0Мари?',
      answer: 'Живые вебинары по 1,5 часа.',
    },
    {
      question: 'Как получить доступ к\u00A0урокам?',
      answer:
        'Ссылка на\u00A0урок придет за час до старта в\u00A0смс.\nВажно также подписаться на\u00A0канал марафона, ссылка на\u00A0него появится сразу после регистрации.',
    },
    {
      question: 'Будет ли запись?',
      answer:
        'Возможно.\u00A0Но\u00A0лучше быть онлайн и\u00A0уделить 3 дня своему доходу.',
    },
    {
      question: 'В какой день я\u00A0смогу купить Ньюми?',
      answer:
        'Продажи Ньюми откроются 1 августа примерно в\u00A019:00 по мск на\u00A0заключительном вебинаре Мари.',
    },
    {
      question:
        'Смогу ли я\u00A0оплатить Ньюми, если нахожусь в\u00A0другой стране?',
      answer: 'Да.',
    },
  ];

  return (
    <Section>
      <FAQGroup title={'Ответы на\u00A0часто задаваемые вопросы'}>
        {faqList.slice(0, 3).map((item, index) => (
          <FAQGroupItem
            key={item.question}
            isInitiallyOpened={index === 0}
            question={item.question}
          >
            {item.answer}
          </FAQGroupItem>
        ))}
        <FAQGroupItem
          question={
            'Зарегистрировался, но\u00A0не\u00A0могу найти ссылку на\u00A0канал, что\u00A0делать?'
          }
        >
          Сразу после отправки данных сайт переведет вас на&nbsp;телеграм-бота,
          именно там&nbsp;вы&nbsp;можете найти ссылку на&nbsp;канал.
          <br />
          <br />
          Если &nbsp;равно ничего не&nbsp;нашли, пишите в&nbsp;нашу{' '}
          <Link
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            cлужбу заботы
          </Link>
        </FAQGroupItem>
        {/* {faqList.slice(0, 3).map((item) => (
          <FAQGroupItem key={item.question} question={item.question}>
            {item.answer}
          </FAQGroupItem>
        ))} */}
      </FAQGroup>
    </Section>
  );
};

export default FAQ;
