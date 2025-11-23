import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  className?: string;
};

const Skeleton = (props: SkeletonProps) => {
  const { className, ...rest } = props;

  return (
    <div {...rest} className={cn('animate-pulse bg-black/10', className)} />
  );
};

export default Skeleton;
