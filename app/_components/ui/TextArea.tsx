import { ForwardedRef, forwardRef } from 'react';
import TextareaAutosize, {
  TextareaAutosizeProps,
} from 'react-textarea-autosize';

import cn from '@/_utils/basic/cn';

export type TextAreaProps = TextareaAutosizeProps & {
  hasTooltip?: boolean;
  tooltipTitle?: string;
  insideAccordion?: boolean;
  accordionExpanded?: boolean;
  isError?: boolean;
};

const TextArea = forwardRef(
  (props: TextAreaProps, ref: ForwardedRef<HTMLTextAreaElement>) => {
    const { minRows = 4, maxRows = 7, maxLength, className, ...rest } = props;

    return (
      <TextareaAutosize
        ref={ref}
        minRows={minRows}
        maxRows={maxRows}
        maxLength={maxLength}
        className={cn(
          'h-full w-full resize-none overflow-auto border-none bg-transparent text-base outline-none placeholder:text-black/30',
          className
        )}
        {...rest}
      />
    );
  }
);

TextArea.displayName = 'TextArea';

export default TextArea;
