import Image, { StaticImageData } from 'next/image';
import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

type InputDataCardProps = HTMLAttributes<HTMLDivElement> & {
  image: StaticImageData;
  formattedNumber: string;
  units: string;
};

const InputDataCard = (props: InputDataCardProps) => {
  const { image, formattedNumber, units, className, children, ...rest } = props;

  return (
    <div
      className={cn(
        'flex flex-col justify-between gap-4 rounded-[32px] bg-black/5 p-6',
        className
      )}
      {...rest}
    >
      <Image
        src={image}
        width={64}
        height={64}
        quality={100}
        alt="Feature image"
        className="object-contain"
      />
      <p className="mb-auto font-semibold text-black/60 md:text-lg">
        {children}
      </p>
      <h3 className="mt-auto text-[36px] font-black leading-[44px]">
        {formattedNumber}
      </h3>
      <p className="font-semibold text-black/60 md:text-lg">{units}</p>
    </div>
  );
};

export default InputDataCard;
