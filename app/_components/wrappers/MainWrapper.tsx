import { ReactNode } from 'react';

import cn from '@/_utils/basic/cn';

type MainWrapperProps = {
  className?: string;
  children: ReactNode;
};

const MainWrapper = (props: MainWrapperProps) => {
  const { className, children } = props;

  return (
    <main
      className={cn(
        'flex h-full w-full max-w-[1088px] flex-1 flex-col items-center justify-center px-5 md:px-8',
        className
      )}
    >
      {children}
    </main>
  );
};

export default MainWrapper;
