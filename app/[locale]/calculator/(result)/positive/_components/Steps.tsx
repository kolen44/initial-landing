import Image from 'next/image';
import { HTMLAttributes } from 'react';

import cn from '@/_utils/basic/cn';

import Section from '@/_components/ui/Section';

import CurvedArrowDesktop1Icon from '/public/icons/curvedArrowDesktop1.svg';
import CurvedArrowDesktop2Icon from '/public/icons/curvedArrowDesktop2.svg';
import CurvedArrowDesktop3Icon from '/public/icons/curvedArrowDesktop3.svg';
import CurvedArrowDesktop4Icon from '/public/icons/curvedArrowDesktop4.svg';
import moneyEgg from '/public/images/moneyEgg.png';

type StepProps = HTMLAttributes<HTMLDivElement> & {
  number: number;
  description: string;
};

const Step = (props: StepProps) => {
  const { number, description, className, children, ...rest } = props;

  return (
    <div className={cn('relative flex flex-col gap-3', className)} {...rest}>
      <h3 className="text-4xl font-black">{number}.</h3>
      <p className="font-medium text-black/60 md:text-xl">{description}</p>
      {children}
    </div>
  );
};

const Steps = () => {
  return (
    <Section
      title="С чего начать?"
      titleClassName="text-2xl md:text-3xl"
      className="max-w-[960px] gap-16"
      contentWrapperClassName="flex lg:flex-row lg:h-[246px] items-start gap-16 lg:gap-4"
    >
      <Step number={1} description={'Распаковать\u00A0себя'}>
        <CurvedArrowDesktop1Icon className="absolute right-6 top-full mt-2 lg:right-0" />
      </Step>
      <Step
        number={2}
        description="Назначить дату продаж"
        className="ml-auto lg:ml-0 lg:mt-auto"
      >
        <CurvedArrowDesktop2Icon className="absolute left-0 top-full mt-2 rotate-180 lg:bottom-20 lg:left-auto lg:right-0 lg:top-auto lg:mt-0 lg:rotate-0" />
      </Step>
      <Step number={3} description={'Придумать идеи для\u00A0контента'}>
        <CurvedArrowDesktop3Icon className="absolute left-full top-8 -ml-10 hidden lg:block" />
        <CurvedArrowDesktop1Icon className="absolute left-0 top-full mt-2 block lg:right-0 lg:hidden" />
      </Step>
      <Step
        number={4}
        description="Регулярно вести блог"
        className="ml-auto lg:ml-0 lg:mt-auto"
      >
        <CurvedArrowDesktop4Icon className="absolute right-0 top-full rotate-[-75deg] -scale-x-100 lg:bottom-1/3 lg:left-1/2 lg:right-auto lg:top-auto lg:rotate-0 lg:scale-x-100" />
      </Step>
      <Image
        src={moneyEgg}
        alt="moneyEgg"
        width={71}
        height={94}
        className="mx-auto object-contain lg:mx-0"
      />
    </Section>
  );
};

export default Steps;
