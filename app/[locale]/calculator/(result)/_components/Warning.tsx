import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

import WarningIcon from '/public/icons/warning.svg';

const Warning = (props: HTMLAttributes<HTMLDivElement>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'flex w-full flex-col gap-3 rounded-[32px] bg-black/5 p-6 md:flex-row md:gap-6 md:p-10',
        className
      )}
      {...rest}
    >
      <WarningIcon className="h-auto w-16 shrink-0 md:w-[109px]" />
      <div className="flex w-full flex-col gap-2">
        <h4 className="text-lg font-bold md:text-xl">Внимание!</h4>
        <p className="font-medium text-black/60 md:text-lg">
          Это не&nbsp;точный прогноз, а&nbsp;простейший расчёт для&nbsp;того,
          чтобы решить, какой продукт скорее поможет достичь вашей цели.
        </p>
      </div>
    </div>
  );
};

export default Warning;
