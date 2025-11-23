'use client';

import { ForwardedRef, InputHTMLAttributes, forwardRef } from 'react';

import cn from '@/_utils/basic/cn';

import TariffBadge from './Badge';

type SelectButtonProps = InputHTMLAttributes<HTMLInputElement> & {
  tariffName: string;
  priceString: string;
  description: string;
  badgeTitle?: string | null;
  badgeTitle2?: string | null;
  currentValue: string;
};

const SelectButton = forwardRef(
  (props: SelectButtonProps, ref: ForwardedRef<HTMLInputElement>) => {
    const {
      id,
      tariffName,
      priceString,
      description,
      badgeTitle,
      badgeTitle2,
      currentValue,
      value,
      className,
      ...rest
    } = props;

    return (
      <label
        htmlFor={id}
        className={cn(
          'flex w-full cursor-pointer flex-col gap-8 rounded-xl border-2 px-5 py-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.1)] duration-200',
          className,
          {
            'border-black': value === currentValue,
            'border-transparent': value !== currentValue,
          }
        )}
      >
        <div className="flex flex-col gap-2">
          {((badgeTitle && badgeTitle.length > 0) ||
            (badgeTitle2 && badgeTitle2.length > 0)) && (
            <div className="flex flex-wrap gap-1">
              {badgeTitle && badgeTitle.length > 0 && (
                <TariffBadge title={badgeTitle} />
              )}
              {badgeTitle2 && badgeTitle2.length > 0 && (
                <TariffBadge title={badgeTitle2} className="bg-[#0AF]" />
              )}
            </div>
          )}

          <h3 className="truncate font-semibold">{tariffName}</h3>
        </div>

        <div className="flex flex-col">
          <h2 className="text-xl font-semibold">{priceString}</h2>
          {description && description.length > 0 && (
            <p className="text-sm text-black/60">{description}</p>
          )}
        </div>

        <input
          ref={ref}
          id={id}
          type="radio"
          value={value}
          className="peer absolute opacity-0"
          {...rest}
        />
      </label>
    );
  }
);

SelectButton.displayName = 'SelectButton';

export default SelectButton;
