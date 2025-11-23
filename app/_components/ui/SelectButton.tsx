import { ForwardedRef, forwardRef, InputHTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

type SelectButtonProps = InputHTMLAttributes<HTMLInputElement> & {
  title: string;
  fieldsetClassName?: string;
};

const SelectButton = forwardRef(
  (props: SelectButtonProps, ref: ForwardedRef<HTMLInputElement>) => {
    const { id, title, className, fieldsetClassName, ...rest } = props;

    return (
      <fieldset
        className={cn(
          'group relative duration-200 hover:opacity-90',
          fieldsetClassName
        )}
      >
        <input
          id={id}
          ref={ref}
          className={cn(
            'peer pointer-events-none absolute opacity-0',
            className
          )}
          {...rest}
        />
        <label
          htmlFor={id}
          className="flex h-fit w-fit cursor-pointer select-none items-center justify-center rounded-full bg-white px-4 py-2 text-center text-base font-semibold text-black duration-200 peer-checked:bg-black peer-checked:text-white"
        >
          {title}
        </label>
      </fieldset>
    );
  }
);

SelectButton.displayName = 'SelectButton';

export default SelectButton;
