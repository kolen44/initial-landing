'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

import useSupportUrl from '@/_hooks/useSupportUrl';

import { FAQGroup, FAQGroupItem } from '@/_components/ui/FAQGroup';
import Section from '@/_components/ui/Section';

type FAQProps = { className?: string };

const FAQ = (props: FAQProps) => {
  const { className } = props;

  const t = useTranslations('FAQ');

  const supportUrl = useSupportUrl();

  const faqList = [
    {
      question: t('list.what-is-newme.question'),
      answer: t('list.what-is-newme.answer'),
    },
    {
      question: t('list.differs-from-chatgpt.question'),
      answer: t('list.differs-from-chatgpt.answer'),
    },
    {
      question: t('list.how-much-time.question'),
      answer: t('list.how-much-time.answer'),
    },
    {
      question: t('list.is-for-newbe.question'),
      answer: t('list.is-for-newbe.answer'),
    },
    {
      question: t('list.will-it-fit-me.question'),
      answer: t('list.will-it-fit-me.answer'),
    },
    {
      question: t('list.can-i-sell-content.question'),
      answer: t('list.can-i-sell-content.answer'),
    },
    {
      question: t('list.is-content-unique.question'),
      answer: t('list.is-content-unique.answer'),
    },
    {
      question: t('list.is-publish-ready.question'),
      answer: t('list.is-publish-ready.answer'),
    },
    {
      question: t('list.are-any-restrictions.question'),
      answer: t('list.are-any-restrictions.answer'),
    },
    {
      question: t('list.can-i-use-from-phone.question'),
      answer: t('list.can-i-use-from-phone.answer'),
    },
  ];

  return (
    <Section verticalSpacing="lg" className={className}>
      <FAQGroup title={t('title')}>
        {faqList.map((item, index) => (
          <FAQGroupItem
            key={index}
            isInitiallyOpened={index === 0}
            question={item.question}
          >
            {item.answer}
          </FAQGroupItem>
        ))}
        <FAQGroupItem question={t('list.how-to-ask-question.question')}>
          Для ответа на&nbsp;вопрос напишите на почту{' '}
          <Link
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            support@newme.io
          </Link>{' '}
          или&nbsp;в&nbsp;телеграм-бот{' '}
          <Link
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            @newme_zabota_bot
          </Link>
          .
        </FAQGroupItem>
      </FAQGroup>
    </Section>
  );
};

export default FAQ;
