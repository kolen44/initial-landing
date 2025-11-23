import { motion } from 'framer-motion';
import { ReactNode, useEffect, useRef } from 'react';
import { useOnClickOutside } from 'usehooks-ts';

import cn from '@/_utils/basic/cn';

import useOnKeyPress from '@/_hooks/useOnKeyPress';

import ModalWrapper from '../wrappers/ModalWrapper';

type ModalProps = {
  onClose: () => void;
  className?: string;
  children: ReactNode;
};

const Modal = (props: ModalProps) => {
  const { onClose, className, children } = props;

  const modalRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(modalRef, onClose);

  // Close modal on escape key press
  useOnKeyPress(['Escape'], () => {
    onClose();
  });

  // Remove scroll when modal is opened
  useEffect(() => {
    document.body.style.paddingRight = `${
      window.innerWidth - document.body.clientWidth
    }px`;
    document.body.style.overflowY = 'hidden';

    return () => {
      document.body.style.paddingRight = '0';
      document.body.style.overflowY = 'unset';
    };
  }, []);

  return (
    <ModalWrapper className="flex h-full w-full items-center justify-center bg-black/40 p-2">
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          y: 0,
          opacity: 1,
          scale: 1,
          transition: {
            stiffness: 400,
            damping: 30,
            type: 'spring',
          },
        }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2 }}
        className={cn('relative z-50 m-auto', className)}
      >
        {children}
      </motion.div>
    </ModalWrapper>
  );
};

export default Modal;
