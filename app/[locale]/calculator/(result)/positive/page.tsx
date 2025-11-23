import { DateTime } from 'luxon';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

import cn from '@/_utils/basic/cn';

import { buttonVariants } from '@/_components/ui/Button';
import Section from '@/_components/ui/Section';

import productTypes from '../../_data/productTypes';
import parseNumber from '../../_utils/parseNumber';

import Description from '../_components/Description';
import Hero from '../_components/Hero';
import Warning from '../_components/Warning';

import Features from './_components/Features';
import InputDataCard from './_components/InputDataCard';
import Reviews from './_components/Reviews';
import ShareCard from './_components/ShareCard';
import Steps from './_components/Steps';

import greenComet from '/public/images/greenComet.png';
import greenSmartphone from '/public/images/greenSmartphone.png';

type PageProps = {
  searchParams: {
    financial_goal?: string;
    sales_goal?: string;
    product_type?: string;
    price?: string;
    blog_coverage?: string;
  };
};

const Page = (props: PageProps) => {
  const {
    searchParams: {
      financial_goal,
      sales_goal,
      product_type,
      price,
      blog_coverage,
    },
  } = props;

  const t = useTranslations('common');

  const currentDate = DateTime.now().setZone('Europe/Moscow');
  const endOfSummer = DateTime.local(currentDate.year, 9, 1).endOf('day');

  const currentDateString = currentDate.setLocale('ru-RU').toLocaleString({
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  });
  const daysUntilEndOfSummer = Math.floor(
    endOfSummer.diff(currentDate, 'days').days
  );
  const daysUntilEndOfSummerString = new Intl.NumberFormat('ru-RU', {
    style: 'unit',
    unit: 'day',
    unitDisplay: 'long',
  }).format(daysUntilEndOfSummer);

  const selectendProductType = productTypes.find(
    (productType) => productType.value === product_type
  );

  return (
    <Fragment>
      <Hero title={'Готово! Вы\u00A0почти у цели!'}>
        Сегодня {currentDateString}
        <br />
        До конца лета осталось{' '}
        <span className="text-[#3ACE85]">{daysUntilEndOfSummerString}</span>
      </Hero>
      {financial_goal && sales_goal && (
        <Description>
          Чтобы заработать{' '}
          <span className="text-green-gradient font-black">
            {financial_goal}
          </span>
          &nbsp;{t('rubles-objective', { number: parseNumber(financial_goal) })}{' '}
          уже этим летом, вам нужно совершить{' '}
          <span className="text-green-gradient font-black">{sales_goal}</span>{' '}
          {t('sales-objective', { number: parseNumber(sales_goal) })}
        </Description>
      )}
      {/* Current blog coverage and price */}
      {blog_coverage && price && (
        <Section
          title={'Для\u00A0этого у вас уже есть'}
          titleClassName="text-2xl md:text-3xl"
          contentWrapperClassName="gap-8"
          className="max-w-[688px] gap-8 py-5 md:py-10"
        >
          <div className="grid w-full gap-4 md:grid-cols-2">
            <InputDataCard
              image={greenSmartphone}
              formattedNumber={blog_coverage}
              units={t('people-objective', {
                number: parseNumber(blog_coverage),
              })}
            >
              блог, где&nbsp;вас читает
            </InputDataCard>
            <InputDataCard
              image={greenComet}
              formattedNumber={price}
              units={t('rubles-objective', { number: parseNumber(price) })}
            >
              выбранный твердый продукт —{' '}
              <span className="font-black text-black">
                {selectendProductType?.title}
              </span>
              , который стоит
            </InputDataCard>
          </div>
          <Warning />
          {/* <div className="flex w-full items-center justify-center md:p-4">
            <Link
              href="/calculator"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'w-full md:max-w-[360px]'
              )}
            >
              Попробовать ещё раз
            </Link>
          </div> */}
        </Section>
      )}
      <Description>
        Мы в&nbsp;вас верим! Все&nbsp;получится!
        <br />
        Главное работать, а&nbsp;
        <span className="text-green-gradient font-black">Ньюми</span> поможет
      </Description>
      {/*Share card that users should screenshot of share directly */}
      <ShareCard />
      <Steps />

      <Section
        verticalSpacing="lg"
        className="max-w-[960px] py-5"
        contentWrapperClassName="gap-12"
      >
        <Description className="max-w-max text-black">
          <span className="text-green-gradient font-black">1 августа</span> Мари
          откроет продажи Ньюми, где&nbsp;вы&nbsp;сможете получить новые
          супер-силы для&nbsp;выполнения и&nbsp;перевыполнения своей цели
          в&nbsp;
          <span className="text-green-gradient font-black">
            {financial_goal}
          </span>{' '}
          этим летом:
        </Description>
        <Features />
        <Link
          href="/waitlist"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'w-full md:max-w-[360px]'
          )}
        >
          Записаться в&nbsp;лист ожидания
        </Link>
      </Section>
      <Reviews />
    </Fragment>
  );
};

export default Page;
