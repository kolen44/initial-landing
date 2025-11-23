import { cva, VariantProps } from 'class-variance-authority';

import SpinnerIcon from '/public/icons/spinner.svg';

export const spinnerVariants = cva('animate-spin', {
  variants: {
    size: {
      base: 'h-6 w-6',
    },
    color: {
      black: 'fill-black',
      gray: 'fill-black/20',
      white: 'fill-white',
    },
  },
  defaultVariants: {
    size: 'base',
    color: 'white',
  },
});

type SpinnerProps = VariantProps<typeof spinnerVariants> & {
  className?: string;
};

const Spinner = (props: SpinnerProps) => {
  const { size, color, className } = props;

  return (
    <SpinnerIcon className={spinnerVariants({ size, color, className })} />
  );
};

export default Spinner;
