'use client';

import cn from '@/_utils/basic/cn';

type BadgeProps = {
  title: string;
  className?: string;
};

const Badge = (props: BadgeProps) => {
  const { title, className } = props;

  return (
    <div
      className={cn(
        'flex w-fit items-center justify-center whitespace-nowrap rounded-md bg-[#4C3] px-4 py-0.5 font-medium text-white',
        className
      )}
    >
      {title}
    </div>
  );
};

export default Badge;
