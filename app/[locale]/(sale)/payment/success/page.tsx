import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import externalUrls from '@/_data/externalUrls';

import { buttonVariants } from '@/_components/ui/Button';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import clappingHands from '/public/images/clappingHands.png';

type PageProps = {
  searchParams?: {
    [key: string]: string;
  };
};

const Page = (props: PageProps) => {
  const { searchParams } = props;

  let successLink = externalUrls.appLogin;

  if (searchParams && Object.keys(searchParams).length > 0) {
    const urlSearchParams = new URLSearchParams(searchParams);

    successLink += `?${urlSearchParams.toString()}`;

    if (urlSearchParams.has('auto')) {
      redirect(successLink);
    }
  }

  return (
    <MainWrapper>
      <section className="flex max-w-[480px] flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-4">
          <Image
            src={clappingHands}
            className="h-[120px] w-[120px] object-contain"
            alt="Clapping hands"
          />
          <h1 className="text-center text-2xl font-bold">
            Оплата прошла успешно
          </h1>
        </div>
        <Link href={successLink} className={buttonVariants({ size: 'lg' })}>
          Продолжить
        </Link>
      </section>
    </MainWrapper>
  );
};

export default Page;
