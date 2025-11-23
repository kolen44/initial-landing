import { cva, VariantProps } from 'class-variance-authority';
import { ForwardedRef, forwardRef, InputHTMLAttributes } from 'react';
import {
  FieldValues,
  useController,
  UseControllerProps,
} from 'react-hook-form';

import cn from '@/_utils/basic/cn';

const inputVariants = cva(
  'w-full rounded-2xl caret-black outline-none duration-200 placeholder:text-black/60',
  {
    variants: {
      size: {
        md: 'h-14 px-5 py-4 text-base',
        base: 'h-12 px-4 py-3 text-base',
        sm: 'h-10 px-4 py-2 text-base',
        xs: 'h-8 px-3 py-1.5 text-sm',
      },
    },
    defaultVariants: {
      size: 'base',
    },
  }
);

export type InputControlProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  keyof VariantProps<typeof inputVariants> | 'name' | 'defaultValue'
> &
  VariantProps<typeof inputVariants> & {
    isError?: boolean;
  };

type InputProps<T extends FieldValues> = Omit<InputControlProps, 'isError'> &
  UseControllerProps<T>;

export const InputControl = forwardRef(
  (props: InputControlProps, ref: ForwardedRef<HTMLInputElement>) => {
    const { size, value, isError, className, ...rest } = props;

    return (
      <input
        ref={ref}
        value={value ?? ''}
        className={cn(inputVariants({ size }), className, {
          'ring-2 ring-orange': isError,
          'truncate border border-black/10 focus:border-transparent focus:ring-2 focus:ring-black':
            !isError,
        })}
        {...rest}
      />
    );
  }
);

InputControl.displayName = 'InputControl';

const Input = <T extends FieldValues>(props: InputProps<T>) => {
  const { name, rules, control, ...rest } = props;

  const {
    field,
    formState: { errors },
  } = useController({
    name,
    rules,
    control,
  });

  return <InputControl isError={Boolean(errors[name])} {...field} {...rest} />;
};

export default Input;
