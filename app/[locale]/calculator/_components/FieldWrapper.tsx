import Image, { StaticImageData } from 'next/image';
import { HTMLAttributes, ReactNode } from 'react';

import cn from '@/_utils/basic/cn';

type FieldWrapperProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  image: StaticImageData;
  title: string;
  headerChildren?: ReactNode;
};

const FieldWrapper = (props: FieldWrapperProps) => {
  const { image, title, headerChildren, className, children, ...rest } = props;

  return (
    <div className={cn('flex w-full flex-col gap-6', className)} {...rest}>
      <header className="flex w-full items-center gap-3 px-4">
        <Image
          src={image}
          alt={title}
          width={48}
          height={48}
          quality={100}
          className="object-contain"
        />
        <div
          className={cn('flex h-full flex-col gap-1', {
            'items-center': !Boolean(headerChildren),
          })}
        >
          <h3 className="font-semibold md:text-lg">{title}</h3>
          {Boolean(headerChildren) && (
            <p className="text-sm text-black/60">{headerChildren}</p>
          )}
        </div>
      </header>
      {children}
    </div>
  );
};

export default FieldWrapper;
