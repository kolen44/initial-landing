import Image from 'next/image';
import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

import moneyEggDesktop from '/public/images/moneyEggDesktop.png';
import moneyEggMobile from '/public/images/moneyEggMobile.png';

type HeroProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title: string;
  withoutEgg?: boolean;
};

const Hero = (props: HeroProps) => {
  const { title, withoutEgg, className, children, ...rest } = props;

  return (
    <section
      className={cn(
        'flex max-w-[720px] flex-col items-center gap-4 md:gap-6 md:px-4',
        className
      )}
      {...rest}
    >
      <h1 className="text-center text-2xl font-black md:text-4xl">{title}</h1>
      <p className="text-center text-lg font-semibold text-black/60 md:text-xl">
        {children}
      </p>
      {!withoutEgg && (
        <div className="flex w-full justify-center p-4 md:p-2">
          <Image
            src={moneyEggDesktop}
            alt="Money egg"
            className="hidden h-[200px] w-auto object-contain md:block"
          />
          <Image
            src={moneyEggMobile}
            alt="Money egg"
            className="block h-auto w-full max-w-[160px] object-contain md:hidden"
          />
        </div>
      )}
    </section>
  );
};

export default Hero;
