'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import omit from '@/_utils/basic/omit';

import useSupportUrl from '@/_hooks/useSupportUrl';

import Alert from '@/_components/ui/Alert';
import Button from '@/_components/ui/Button';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import moneyEggDesktop from '/public/images/moneyEggDesktop.png';
import moneyEggMobile from '/public/images/moneyEggMobile.png';

type PageProps = {
  searchParams: {
    name?: string;
    email?: string;
    phone?: string;
    bot_url?: string;
  };
};

const Page = (props: PageProps) => {
  const { searchParams } = props;

  const supportUrl = useSupportUrl();

  const router = useRouter();

  const redirectTimeout = useRef<NodeJS.Timeout>();

  const [isNotEnoughDataALertOpened, setIsNotEnoughDataALertOpened] =
    useState(false);

  const redirectToBot = () => {
    const { email, bot_url } = searchParams;

    if (email && bot_url) {
      const telegramLinkSearchParams = new URLSearchParams({
        ...omit(searchParams, ['bot_url']),
        gc_user_id: email,
      });
      const redirectLink = `${bot_url}?${telegramLinkSearchParams.toString()}`;

      router.push(redirectLink);
    } else if (!isNotEnoughDataALertOpened) {
      setIsNotEnoughDataALertOpened(true);
    }
  };

  // useEffect(() => {
  //   redirectTimeout.current = setTimeout(() => {
  //     redirectToBot();
  //   }, 5000);

  //   return () => {
  //     clearTimeout(redirectTimeout.current);
  //   };
  // }, [searchParams]);

  return (
    <MainWrapper className="py-10">
      <section className="flex max-w-[480px] flex-col items-center gap-4">
        <Image
          src={moneyEggDesktop}
          alt="Money egg"
          className="hidden h-auto w-full max-w-[200px] object-contain md:block"
        />
        <Image
          src={moneyEggMobile}
          alt="Money egg"
          className="block h-auto w-full max-w-[120px] object-contain md:hidden"
        />{' '}
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-center text-xl font-bold md:text-2xl">
            Ура! Вы&nbsp;на&nbsp;марафоне Генератор денег!
          </h1>
          <br />
          <div className="font-medium md:text-lg">
            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;Почему я&nbsp;за&nbsp;вас
              так&nbsp;радуюсь? Да потому что&nbsp;считаю, что&nbsp;этот марафон
              вообще нужно выдавать в&nbsp;роддоме как инструкцию
              к&nbsp;деньгам, которую нам забыли выдать при&nbsp;рождении.
            </p>
            <br />
            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;Ведь сейчас генератор денег и&nbsp;главный
              денежный навык — это&nbsp;создание контента. Зажмурьтесь
              и&nbsp;представьте все, чего вы&nbsp;хотите. Представили? Путь
              к&nbsp;этому лежит через контент. И&nbsp;первые результаты можно
              получить уже этим летом!
            </p>
            <br />
            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;30 июля, 31 июля, 1 августа в&nbsp;18:00
              я&nbsp;буду передавать эти сакральные знания. И&nbsp;продавать
              доступ к&nbsp;Ньюми. Сервису, делать контент через который легко,
              как... как... даже не&nbsp;знаю с&nbsp;чем сравнить. Очень легко,
              короче.
            </p>
            <br />
          </div>
          {/* {searchParams.bot_url && (
            <p className="text-center text-black/60">
              Через 5 секунд вы&nbsp;будете перенаправлены в&nbsp;бота, где
              будете получать уведомления. Если этого не&nbsp;произошло, нажмите
              на&nbsp;кнопку ниже.
            </p>
          )} */}
        </div>
        <Button
          onClick={redirectToBot}
          className="sticky bottom-4 w-full shadow-lg"
        >
          Перейти в бот
        </Button>
      </section>

      {/* Not enough data alert */}
      {/* <Alert
        title="Недостаточно данных"
        isOpened={isNotEnoughDataALertOpened}
        onCancel={() => setIsNotEnoughDataALertOpened(false)}
      >
        Не&nbsp;удалось выполнить запрос на&nbsp;перенаправление в&nbsp;бота,
        так как&nbsp;ссылка несодержит требуемых параметров. Пожалуйста,
        обратитесь в&nbsp;
        <Link
          href={supportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          службу заботы
        </Link>
        .
      </Alert> */}
    </MainWrapper>
  );
};

export default Page;
