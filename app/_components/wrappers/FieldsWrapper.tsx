import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

type FieldsWrapperProps = HTMLAttributes<HTMLDivElement>;

const FieldsWrapper = (props: FieldsWrapperProps) => {
  const { className, children } = props;

  return (
    <div className={cn('flex flex-col rounded-2xl bg-black/5', className)}>
      {children}
    </div>
  );
};

export default FieldsWrapper;
