import Image, { StaticImageData } from 'next/image';
import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  badgeTitle?: string | null;
  priceString: string;
  priceDescription?: string | null;
  priceDescriptionClassName?: string;
  description: string | null;
  backgroundImage?: StaticImageData;
};

const Card = (props: CardProps) => {
  const {
    title,
    badgeTitle,
    priceString,
    priceDescription,
    priceDescriptionClassName,
    description,
    backgroundImage,
    className,
    children,
    ...rest
  } = props;

  return (
    <div
      className={cn(
        'relative flex w-full flex-col gap-4 rounded-3xl px-5 py-8 md:px-8',
        {
          'bg-[#F2F2F2]': !Boolean(backgroundImage),
        },
        className
      )}
      {...rest}
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-4">
          <h4 className="text-2xl font-bold md:text-4xl">{priceString}</h4>
          {badgeTitle && (
            <div className="flex h-fit w-fit items-center justify-center rounded-full bg-[#F96CF4] px-2 py-1 text-base font-bold text-white md:px-4 md:py-2 md:text-xl">
              {badgeTitle}
            </div>
          )}
        </div>
        <p
          className={cn(
            'text-sm font-medium text-black/60',
            priceDescriptionClassName
          )}
        >
          {priceDescription}
        </p>
      </div>
      <div className="flex w-full flex-col gap-2">{children}</div>
      {description && (
        <p
          className="whitespace-pre-line py-2 font-medium leading-8"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      )}
      {backgroundImage && (
        <Image
          src={backgroundImage}
          priority={true}
          fill={true}
          alt="Background image"
          className="-z-10 rounded-3xl object-cover"
        />
      )}
    </div>
  );
};

export default Card;
