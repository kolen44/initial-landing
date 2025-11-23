'use client';

import { useMutation } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';

import externalUrls from '@/_data/externalUrls';

import getUtmTagsFromCookies from '@/_utils/client/getUtmTagsFromCookies';
import urlSearchParamsToObject from '@/_utils/helpers/urlSearchParamsToObject';

import Button from '@/_components/ui/Button';
import Checkbox from '@/_components/ui/Checkbox';
import Input from '@/_components/ui/Input';
import PhoneNumberInput from '@/_components/ui/PhoneNumberInput';
import SelectButton from '@/_components/ui/SelectButton';
import TextArea from '@/_components/ui/TextArea';
import FieldWrapper from '@/_components/wrappers/FieldWrapper';

import ApplicationService, {
  SendApplicationParams,
} from '../../_services/application.service';

import FieldsWrapper from './FieldsWrapper';

type ApplicationFormProps = {
  successRedirectUrl?: string;
  submitButtonTitle?: string;
};

type FormFields = {
  name: string;
  phone: string;
  email: string;
  purpose: string;
  single_or_team: string;
  wishlist: Array<string>;
  experience: string;
  processPDAgrrement: boolean;
  allow_newsletters: boolean;
};

const purposeOptions = [
  'Я эксперт, блогер, предприниматель',
  'Я представитель b2b рынка',
  'Я копирайтер, смм. Хочу взять в\u00A0работу еще больше клиентов ',
  'Я новичок, хочу продавать услуги по созданию контента, но\u00A0еще этого не\u00A0делал',
];

const peopleAmountOptions = [
  'Буду пользоваться в\u00A0одиночку',
  'Буду пользоваться с\u00A0командой',
];

const desiredFunctionalityOptions = [
  'Распаковка',
  'Идеи для\u00A0контента',
  'ChatGPT',
  'Схемы прогревов',
  'Сториз',
  'Рилз',
  'Посты',
];

const ApplicationForm = (props: ApplicationFormProps) => {
  const {
    successRedirectUrl = '/application-submitted',
    submitButtonTitle = 'Оставить заявку',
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

        // Pass necessary data as url searchParams to redirect url
        const initialSearchParamsObject =
          urlSearchParamsToObject(initialSearchParams);
        const unitedSearchParams = new URLSearchParams({
          ...initialSearchParamsObject,
          ...userInfo,
          bot_url: externalUrls.newmeZapusk1,
        });

        router.push(`${successRedirectUrl}?${unitedSearchParams.toString()}`);
      },
    });

  const onSubmit = (data: FormFields) => {
    const {
      name,
      phone,
      email,
      allow_newsletters,
      purpose,
      single_or_team,
      wishlist,
      experience,
    } = data;

    const utmTagsFromCookies = getUtmTagsFromCookies();

    if (!isSendApplicationLoading) {
      sendApplication({
        name,
        email: email.trim(),
        phone_number: phone,
        allow_newsletters,
        answers: {
          purpose,
          single_or_team,
          wishlist,
          experience,
        },
        person_info: {
          ...utmTagsFromCookies,
          event_url: pathname,
        },
      });
    }
  };

  return (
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
        <FieldsWrapper>
          {purposeOptions.map((option, index) => (
            <Checkbox
              key={index}
              id={option}
              type="radio"
              value={option}
              labelClassName="px-5 py-[18px] font-semibold border-b border-black/5 last:border-none"
              {...register('purpose')}
            >
              {option}
            </Checkbox>
          ))}
        </FieldsWrapper>
        <FieldsWrapper>
          {peopleAmountOptions.map((option, index) => (
            <Checkbox
              key={index}
              id={option}
              type="radio"
              value={option}
              labelClassName="px-5 py-[18px] font-semibold border-b border-black/5 last:border-none"
              {...register('single_or_team')}
            >
              {option}
            </Checkbox>
          ))}
        </FieldsWrapper>
        <FieldsWrapper className="flex flex-col gap-4 px-5 py-[18px]">
          <div className="flex w-full flex-col">
            <h4 className="text-lg font-semibold">
              Какой функционал ждёте больше всего?
            </h4>
            <p className="text-sm font-medium text-black/40">
              Выберите один или несколько.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-1 gap-y-1.5">
            {desiredFunctionalityOptions.map((option, index) => (
              <SelectButton
                key={index}
                id={option}
                type="checkbox"
                value={option}
                title={option}
                {...register('wishlist')}
              />
            ))}
          </div>
        </FieldsWrapper>
        <FieldsWrapper className="px-5 py-[18px]">
          <TextArea
            placeholder={
              'Напишите здесь, пользовались ли уже сервисами с\u00A0искусственным интеллектом? Чего не\u00A0хватило? Что\u00A0не понравилось?'
            }
            className="text-lg font-semibold"
            {...register('experience')}
          />
        </FieldsWrapper>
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
  );
};

export default ApplicationForm;
