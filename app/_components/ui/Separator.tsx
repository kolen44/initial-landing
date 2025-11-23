import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

type SeparatorProps = HTMLAttributes<HTMLHRElement>;

const Separator = (props: SeparatorProps) => {
  const { className, ...rest } = props;

  return <hr className={cn('w-full text-black/5', className)} {...rest} />;
};

export default Separator;
