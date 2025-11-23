'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import externalUrls from '@/_data/externalUrls';

import useSupportUrl from '@/_hooks/useSupportUrl';

import Alert from '@/_components/ui/Alert';
import Button from '@/_components/ui/Button';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import clappingHands from '/public/images/clappingHands.png';

type PageProps = {
  searchParams: {
    name?: string;
    email?: string;
    phone?: string;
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
    const { email } = searchParams;

    if (email) {
      const telegramLinkSearchParams = new URLSearchParams({
        ...searchParams,
        gc_user_id: email,
      });
      const redirectLink = `${externalUrls.newmeZapusk1}?${telegramLinkSearchParams.toString()}`;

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
    <MainWrapper>
      <section className="flex max-w-[480px] flex-col items-center gap-4">
        <Image
          src={clappingHands}
          className="h-[120px] w-[120px] object-contain"
          alt="Clapping hands"
        />
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-center text-2xl font-bold">
            Ваша заявка принята!
          </h1>
          {/* <p className="text-center text-black/60">
            Через 5 секунд вы будете перенаправлены в бота, где будете получать
            уведомления. Если этого не произошло, нажмите на кнопку ниже.
          </p> */}
        </div>
        {/* <Button onClick={redirectToBot}>Перейти в бота</Button> */}
      </section>

      {/* Not enough data alert */}
      {/* <Alert
        title="Недостаточно данных"
        isOpened={isNotEnoughDataALertOpened}
        onCancel={() => setIsNotEnoughDataALertOpened(false)}
      >
        Не удалось выполнить запрос на перенаправление в бота, так как ссылка не
        содержит требуемых параметров. Пожалуйста, обратитесь в{' '}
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
