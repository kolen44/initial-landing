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
    searchParams: { financial_goal, product_type, price, blog_coverage },
  } = props;

  const t = useTranslations('common');

  const selectendProductType = productTypes.find(
    (productType) => productType.value === product_type
  );

  return (
    <Fragment>
      <Hero title="Ой…" withoutEgg={true}>
        Ничего страшного, попробуем еще раз
      </Hero>
      {financial_goal && blog_coverage && price && selectendProductType && (
        <Description className="max-w-[840px]">
          Кажется вам будет сложно заработать{' '}
          <span className="text-green-gradient font-black">
            {financial_goal}
          </span>{' '}
          {t('rubles-objective', { number: parseNumber(financial_goal) })} этим
          летом, с&nbsp;аудиторией{' '}
          <span className="text-green-gradient font-black">
            {blog_coverage}
          </span>{' '}
          {t('people-objective', { number: parseNumber(blog_coverage) })}{' '}
          и&nbsp;стоимостью продукта{' '}
          <span className="font-black">{selectendProductType.title}</span>{' '}
          <span className="text-green-gradient font-black">{price}</span>{' '}
          {t('rubles-objective', { number: parseNumber(price) })}
        </Description>
      )}
      <div className="flex w-full items-center justify-center md:p-4">
        <Link
          href="/calculator"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'w-full md:max-w-[360px]'
          )}
        >
          Попробовать ещё раз
        </Link>
      </div>
      <Warning className="md:max-w-[688px]" />
      <Section
        title={'Что\u00A0можно сделать?'}
        titleClassName="text-2xl md:text-3xl"
        verticalSpacing="lg"
        className="gap-10 py-10 md:gap-12"
        contentWrapperClassName="gap-12"
      >
        <Features />
        <Link
          href="/waitlist"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'w-full md:max-w-[360px]'
          )}
        >
          Узнать подробности о&nbsp;марафоне
        </Link>
      </Section>
    </Fragment>
  );
};

export default Page;
