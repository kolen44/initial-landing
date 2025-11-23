'use client';

import { useMutation } from '@tanstack/react-query';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useState } from 'react';
import { useForm } from 'react-hook-form';

import getUtmTagsFromCookies from '@/_utils/client/getUtmTagsFromCookies';
import formatPhoneNumber from '@/_utils/helpers/formatPhoneNumber';
import getNumbersFromPhone from '@/_utils/helpers/getNumbersFromPhone';

import Alert from '@/_components/ui/Alert';
import Button from '@/_components/ui/Button';
import Checkbox from '@/_components/ui/Checkbox';
import Input from '@/_components/ui/Input';
import PhoneNumberInput from '@/_components/ui/PhoneNumberInput';
import FieldWrapper from '@/_components/wrappers/FieldWrapper';

import ApplicationService, {
  SendApplicationParams,
  StoreRedirectParams,
} from '../../_services/application.service';

import prepareUrlForRedirect from '../_utils/prepareUrlForRedirect';

type OrderFormProps = {
  redirectUrl?: string | null;
  initialName?: string | null;
  initialPhone?: string | null;
  initialEmail?: string | null;
};

type FormFields = {
  name: string;
  phone: string;
  email: string;
  income: string;
  activity: string;
};

const incomeOptions = [
  'До 50\u00A0000\u00A0руб.',
  '50\u00A0000\u00A0руб. — 100\u00A0000\u00A0руб.',
  '100\u00A0000\u00A0руб. — 300\u00A0000\u00A0руб.',
  '300\u00A0000\u00A0руб. — 500\u00A0000\u00A0руб.',
  '500\u00A0000\u00A0руб. — 1\u00A0млн.\u00A0руб.',
  'Больше 1\u00A0млн.\u00A0руб.',
];

const activityOptions = [
  'Предприниматель',
  'Эксперт',
  'Специалист',
  'Фрилансер',
  'Новичок',
];

const OrderForm = (props: OrderFormProps) => {
  const { redirectUrl, initialName, initialPhone, initialEmail } = props;

  const router = useRouter();
  const initialUrlSearchParams = useSearchParams();
  const pathname = usePathname();

  const [isNoUrlAlertOpened, setIsNoUrlAlertOpened] = useState<boolean>(false);

  const { mutateAsync: storeRedirect, isPending: isStoreRedirectPending } =
    useMutation({
      mutationKey: ['store-redirect'],
      mutationFn: (params: StoreRedirectParams) =>
        ApplicationService.storeRedirect(params),
    });

  const { mutate: sendApplication, isPending: isSendApplicationLoading } =
    useMutation({
      mutationKey: ['send-application'],
      mutationFn: (params: SendApplicationParams) =>
        ApplicationService.sendApplication(params),
    });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormFields>({
    defaultValues: {
      name: initialName || '',
      phone: formatPhoneNumber(initialPhone || ''),
      email: initialEmail || '',
    },
  });

  const onSubmit = async (data: FormFields) => {
    if (redirectUrl) {
      const preparedUrl = prepareUrlForRedirect({
        name: data.name,
        phone: data.phone,
        email: data.email,
        redirectUrl: redirectUrl,
        initialSearchParams: initialUrlSearchParams,
      });
      const utmTagsFromCookies = getUtmTagsFromCookies();

      await Promise.all([
        storeRedirect({
          name: data.name,
          phone: getNumbersFromPhone(data.phone),
          email: data.email,
          person_info: {
            ...utmTagsFromCookies,
            event_url: pathname,
          },
        }),
        sendApplication({
          name: data.name,
          email: data.email,
          phone_number: data.phone,
          allow_newsletters: false,
          answers: {
            income: data.income,
            activity: data.activity,
          },
          person_info: {
            ...utmTagsFromCookies,
            event_url: pathname,
          },
        }),
      ]).then(() => router.push(preparedUrl));
    } else if (!isNoUrlAlertOpened) {
      setIsNoUrlAlertOpened(true);
      setTimeout(() => {
        setIsNoUrlAlertOpened(false);
      }, 5000);
    }
  };

  return (
    <Fragment>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full max-w-[480px] flex-col gap-8"
      >
        <section className="flex flex-col gap-4">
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
              type="text"
              placeholder="Как вас зовут?"
              className="font-semibold"
            />
          </FieldWrapper>
          <FieldWrapper errorMessage={errors.phone?.message}>
            <PhoneNumberInput<FormFields>
              name="phone"
              control={control}
              className="font-semibold"
            />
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
                  message: 'Такой адрес электронной почты не\u00A0подойдёт',
                },
              }}
              control={control}
              type="email"
              placeholder="Ваша электронная почта"
              className="font-semibold"
            />
          </FieldWrapper>
          <div className="flex w-full flex-col rounded-2xl bg-black/5">
            <p className="px-5 py-[18px] font-semibold md:text-lg">
              Ваш средний ежемесячный уровень дохода:
            </p>
            {incomeOptions.map((option, index) => (
              <Checkbox
                key={index}
                id={option}
                type="radio"
                value={option}
                isError={Boolean(errors.income)}
                labelClassName="px-5 py-[18px] font-semibold border-b border-black/5 last:border-none"
                {...register('income', { required: true })}
              >
                {option}
              </Checkbox>
            ))}
          </div>
          <div className="flex w-full flex-col rounded-2xl bg-black/5">
            <p className="px-5 py-[18px] font-semibold md:text-lg">
              Выберите, кто вы:
            </p>
            {activityOptions.map((option, index) => (
              <Checkbox
                key={index}
                id={option}
                type="radio"
                value={option}
                isError={Boolean(errors.activity)}
                labelClassName="px-5 py-[18px] font-semibold border-b border-black/5 last:border-none"
                {...register('activity', { required: true })}
              >
                {option}
              </Checkbox>
            ))}
          </div>
        </section>
        <Button
          size="lg"
          isLoading={isStoreRedirectPending || isSendApplicationLoading}
        >
          Продолжить
        </Button>
      </form>

      {/* No url alert */}
      <Alert
        type="warning"
        title="Не указана ссылка"
        isOpened={isNoUrlAlertOpened}
        onCancel={() => setIsNoUrlAlertOpened(false)}
      >
        Необходимо указать ссылку для&nbsp;перенаправления в&nbsp;параметрах
      </Alert>
    </Fragment>
  );
};

export default OrderForm;
