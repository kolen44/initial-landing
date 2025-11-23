import Image, { StaticImageData } from 'next/image';
import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

type FeatureProps = HTMLAttributes<HTMLDivElement> & {
  image: StaticImageData;
  description: string;
  descriptionClassName?: string;
};

const Feature = (props: FeatureProps) => {
  const { image, description, descriptionClassName, className, ...rest } =
    props;

  return (
    <div
      className={cn(
        'flex flex-col items-center gap-2 md:items-start',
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
      <p
        dangerouslySetInnerHTML={{ __html: description }}
        className={cn(
          'text-center text-lg font-medium text-black/60 md:text-left',
          descriptionClassName
        )}
      />
    </div>
  );
};

export default Feature;
