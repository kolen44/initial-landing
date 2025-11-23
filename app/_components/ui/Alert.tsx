import { cva, VariantProps } from 'class-variance-authority';
import { AnimatePresence, motion } from 'framer-motion';
import { ReactNode } from 'react';

import cn from '@/_utils/basic/cn';

import CrossCircleFilledIcon from '/public/icons/crossCircleFilled.svg';

export const alertVariants = cva(
  'flex w-full justify-between gap-8 rounded-lg px-4 py-3 shadow-lg',
  {
    variants: {
      type: {
        info: 'bg-black',
        error: 'bg-red-500',
        warning: 'bg-amber-500',
        success: 'bg-green-500',
      },
    },
    defaultVariants: {
      type: 'info',
    },
  }
);

type AlertProps = VariantProps<typeof alertVariants> & {
  title: string;
  isOpened?: boolean;
  onCancel: () => void;
  children?: ReactNode;
};

const Alert = (props: AlertProps) => {
  const { title, type, isOpened, onCancel, children } = props;

  return (
    <AnimatePresence>
      {isOpened && (
        <motion.div
          role="alert"
          initial={{ y: 40, opacity: 0, left: '50%', x: '-50%' }}
          animate={{ y: 56, opacity: 1, left: '50%', x: '-50%' }}
          exit={{ y: 40, opacity: 0, left: '50%', x: '-50%' }}
          transition={{ duration: 0.2 }}
          className="fixed top-0 z-50 flex w-full max-w-[540px] justify-center px-5 lg:px-6"
        >
          <div
            className={cn(alertVariants({ type }), {
              'items-center': !Boolean(children),
            })}
          >
            <div className="flex h-fit w-fit flex-col ">
              <p className="line-clamp-2 text-sm font-semibold text-white">
                {title}
              </p>
              <div className="text-sm text-white/60">{children}</div>
            </div>
            <button
              aria-label="Закрыть сообщение"
              onClick={onCancel}
              className="h-fit w-fit rounded-full"
            >
              <CrossCircleFilledIcon className="h-6 w-6 fill-white/40" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Alert;
