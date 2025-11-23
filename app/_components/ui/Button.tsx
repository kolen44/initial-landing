import { VariantProps, cva } from 'class-variance-authority';
import { ButtonHTMLAttributes, ForwardedRef, forwardRef } from 'react';

import cn from '@/_utils/basic/cn';

import Spinner from './Spinner';

export const buttonVariants = cva(
  'flex items-center justify-center rounded-2xl font-semibold duration-200 hover:opacity-90 active:opacity-90 disabled:pointer-events-none disabled:bg-black/10 disabled:text-black/30',
  {
    variants: {
      variant: {
        primary: 'bg-black text-white',
        secondary: 'bg-black/5 text-black',
        tertiary: 'border-2 border-black text-black',
        custom: '',
      },
      size: {
        sm: 'min-h-10 px-6 text-base',
        md: 'min-h-12 px-5 text-base',
        lg: 'min-h-14 px-5 py-3 text-md',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    isLoading?: boolean;
  };

const Button = forwardRef(
  (props: ButtonProps, ref: ForwardedRef<HTMLButtonElement>) => {
    const { variant, size, isLoading, className, children, ...rest } = props;

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className, {
          'pointer-events-none opacity-75': isLoading,
        })}
        {...rest}
      >
        {isLoading ? <Spinner /> : children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
