import { cva, VariantProps } from 'class-variance-authority';
import { AnimatePresence, motion } from 'framer-motion';
import { useState, useRef, useMemo } from 'react';
import {
  FieldValues,
  useController,
  UseControllerProps,
} from 'react-hook-form';
import { useOnClickOutside } from 'usehooks-ts';

import cn from '@/_utils/basic/cn';

import ChevronDownIcon from '/public/icons/chevronDown.svg';

const dropdownVariants = cva(
  'flex w-full cursor-pointer select-none items-center justify-between gap-x-5 rounded-2xl border border-black/10 bg-white outline-none ring-black duration-200 hover:border-black/20 focus:border-transparent focus:ring-2 active:border-transparent active:ring-2',
  {
    variants: {
      size: {
        md: 'h-14 px-4 text-base',
        base: 'h-12 px-4 text-base',
        sm: 'h-11 px-3 text-base',
        xs: 'h-8 px-2.5 text-sm',
      },
    },
    defaultVariants: {
      size: 'base',
    },
  }
);

type DropdownProps<T extends FieldValues> = VariantProps<
  typeof dropdownVariants
> &
  UseControllerProps<T> & {
    // Custom props
    options: Array<{ value: string; title: string }>;
    hasEditableOption?: boolean;
    emptyValueTitle: string;
    emptyValuePlaceholder: string;
    disabled?: boolean;
    triggerClassName?: string;
    dropdownClassName?: string;
    className?: string;
  };

const Dropdown = <T extends FieldValues>(props: DropdownProps<T>) => {
  const {
    name,
    rules,
    control,
    size,
    options,
    emptyValueTitle,
    emptyValuePlaceholder,
    disabled,
    triggerClassName,
    dropdownClassName,
    className,
  } = props;

  const {
    field: { ref, value, onChange, onBlur },
    formState: { errors },
  } = useController({
    name,
    rules,
    control,
  });

  const dropdownRef = useRef<HTMLDivElement>(null);

  const [isExpanded, setIsExpanded] = useState(false);

  // Close the dropdown if user clicked outside of it
  useOnClickOutside(dropdownRef, () => setIsExpanded(false));

  // Options with empty value
  const updatedOptions = useMemo(
    () => [{ title: emptyValueTitle, value: '' }, ...options],
    [options]
  );

  // Title based on current chosen option
  const currentOptionTitle = useMemo(() => {
    const foundOption = options.find((option) => option.value === value);

    // Return selected option from initial list
    if (foundOption) return foundOption.title;

    // Return empty value placeholder
    return emptyValuePlaceholder;
  }, [value, options, emptyValuePlaceholder]);

  return (
    <div ref={dropdownRef} className={cn('relative', className)}>
      {/* Drodown trigger */}
      <div
        role="button"
        tabIndex={0}
        onKeyUp={(e) => {
          if (
            e.currentTarget === e.target &&
            (e.code === 'Enter' || e.code === 'Space')
          ) {
            e.stopPropagation();
            setIsExpanded((prev) => !prev);
          }
        }}
        onClick={(e) => {
          e.stopPropagation();
          setIsExpanded((prev) => !prev);
        }}
        className={cn(dropdownVariants({ size }), triggerClassName, {
          'text-black': Boolean(value),
          'text-black/60': !Boolean(value),
          'ring-2 ring-orange': Boolean(errors[name]),
          'pointer-events-none text-black/30': disabled,
        })}
      >
        <p className="line-clamp-1">{currentOptionTitle}</p>
        <ChevronDownIcon
          className={cn('h-5 w-5 fill-black/40', { 'fill-black/20': disabled })}
        />
      </div>

      {/* Dropdown list of values */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 8, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'absolute inset-x-0 top-full z-50 mt-2 flex max-h-80 flex-col overflow-y-auto overflow-x-hidden rounded-2xl border border-black/10 bg-white py-1 shadow-md',
              dropdownClassName
            )}
          >
            {updatedOptions.map((option) => (
              // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
              <label
                key={option.value}
                htmlFor={option.title}
                onKeyUp={(e) => {
                  if (e.code === 'Enter' || e.code === 'Space') {
                    () => setIsExpanded(false);
                  }
                }}
                onClick={() => setIsExpanded(false)}
                className={cn(
                  'flex cursor-pointer select-none items-center gap-2 px-4 py-2 duration-200 hover:bg-black/5',
                  {
                    'text-black': Boolean(option.value),
                    'text-black/60 hover:text-black/80': !Boolean(option.value),
                  }
                )}
              >
                {/* Invisible for user input field */}
                <input
                  type="radio"
                  ref={ref}
                  id={option.title}
                  value={option.value}
                  onChange={onChange}
                  onBlur={onBlur}
                  className="pointer-events-none absolute opacity-0"
                />

                {/* Option title */}
                <p className="text-base">{option.title || 'Без названия'}</p>
              </label>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropdown;
