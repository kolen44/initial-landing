import { ReactNode } from 'react';

import cn from '@/_utils/basic/cn';

type TitleProps = {
  active: boolean;
  children: ReactNode;
};

const Title = (props: TitleProps) => {
  const { active, children } = props;

  return (
    <p
      className={cn(
        'w-[270px] text-center text-[24px] font-bold leading-[32px] duration-300 ease-in-out sm:w-[370px] sm:text-[32px] sm:leading-[40px] lg:text-left',
        {
          'opacity-100': active,
          'opacity-40': !active,
        }
      )}
    >
      {children}
    </p>
  );
};

export default Title;
