import { ReactNode } from 'react';

import cn from '@/_utils/basic/cn';

type FieldWrapperProps = {
  errorMessage?: string;
  className?: string;
  children: ReactNode;
};

const FieldWrapper = (props: FieldWrapperProps) => {
  const { errorMessage, className, children } = props;

  return (
    <fieldset className={cn('flex h-fit flex-col gap-2', className)}>
      {/* Fields */}
      {children}

      {/* Error message */}
      {errorMessage && (
        <p role="alert" className="px-4 text-sm text-orange">
          {errorMessage}
        </p>
      )}
    </fieldset>
  );
};

export default FieldWrapper;
