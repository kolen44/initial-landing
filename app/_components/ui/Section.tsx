import { cva, VariantProps } from 'class-variance-authority';
import { HTMLAttributes, ReactNode } from 'react';

import cn from '@/_utils/basic/cn';

export const sectionVariants = cva('flex w-full flex-col items-center', {
  variants: {
    verticalSpacing: {
      md: 'py-10',
      lg: 'py-8 md:py-20',
    },
  },
  defaultVariants: {
    verticalSpacing: 'md',
  },
});

type SectionProps = VariantProps<typeof sectionVariants> &
  HTMLAttributes<HTMLElement> & {
    title?: string;
    subtitle?: string;
    contentWrapperId?: string;
    headerClassName?: string;
    titleClassName?: string;
    subtitleClassName?: string;
    contentWrapperClassName?: string;
    className?: string;
    children?: ReactNode;
  };

const Section = (props: SectionProps) => {
  const {
    verticalSpacing,
    title,
    subtitle,
    contentWrapperId,
    headerClassName,
    titleClassName,
    subtitleClassName,
    contentWrapperClassName,
    className,
    children,
    ...rest
  } = props;

  return (
    <section
      className={sectionVariants({ verticalSpacing, className })}
      {...rest}
    >
      {(title || subtitle) && (
        <div
          className={cn('flex flex-col items-center gap-2', headerClassName)}
        >
          {title && (
            <h2
              className={cn(
                'whitespace-pre-line text-center text-2xl font-extrabold md:text-4xl md:leading-[56px]',
                titleClassName
              )}
            >
              {title}
            </h2>
          )}
          {subtitle && (
            <h3
              className={cn(
                'whitespace-pre-line text-center text-xl font-semibold text-black/30 md:text-3xl',
                subtitleClassName
              )}
            >
              {subtitle}
            </h3>
          )}
        </div>
      )}
      <div
        id={contentWrapperId}
        className={cn(
          'flex w-full flex-col items-center',
          contentWrapperClassName
        )}
      >
        {children}
      </div>
    </section>
  );
};

export default Section;
