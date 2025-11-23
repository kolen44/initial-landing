import { ReactNode } from 'react';

type CardProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

const Card = (props: CardProps) => {
  const { title, subtitle, children } = props;

  return (
    <div className="flex gap-3">
      {children}
      <div className="flex flex-col gap-1 md:gap-2">
        <h4 className="text-xl font-semibold md:text-2xl">{title}</h4>
        <p className="font-[450] text-black/60 md:text-lg">{subtitle}</p>
      </div>
    </div>
  );
};

export default Card;
