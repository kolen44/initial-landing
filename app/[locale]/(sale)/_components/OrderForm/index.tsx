'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';
import { useForm } from 'react-hook-form';

import cn from '@/_utils/basic/cn';
import getUtmTagsFromCookies from '@/_utils/client/getUtmTagsFromCookies';
import formatPhoneNumber from '@/_utils/helpers/formatPhoneNumber';

import useSupportUrl from '@/_hooks/useSupportUrl';

import Alert from '@/_components/ui/Alert';
import Button from '@/_components/ui/Button';
import Checkbox from '@/_components/ui/Checkbox';
import Input from '@/_components/ui/Input';
import PhoneNumberInput from '@/_components/ui/PhoneNumberInput';
import FieldWrapper from '@/_components/wrappers/FieldWrapper';

import BillingService, {
  CreateOrderParams,
} from '../../_services/billing.service';

import SelectButton from './SelectButton';

import CrossMediumIcon from '/public/icons/crossMedium.svg';

type OrderFormProps = {
  onClose?: () => void;
  name?: string | null;
  phone?: string | null;
  email?: string | null;
  productKey?: string;
  paywall_slug?: string;
  insideModal?: boolean;
  hideForm?: boolean;
};

type FormFields = {
  name: string;
  phone: string;
  email: string;
  userAgreement: boolean;
  pdAgreement: boolean;
  subAgreement: boolean;
  productKey: string;
};

const OrderForm = (props: OrderFormProps) => {
  const {
    onClose,
    name,
    phone,
    email,
    productKey,
    paywall_slug = 'launch_2',
    insideModal,
    hideForm,
  } = props;

  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const t = useTranslations('Pricing');

  const supportUrl = useSupportUrl();

  const [isNoRecordAlertOpened, setIsNoRecordAlertOpened] =
    useState<boolean>(false);
  const [isCreateOrderErrorAlertOpened, setIsCreateOrderErrorAlertOpened] =
    useState<boolean>(false);

  const { data: productsData } = useQuery({
    queryKey: ['products', paywall_slug],
    queryFn: () => BillingService.getProducts({ paywall_slug }),
  });

  const {
    register,
    watch,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormFields>({
    defaultValues: {
      name: name || '',
      phone: formatPhoneNumber(phone || ''),
      email: email || '',
      productKey: productKey || productsData?.[0].key,
    },
  });
  const selectedProductKey = watch('productKey');

  const selectedProduct = productsData?.find(
    (product) => product.key === selectedProductKey
  );

  const { mutate: createOrder, isPending: isCreateOrderPending } = useMutation({
    mutationKey: ['create-order'],
    mutationFn: (params: CreateOrderParams) =>
      BillingService.createOrder(params),
    onSuccess: (data, params) => {
      if (data.error) {
        setIsCreateOrderErrorAlertOpened(false);
        setIsNoRecordAlertOpened(true);
      } else {
        setIsNoRecordAlertOpened(false);
        setIsCreateOrderErrorAlertOpened(false);

        const userInfo = {
          name: params.customer_data.name,
          email: params.customer_data.email,
          phone: params.customer_data.phone_number,
        };

        // Save primary user data to Cookies
        Object.entries(userInfo).forEach(([key, value]) => {
          Cookies.set(key, value);
        });

        const urlSearchParams = new URLSearchParams({
          order_id: data.order.id,
          paywall_slug,
        });

        router.push(
          `https://app.newme.io/payment?${urlSearchParams.toString()}`
        );
      }
    },
    onError: () => {
      setIsNoRecordAlertOpened(false);
      setIsCreateOrderErrorAlertOpened(true);
    },
  });

  const onSubmit = (data: FormFields) => {
    const providerKey = searchParams.get('provider_key') || 'prodamus';
    const utmTagsFromCookies = getUtmTagsFromCookies();

    createOrder({
      customer_data: {
        name: data.name,
        phone_number: data.phone,
        email: data.email,
      },
      product_key: data.productKey,
      provider_key: providerKey,
      person_info: {
        ...utmTagsFromCookies,
        event_url: pathname,
      },
    });
  };

  if (productsData) {
    return (
      <Fragment>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={cn('relative flex w-full flex-col', {
            'lg:grid lg:grid-cols-2 lg:grid-rows-1': !hideForm,
            'max-w-xl gap-14 lg:max-w-full lg:gap-20':
              !insideModal && !hideForm,
            'max-w-xl gap-8': !insideModal && hideForm,
          })}
        >
          {insideModal && (
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-6 h-8 w-8 lg:top-4"
            >
              <CrossMediumIcon className="h-8 w-8 fill-black/30" />
            </button>
          )}

          <section
            className={cn('flex flex-col gap-3', {
              'bg-black/5 px-4 py-6 lg:px-8 lg:py-12': insideModal,
            })}
          >
            <p className="mb-1 px-5 text-lg font-semibold">Выберите тариф:</p>
            {productsData.map((product) => (
              <SelectButton
                key={product.id}
                id={product.id}
                tariffName={product.choose_title}
                priceString={product.choose_title_2}
                description={product.choose_description}
                badgeTitle={product.choose_benefit}
                badgeTitle2={product.choose_benefit_2}
                currentValue={watch('productKey')}
                value={product.key}
                className={cn({
                  'bg-white': insideModal,
                  'bg-black/5': !insideModal,
                })}
                {...register('productKey', {
                  required: true,
                })}
              />
            ))}
          </section>

          {hideForm ? (
            <Button
              variant="primary"
              size="lg"
              isLoading={isCreateOrderPending}
              className="w-full"
            >
              {selectedProduct?.button_text || 'Перейти к оплате'}
            </Button>
          ) : (
            <section
              className={cn('flex flex-col items-center gap-8', {
                'px-5 py-8 lg:p-12': insideModal,
              })}
            >
              <h1 className="text-center text-2xl font-semibold lg:px-4 lg:text-left lg:text-3xl">
                Начните создавать вместе с Ньюми
              </h1>
              <div className="flex w-full flex-col items-center gap-8">
                <div className="flex w-full flex-col gap-4">
                  <FieldWrapper errorMessage={errors.name?.message}>
                    <Input
                      name="name"
                      rules={{
                        required: {
                          value: true,
                          message: 'Пожалуйста, введите ваше имя',
                        },
                      }}
                      control={control}
                      placeholder={t('form.name.placeholder')}
                    />
                  </FieldWrapper>
                  <FieldWrapper errorMessage={errors.phone?.message}>
                    <PhoneNumberInput name="phone" control={control} />
                  </FieldWrapper>
                  <FieldWrapper errorMessage={errors.email?.message}>
                    <Input
                      name="email"
                      rules={{
                        required: {
                          value: true,
                          message: 'Пожалуйста, введите вашу почту',
                        },
                        pattern: {
                          value:
                            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                          message: t('form.email.incorrect-error-message'),
                        },
                      }}
                      control={control}
                      placeholder={t('form.email.placeholder')}
                    />
                  </FieldWrapper>
                </div>
                <div className="flex flex-col gap-4 px-5">
                  <Checkbox
                    id="userAgreement"
                    type="checkbox"
                    value={1}
                    labelClassName="gap-4 text-xs font-medium text-black/30"
                    emptyCircleClassName="fill-black/5"
                    isError={Boolean(errors.userAgreement)}
                    {...register('userAgreement', {
                      required: true,
                    })}
                  >
                    <div className="text-xs font-medium">
                      Я&nbsp;принимаю{' '}
                      <Link
                        href="/html/user-agreement"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        пользовательское соглашение
                      </Link>
                      .
                    </div>
                  </Checkbox>
                  <Checkbox
                    id="pdAgreement"
                    type="checkbox"
                    value={1}
                    labelClassName="gap-4 text-xs font-medium text-black/30"
                    emptyCircleClassName="fill-black/5"
                    isError={Boolean(errors.pdAgreement)}
                    {...register('pdAgreement', {
                      required: true,
                    })}
                  >
                    <div className="text-xs font-medium">
                      Я&nbsp;даю{' '}
                      <Link
                        href="/html/data-processing-agreement-user"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        согласие
                      </Link>{' '}
                      на&nbsp;обработку своих персональных данных
                      в&nbsp;соответствии с&nbsp;
                      <Link
                        href="/html/data-processing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        политикой конфиденциальности
                      </Link>
                      .
                    </div>
                  </Checkbox>

                  {selectedProduct?.auto_rebill && (
                    <Checkbox
                      id="subAgreement"
                      type="checkbox"
                      value={1}
                      labelClassName="gap-4 text-xs font-medium text-black/30"
                      emptyCircleClassName="fill-black/5"
                      isError={Boolean(errors.subAgreement)}
                      {...register('subAgreement', {
                        required: true,
                      })}
                    >
                      <div className="text-xs font-medium">
                        Я ознакомлен(а) с&nbsp;
                        <Link
                          href="/html/auto-renewal"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          порядком оформления подписки
                        </Link>
                        &nbsp;и даю согласие на&nbsp;автосписание.
                        {/* Я&nbsp;даю{' '}
                      <Link
                        href="/html/data-processing-agreement-user"
                        className="underline"
                      >
                        согласие
                      </Link>{' '}
                      на&nbsp;обработку своих персональных данных
                      в&nbsp;соответствии с&nbsp;
                      <Link href="/html/data-processing" className="underline">
                        политикой конфиденциальности
                      </Link>
                      . */}
                      </div>
                    </Checkbox>
                  )}
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  isLoading={isCreateOrderPending}
                  className="w-full"
                >
                  {selectedProduct?.button_text || 'Перейти к оплате'}
                </Button>
              </div>
            </section>
          )}
        </form>

        <Alert
          type="error"
          title="Тариф не найден"
          isOpened={isNoRecordAlertOpened}
          onCancel={() => setIsNoRecordAlertOpened(false)}
        >
          По указанной почте не найден подходящий тариф. Обратитесь в{' '}
          <Link
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            службу заботы
          </Link>
          , если считаете, что произошла ошибка, или{' '}
          <Link
            href="https://a.newme.io"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            перейдите к выбору другого тарифа
          </Link>
          .
        </Alert>

        {/* No record error alert */}
        {/* <Alert
          type="error"
          title="Заявка не&nbsp;найдена."
          isOpened={isNoRecordAlertOpened}
          onCancel={() => setIsNoRecordAlertOpened(false)}
        >
          &nbsp;К&nbsp;сожалению, мы не&nbsp;нашли вашу запись в&nbsp;базе.
          Пожалуйста,{' '}
          <Link href="/application#application-form" className="underline">
            оставьте заявку
          </Link>{' '}
          или{' '}
          <Link
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            обратитесь в&nbsp;поддержку
          </Link>
        </Alert> */}

        {/* Create order error alert */}
        <Alert
          type="error"
          title="Не удалось создать заказ."
          isOpened={isCreateOrderErrorAlertOpened}
          onCancel={() => setIsCreateOrderErrorAlertOpened(false)}
        >
          Пожалуйста, проверьте корректность номера телефона и&nbsp;адреса
          электронной почты. Если ошибка сохранится, обратитесь в&nbsp;нашу{' '}
          <Link
            href="/support"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Службу Заботы
          </Link>
          .
        </Alert>
      </Fragment>
    );
  }

  return null;
};

export default OrderForm;
