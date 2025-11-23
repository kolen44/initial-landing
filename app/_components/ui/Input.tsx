import { ForwardedRef, InputHTMLAttributes, forwardRef } from 'react';
import {
  FieldValues,
  Path,
  RegisterOptions,
  Control,
  useController,
} from 'react-hook-form';

import cn from '@/_utils/basic/cn';

export type InputControlProps = InputHTMLAttributes<HTMLInputElement> & {
  isError?: boolean;
};

export type InputProps<T extends FieldValues> = Omit<
  InputControlProps,
  'name' | 'isError'
> & {
  name: Path<T>;
  rules?: Omit<
    RegisterOptions<T, Path<T>>,
    'disabled' | 'valueAsNumber' | 'valueAsDate' | 'setValueAs'
  >;
  control: Control<T>;
};

export const InputControl = forwardRef(
  (props: InputControlProps, ref: ForwardedRef<HTMLInputElement>) => {
    const { value, isError, className, ...rest } = props;

    return (
      <input
        ref={ref}
        value={value ?? ''}
        className={cn(
          'w-full truncate rounded-xl border px-5 py-4 text-md outline-none placeholder:text-black/50',
          className,
          {
            'border-orange bg-orange/10': isError,
            'border-transparent bg-black/5': !isError,
          }
        )}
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

  return <InputControl {...field} isError={Boolean(errors[name])} {...rest} />;
};

export default Input;
