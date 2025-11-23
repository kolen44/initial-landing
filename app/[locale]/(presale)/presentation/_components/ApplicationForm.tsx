'use client';

import { useMutation } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Value as E164Number } from 'react-phone-number-input';

import externalUrls from '@/_data/externalUrls';

import getUtmTagsFromCookies from '@/_utils/client/getUtmTagsFromCookies';
import urlSearchParamsToObject from '@/_utils/helpers/urlSearchParamsToObject';

import Button from '@/_components/ui/Button';
import Checkbox from '@/_components/ui/Checkbox';
import Input from '@/_components/ui/Input';
import Section from '@/_components/ui/Section';
import FieldWrapper from '@/_components/wrappers/FieldWrapper';

import ApplicationService, {
  SendApplicationParams,
} from '../../_services/application.service';

import NewPhoneNumberInput from './PhoneNumberInput';

type ApplicationFormProps = {
  successRedirectUrl?: string;
  submitButtonTitle?: string;
};

export type FormFields = {
  name: string;
  phone: E164Number;
  email: string;
  income: string;
  processPDAgrrement: boolean;
  allow_newsletters: boolean;
};

const incomeOptions = [
  'До 50\u00A0000\u00A0руб.',
  '50\u00A0000\u00A0руб. — 100\u00A0000\u00A0руб.',
  '100\u00A0000\u00A0руб. — 300\u00A0000\u00A0руб.',
  '300\u00A0000\u00A0руб. — 500\u00A0000\u00A0руб.',
  '500\u00A0000\u00A0руб. — 1\u00A0млн.\u00A0руб.',
  'Больше 1\u00A0млн.\u00A0руб.',
];

const ApplicationForm = (props: ApplicationFormProps) => {
  const {
    successRedirectUrl = '/application-sent',
    submitButtonTitle = 'Занять место',
  } = props;

  const router = useRouter();
  const pathname = usePathname();

  const initialSearchParams = useSearchParams();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormFields>({ defaultValues: { phone: '' } });

  const { mutate: sendApplication, isPending: isSendApplicationLoading } =
    useMutation({
      mutationKey: ['send-application'],
      mutationFn: (params: SendApplicationParams) =>
        ApplicationService.sendApplication(params),
      onSuccess: (_, params) => {
        const userInfo = {
          name: params.name,
          email: params.email,
          phone: params.phone_number,
        };

        // Save primary user data to Cookies
        Object.entries(userInfo).forEach(([key, value]) => {
          Cookies.set(key, value);
        });

        // Marketing mistake fix
        const updatedSearchParams = new URLSearchParams(initialSearchParams);
        Array.from(updatedSearchParams.entries()).forEach(([key, value]) => {
          if (value.includes('?')) {
            const incorrectIndex = value.indexOf('?');
            const correctCurrentValue = value.substring(0, incorrectIndex);
            const newParams = new URLSearchParams(
              value.substring(incorrectIndex + 1)
            );

            updatedSearchParams.set(key, correctCurrentValue);
            Array.from(newParams.entries()).forEach(([key, value]) => {
              updatedSearchParams.set(key, value);
            });
          }
        });

        // Pass necessary data as url searchParams to redirect url
        const updatedSearchParamsObject =
          urlSearchParamsToObject(updatedSearchParams);
        const unitedSearchParams = new URLSearchParams({
          ...updatedSearchParamsObject,
          ...userInfo,
          bot_url: externalUrls.newmeZapusk1,
        });

        router.push(`${successRedirectUrl}?${unitedSearchParams.toString()}`);
      },
    });

  const onSubmit = (data: FormFields) => {
    const { name, phone, email, allow_newsletters, income } = data;

    const utmTagsFromCookies = getUtmTagsFromCookies();

    if (!isSendApplicationLoading) {
      sendApplication({
        name,
        email: email.trim(),
        phone_number: phone,
        allow_newsletters,
        answers: { income },
        person_info: {
          ...utmTagsFromCookies,
          event_url: pathname,
        },
      });
    }
  };

  return (
    <Section
      id="application-form"
      title="Регистрация"
      titleClassName="text-2xl md:text-3xl"
      className="max-w-[900px] gap-8 md:gap-16"
    >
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
                  message: 'Данное поле является обязательным',
                },
              }}
              control={control}
              type="text"
              placeholder="Как вас зовут?"
              className="font-semibold"
            />
          </FieldWrapper>
          {/* <FieldWrapper errorMessage={errors.phone?.message}>
            <PhoneNumberInput<FormFields>
              name="phone"
              control={control}
              className="font-semibold"
            />
          </FieldWrapper> */}
          <FieldWrapper errorMessage={errors.phone?.message}>
            <NewPhoneNumberInput<FormFields>
              name="phone"
              control={control}
              isError={Boolean(errors.phone)}
            />
          </FieldWrapper>
          <FieldWrapper errorMessage={errors.email?.message}>
            <Input
              name="email"
              rules={{
                required: {
                  value: true,
                  message: 'Данное поле является обязательным',
                },
                pattern: {
                  value:
                    /^\s*(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))\s*$/,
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
                labelClassName="px-5 py-[18px] font-semibold border-b border-black/5 last:border-none"
                {...register('income')}
              >
                {option}
              </Checkbox>
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-4 px-5">
          <Checkbox
            id="pdAgreement"
            type="checkbox"
            value={1}
            labelClassName="gap-4 text-black/30"
            emptyCircleClassName="fill-black/5"
            isError={Boolean(errors.processPDAgrrement)}
            {...register('processPDAgrrement', {
              required: true,
            })}
          >
            <div className="text-xs font-medium">
              Я&nbsp;даю{' '}
              <Link
                href="/html/data-processing-agreement-reg"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                согласие
              </Link>{' '}
              на&nbsp;обработку своих персональных данных в&nbsp;соответствии
              с&nbsp;
              <Link
                href="/html/data-processing"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                политикой обработки персональных данных пользователей
              </Link>
              .
            </div>
          </Checkbox>
          <Checkbox
            id="emailAgreement"
            type="checkbox"
            value={1}
            labelClassName="gap-4 text-xs font-medium text-black/30"
            emptyCircleClassName="fill-black/5"
            {...register('allow_newsletters')}
          >
            <div className="text-xs font-medium text-black/30">
              Я&nbsp;даю{' '}
              <Link
                href="/html/ads-agreement"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                согласие
              </Link>{' '}
              на&nbsp;получение рассылок об акциях, бонусах, подарках
              и&nbsp;рекламных материалов.
            </div>
          </Checkbox>
        </section>
        <Button size="lg" isLoading={isSendApplicationLoading}>
          {submitButtonTitle}
        </Button>
      </form>
    </Section>
  );
};

export default ApplicationForm;
