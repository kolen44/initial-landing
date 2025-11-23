'use client';

import { ForwardedRef, HTMLAttributes, forwardRef } from 'react';

import cn from '@/_utils/basic/cn';

export type BannerProps = HTMLAttributes<HTMLElement> & {
  contentWrapperClassName?: string;
};

const Banner = forwardRef(
  (props: BannerProps, ref: ForwardedRef<HTMLElement>) => {
    const { className, contentWrapperClassName, children } = props;

    return (
      <section
        ref={ref}
        className={cn(
          'flex w-full items-center justify-center gap-4 px-4 py-3 md:px-6 md:py-2',
          className
        )}
      >
        <div
          className={cn(
            'flex w-full max-w-7xl items-center justify-center gap-4',
            contentWrapperClassName
          )}
        >
          {children}
        </div>
      </section>
    );
  }
);

Banner.displayName = 'BannerWrapper';

export default Banner;
