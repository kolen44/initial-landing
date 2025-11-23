import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

type DescriptionProps = HTMLAttributes<HTMLParagraphElement>;

const Description = (props: DescriptionProps) => {
  const { children, className, ...rest } = props;

  return (
    <p
      className={cn(
        'max-w-[720px] text-center text-xl font-semibold text-black/60 md:px-4 md:text-2xl',
        className
      )}
      {...rest}
    >
      {children}
    </p>
  );
};

export default Description;
