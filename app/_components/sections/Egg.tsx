'use client';

import { motion } from 'framer-motion';
import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

import Section from '@/_components/ui/Section';

type EggProps = HTMLAttributes<HTMLElement>;

const Egg = (props: EggProps) => {
  const { className, ...rest } = props;

  return (
    <Section
      verticalSpacing="lg"
      className={cn('md:pb-8', className)}
      {...rest}
    >
      <motion.video
        animate={{ y: [0, 24] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 0,
          ease: 'easeInOut',
          repeatType: 'reverse',
        }}
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        poster="/images/egg.png"
        className="z-10 h-80 w-80 overflow-hidden md:h-[480px] md:w-[480px]"
      >
        <source src="/videos/eggVideo.mp4" type="video/mp4" />
      </motion.video>
    </Section>
  );
};

export default Egg;
