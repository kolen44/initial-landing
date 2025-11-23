'use client';

import Image from 'next/image';
import Link from 'next/link';

import externalUrls from '@/_data/externalUrls';

import { buttonVariants } from '@/_components/ui/Button';
import Section from '@/_components/ui/Section';

import TelegramIcon from '/public/icons/telegram.svg';
import ctaGradient from '/public/images/ctaGradient.png';

const CTA = () => {
  return (
    <Section verticalSpacing="lg" contentWrapperClassName="relative gap-10">
      <div className="flex flex-col items-center gap-2">
        <h1 className="max-w-lg text-center text-2xl font-bold md:text-4xl">
          Следите за Ньюми
        </h1>
        <p className="max-w-sm text-center text-base font-medium">
          Подписывайтесь на&nbsp;Ньюми в&nbsp;социальных сетях и&nbsp;узнавайте
          новое раньше всех
        </p>
      </div>
      <Link
        href={externalUrls.newmeTelegram}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({
          variant: 'custom',
          size: 'lg',
          className:
            'w-full gap-3 bg-[#20A4E3] font-semibold text-white md:w-fit',
        })}
      >
        <TelegramIcon className="h-6 w-6 fill-white" />
        Следить в&nbsp;Telegram
      </Link>

      <Image
        src={ctaGradient}
        unoptimized={true}
        alt="Background gradient"
        className="absolute inset-x-0 top-[45%] -z-10 -translate-y-1/2"
      />
    </Section>
  );
};

export default CTA;
