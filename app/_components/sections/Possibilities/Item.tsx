import Image, { StaticImageData } from 'next/image';

import cn from '@/_utils/basic/cn';

export type ItemProps = {
  title: string;
  image: StaticImageData;
  isTitleFirst?: boolean;
};

const Item = (props: ItemProps) => {
  const { title, image, isTitleFirst } = props;

  return (
    <div className="flex flex-col gap-8 px-5 md:grid md:grid-cols-2 md:gap-20">
      <Image
        src={image}
        className={cn('h-full w-full object-contain', {
          'md:order-2': isTitleFirst,
        })}
        alt="Possibilities image"
      />
      <div
        className={cn(
          'flex items-center text-center text-xl font-semibold md:text-left md:text-3xl',
          {
            'md:order-1': isTitleFirst,
          }
        )}
      >
        {title}
      </div>
    </div>
  );
};

export default Item;
