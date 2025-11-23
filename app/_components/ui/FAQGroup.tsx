'use client';

import { HTMLAttributes, useState } from 'react';

import cn from '@/_utils/basic/cn';

import MinusIcon from '/public/icons/minus.svg';
import PlusIcon from '/public/icons/plus.svg';

type FAQGroupProps = HTMLAttributes<HTMLDivElement>;

type FAQGroupItemProps = HTMLAttributes<HTMLDivElement> & {
  isInitiallyOpened?: boolean;
  question: string;
};

export const FAQGroup = (props: FAQGroupProps) => {
  const { title, className, children, ...rest } = props;

  return (
    <div
      className={cn(
        'flex w-full flex-col items-start gap-5 rounded-[40px] bg-black/5 p-6 lg:flex-row lg:gap-10 lg:p-10',
        className
      )}
      {...rest}
    >
      {title && (
        <div className="flex w-full flex-col gap-4 lg:max-w-[340px]">
          <h3 className="text-2xl font-extrabold lg:text-3xl">{title}</h3>
        </div>
      )}
      <ul className="w-full">{children}</ul>
    </div>
  );
};

export const FAQGroupItem = (props: FAQGroupItemProps) => {
  const { isInitiallyOpened = false, question, children } = props;

  const [isAnswerOpened, setIsAnswerOpened] =
    useState<boolean>(isInitiallyOpened);

  return (
    <li className="flex w-full items-start gap-4 border-b border-black/5 py-6 last:border-none">
      <button onClick={() => setIsAnswerOpened((prev) => !prev)}>
        {isAnswerOpened ? (
          <MinusIcon className="h-7 w-7 fill-black" />
        ) : (
          <PlusIcon className="h-7 w-7 fill-black" />
        )}
      </button>
      <div className="flex w-full flex-col gap-2">
        <p
          onClick={() => setIsAnswerOpened((prev) => !prev)}
          className="w-full cursor-pointer select-none text-left text-lg font-semibold"
        >
          {question}
        </p>
        {isAnswerOpened && (
          <div className="w-full whitespace-pre-line text-base font-medium">
            {children}
          </div>
        )}
      </div>
    </li>
  );
};
