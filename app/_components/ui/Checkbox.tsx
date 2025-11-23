import {
  ForwardedRef,
  forwardRef,
  InputHTMLAttributes,
  ReactNode,
} from 'react';

import cn from '@/_utils/basic/cn';

import FilledCircle from '/public/icons/filledCircle.svg';
import FilledCircleCheck from '/public/icons/filledCircleCheck.svg';

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  labelClassName?: string;
  emptyCircleClassName?: string;
  isError?: boolean;
  children: ReactNode;
};

const Checkbox = forwardRef(
  (props: CheckboxProps, ref: ForwardedRef<HTMLInputElement>) => {
    const {
      id,
      labelClassName,
      emptyCircleClassName,
      isError,
      children,
      ...rest
    } = props;

    return (
      <label
        htmlFor={id}
        className={cn(
          'flex items-center gap-3 duration-200 hover:opacity-90 disabled:pointer-events-none',
          labelClassName,
          {
            'text-orange': isError,
          }
        )}
      >
        <input
          id={id}
          ref={ref}
          className="peer pointer-events-none absolute rounded opacity-0"
          {...rest}
        />
        <FilledCircleCheck className="hidden h-8 w-8 shrink-0 cursor-pointer fill-black peer-checked:block" />
        <FilledCircle
          className={cn(
            'block h-8 w-8 shrink-0 cursor-pointer fill-white peer-checked:hidden',
            emptyCircleClassName,
            {
              'fill-orange/10 stroke-orange': isError,
            }
          )}
        />
        {children}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
