import { motion, MotionProps } from 'framer-motion';

import cn from '@/_utils/basic/cn';

type ModalWrapperProps = MotionProps & {
  className?: string;
  children: React.ReactNode;
};

const ModalWrapper = (props: ModalWrapperProps) => {
  const { className, children } = props;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className={cn('fixed inset-0 z-40 overflow-auto', className)}
    >
      {children}
    </motion.div>
  );
};

export default ModalWrapper;
