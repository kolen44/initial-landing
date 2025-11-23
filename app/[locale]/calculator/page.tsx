'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChangeEvent, Fragment } from 'react';
import {
  Controller,
  ControllerRenderProps,
  Path,
  useForm,
} from 'react-hook-form';

import omit from '@/_utils/basic/omit';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
import Button from '@/_components/ui/Button';
import ValidationWrapper from '@/_components/wrappers/FieldWrapper';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import Dropdown from './_components/Dropdown';
import FieldWrapper from './_components/FieldWrapper';
import { InputControl } from './_components/Input';
import productTypes from './_data/productTypes';
import numberFormatter from './_utils/numberFormatter';
import parseNumber from './_utils/parseNumber';
import restoreCaretPosition from './_utils/restoreCaretPosition';

import greenCreditCard from '/public/images/greenCreditCard.png';
import greenMessageBubble from '/public/images/greenMessageBubble.png';
import greenSmartphone from '/public/images/greenSmartphone.png';
import greenSparkles from '/public/images/greenSparkles.png';

const priceHintTexts = [
  'Услуга — от\u00A030\u00A0000\u00A0руб.\u00A0/\u00A0мес.',
  'Консультация — от\u00A03\u00A0000\u00A0руб.',
  'Наставничество — от\u00A020\u00A0000\u00A0руб.',
  'Онлайн-проект — от\u00A05\u00A0000\u00A0руб.',
  'Онлайн-проект (профессия) — от\u00A030\u00A0000\u00A0руб.',
  'Сообщество / клуб / подписку — от\u00A01\u00A0500\u00A0руб.\u00A0/\u00A0мес.',
];

type FormFields = {
  financial_goal: string;
  product_type: string;
  price: string;
  blog_coverage: string;
};

const Page = () => {
  const router = useRouter();

  const {
    getValues,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormFields>({
    defaultValues: {
      financial_goal: '',
      product_type: '',
      price: '',
      blog_coverage: '',
    },
  });

  const handleNumberInputChange = (
    e: ChangeEvent<HTMLInputElement>,
    onChange: ControllerRenderProps['onChange']
  ) => {
    const newValue = e.currentTarget.value;
    const newValueDigits = newValue.replace(/\D/g, '');

    if (newValue && newValue.length > 0) {
      const newNumberValue = parseInt(newValueDigits);

      if (newNumberValue > 0) {
        const input = e.currentTarget;
        const oldValue = getValues(e.currentTarget.name as Path<FormFields>);
        const selectionStart = input.selectionStart || 0;
        const selectionEnd = input.selectionEnd || 0;
        const newFormattedValue = numberFormatter.format(newNumberValue);

        // Apply the new formatted value and restore the caret position
        onChange(newFormattedValue);
        restoreCaretPosition({
          input,
          oldValue: oldValue,
          newValue: newFormattedValue,
          selectionStart,
          selectionEnd,
        });
      } else {
        onChange('');
      }
    } else {
      onChange('');
    }
  };

  const onSubmit = (data: FormFields) => {
    const financialGoalNumberValue = parseNumber(data.financial_goal);
    const priceNumberValue = parseNumber(data.price);
    const blogCoverageNumberValue = parseNumber(data.blog_coverage);

    const salesGoal = Math.ceil(financialGoalNumberValue / priceNumberValue);
    const potentialSales = blogCoverageNumberValue * 2;

    const urlSearchParams = new URLSearchParams({
      financial_goal: numberFormatter.format(financialGoalNumberValue),
      sales_goal: numberFormatter.format(salesGoal),
      product_type: data.product_type,
      price: numberFormatter.format(priceNumberValue),
      blog_coverage: numberFormatter.format(blogCoverageNumberValue),
    });

    if (potentialSales >= salesGoal) {
      router.push(`/calculator/positive?${urlSearchParams.toString()}`);
    } else {
      router.push(`/calculator/negative?${urlSearchParams.toString()}`);
    }
  };

  return (
    <Fragment>
      <Header />
      <MainWrapper className="max-w-[720px] gap-14 !px-4 py-8 md:gap-20 md:py-16">
        <header className="flex w-full flex-col items-center gap-4">
          <h1 className="text-center text-2xl font-black md:text-5xl">
            Денежный
            <br />
            калькулятор
          </h1>
          <h2 className="text-center font-semibold text-black/60 md:text-xl">
            Сколько <span className="text-[#04B25F]">на&nbsp;самом деле</span>{' '}
            нужно продаж для&nbsp;вашей финансовой цели?
          </h2>
        </header>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex w-full flex-col items-center gap-10 md:gap-12"
        >
          <FieldWrapper
            image={greenCreditCard}
            title={'Сколько вы\u00A0хотите заработать этим летом?'}
            headerChildren={<Fragment>Укажите в&nbsp;рублях</Fragment>}
          >
            <ValidationWrapper errorMessage={errors.financial_goal?.message}>
              <Controller
                name="financial_goal"
                rules={{
                  required: {
                    value: true,
                    message: 'Данное поле является обязательным',
                  },
                }}
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <InputControl
                    isError={Boolean(error)}
                    placeholder="100 000"
                    onChange={(e) => handleNumberInputChange(e, field.onChange)}
                    {...omit(field, ['onChange'])}
                  />
                )}
              />
            </ValidationWrapper>
          </FieldWrapper>

          <FieldWrapper
            image={greenMessageBubble}
            title={'Что\u00A0вы\u00A0будете продавать?'}
            headerChildren={
              <Fragment>
                Посмотрите{' '}
                <Link
                  href="https://t.me/+5xJqbU_bsdE0MGU6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black underline"
                >
                  первый день марафона Генератор денег
                </Link>
                , чтобы определиться
              </Fragment>
            }
          >
            <ValidationWrapper errorMessage={errors.product_type?.message}>
              <Dropdown
                size="md"
                name="product_type"
                rules={{
                  required: {
                    value: true,
                    message: 'Данное поле является обязательным',
                  },
                }}
                control={control}
                options={productTypes}
                emptyValueTitle="Не выбрано"
                emptyValuePlaceholder="Выберите тип"
              />
            </ValidationWrapper>
          </FieldWrapper>
          <FieldWrapper
            image={greenSparkles}
            title={'Сколько это\u00A0стоит?'}
            headerChildren={<Fragment>Укажите в&nbsp;рублях</Fragment>}
          >
            <ValidationWrapper errorMessage={errors.price?.message}>
              <Controller
                name="price"
                rules={{
                  required: {
                    value: true,
                    message: 'Данное поле является обязательным',
                  },
                }}
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <InputControl
                    isError={Boolean(error)}
                    placeholder="5 000"
                    onChange={(e) => handleNumberInputChange(e, field.onChange)}
                    {...omit(field, ['onChange'])}
                  />
                )}
              />
            </ValidationWrapper>
            <div className="mx-3 flex flex-col gap-2 border-l-2 border-[#7DF5BA] px-4">
              {priceHintTexts.map((text) => (
                <p className="text-sm text-black/30" key={text}>
                  {text}
                </p>
              ))}
            </div>
          </FieldWrapper>
          <FieldWrapper
            image={greenSmartphone}
            title={'Сколько людей вас читает в\u00A0вашем блоге?'}
            headerChildren={<Fragment>Ваш охват в&nbsp;соцсетях</Fragment>}
          >
            <ValidationWrapper errorMessage={errors.blog_coverage?.message}>
              <Controller
                name="blog_coverage"
                rules={{
                  required: {
                    value: true,
                    message: 'Данное поле является обязательным',
                  },
                }}
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <InputControl
                    isError={Boolean(error)}
                    placeholder="400"
                    onChange={(e) => handleNumberInputChange(e, field.onChange)}
                    {...omit(field, ['onChange'])}
                  />
                )}
              />
            </ValidationWrapper>
          </FieldWrapper>
          <Button
            size="lg"
            className="w-full md:mx-4 md:mb-4 md:mt-8 md:max-w-[360px]"
          >
            Посчитать
          </Button>
        </form>
      </MainWrapper>
      <Footer />
    </Fragment>
  );
};

export default Page;
