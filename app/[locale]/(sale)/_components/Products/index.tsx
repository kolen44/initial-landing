'use client';

import { useQuery } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';
// import { useTranslations } from 'next-intl';
import { Fragment, MouseEventHandler, useState } from 'react';

// import useCountdownTimer from '@/_hooks/useCountdownTimer';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import Button from '@/_components/ui/Button';
import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';

import BillingService from '../../_services/billing.service';

import Card from './Card';
import OrderModal from './OrderModal';

import tariffGradient from '/public/images/tariffGradient.png';

type ProductsProps = {
  saleEndDate: string;
  currentDate: number;
};

const Products = (props: ProductsProps) => {
  // const { saleEndDate, currentDate } = props;

  // const t = useTranslations();

  // const { seconds, minutes, hours, days, daysNumber } = useCountdownTimer({
  //   endDate: saleEndDate,
  //   currentDate,
  //   withDays: true,
  // });

  const { data } = useQuery({
    queryKey: ['products', 'launch_2'],
    queryFn: () => BillingService.getProducts({ paywall_slug: 'launch_2' }),
  });

  const [isOpenedPurchaseModal, setIsOpenedPurchaseModal] =
    useState<boolean>(false);
  const [lastClickedProductKey, setLastClickedProductKey] = useState<string>();

  const handleTariffButtonClick = (productKey: string) => {
    setLastClickedProductKey(productKey);
    setIsOpenedPurchaseModal(true);
  };

  const handleScrollToElement: MouseEventHandler<HTMLAnchorElement> = (e) => {
    // Prevent the default behavior
    e.preventDefault();
    scrollToElement('tariffs');
  };

  const yearlyTariff = data?.find((product) => product.period_in_days > 330);
  const installMentTariff = data?.find((product) =>
    Boolean(product.installment_price)
  );
  const monthlyTariff = data?.find((product) => product.period_in_days < 32);

  if (data) {
    return (
      <Fragment>
        <Section
          id="tariffs"
          verticalSpacing="lg"
          // title={`${days} ${t('common.days', {
          //   number: daysNumber,
          // })}, ${hours}:${minutes}:${seconds}`}
          // subtitle={t('Pricing.remaining-until-end-of-sale')}
          title={'Тренды в\u00A0подарок на месяц'}
          subtitle={
            'При покупке до\u00A09 августа вы\u00A0получите бесплатно на\u00A0месяц доступ к\u00A0разделу «Тренды»: еженедельный обзор популярных коротких роликов, разбор вирусных механик и\u00A0идеи их\u00A0применения.'
          }
          className="gap-10 md:gap-16"
          subtitleClassName="text-black/60 text-base md:text-lg font-normal max-w-[680px]"
          contentWrapperClassName="gap-8 md:gap-16"
        >
          {/* Hardcoded tariffs */}
          <div className="grid w-full items-stretch gap-2 md:grid-cols-2">
            {yearlyTariff && (
              <Card
                title={yearlyTariff.choose_title}
                badgeTitle={'-75%'}
                priceString={yearlyTariff.choose_title_2}
                priceDescription={
                  'Единоразовый платеж, 4166\u00A0руб.\u00A0/\u00A0мес. при\u00A0пересчете на\u00A0месяц'
                }
                description={yearlyTariff.detailed_description}
                backgroundImage={tariffGradient}
              >
                <Button
                  size="lg"
                  className="py-4 text-base"
                  onClick={() =>
                    handleTariffButtonClick(yearlyTariff.key || data[0].key)
                  }
                >
                  Выбрать тариф
                </Button>
                <Button
                  size="lg"
                  className="py-4 text-base"
                  onClick={() =>
                    handleTariffButtonClick(
                      installMentTariff?.key || data[1].key
                    )
                  }
                >
                  Купить в рассрочку от 4666 руб.&nbsp;/&nbsp;мес.
                </Button>
              </Card>
            )}
            {monthlyTariff && (
              <Card
                title={monthlyTariff.choose_title}
                priceString={monthlyTariff.choose_title_2}
                description={monthlyTariff.detailed_description}
                priceDescription={
                  'Единоразовый платеж, 4166\u00A0руб.\u00A0/\u00A0мес. при\u00A0пересчете на\u00A0месяц'
                }
                priceDescriptionClassName="opacity-0 pointer-events-none hidden md:block"
              >
                <Button
                  size="lg"
                  className="py-4 text-base"
                  onClick={() =>
                    handleTariffButtonClick(
                      monthlyTariff.key || data[data.length - 1].key
                    )
                  }
                >
                  Выбрать тариф
                </Button>
                <Button
                  size="lg"
                  className="pointer-events-none hidden py-4 text-base opacity-0 md:flex"
                  onClick={() =>
                    handleTariffButtonClick(
                      installMentTariff?.key || data[1].key
                    )
                  }
                >
                  Купить в рассрочку от 4666 руб.&nbsp;/&nbsp;мес.
                </Button>
              </Card>
            )}
          </div>
          <GradientLink href="#tariffs" onClick={handleScrollToElement}>
            Получить доступ
          </GradientLink>

          {/* {data.map((product) => {
            const badges: Array<string> = [];

            [product.choose_benefit, product.choose_benefit_2].forEach(
              (badge) => {
                if (badge && badge.length > 0) {
                  badges.push(badge);
                }
              }
            );

            return (
              <Card
                key={product.id}
                title={product.choose_title}
                badges={badges}
                priceString={product.choose_title_2}
                description={product.detailed_description}
                backgroundImage={
                  product.period_in_days > 330 ? tariffGradient : undefined
                }
                onContinueButtonClick={() => handleTariffButtonClick(product.key)}
              />
            );
          })} */}
          <AnimatePresence>
            {isOpenedPurchaseModal && (
              <OrderModal
                onClose={() => setIsOpenedPurchaseModal(false)}
                productKey={lastClickedProductKey}
              />
            )}
          </AnimatePresence>
        </Section>
      </Fragment>
    );
  }

  return null;
};

export default Products;
