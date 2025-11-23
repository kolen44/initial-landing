import { redirect } from 'next/navigation';

import Section from '@/_components/ui/Section';

const Presentation = () => {
  redirect('/home');

  return (
    <Section
      title={'Что\u00A0будет на\u00A0презентации'}
      subtitle={
        'Узнаете, подходит ли вам профессия контент-маркетолог Ньюми и\u00A0как\u00A0вы\u00A0сможете использовать сервис для\u00A0себя, а\u00A0также увидите все\u00A0возможности сервиса.'
      }
      titleClassName="text-2xl font-bold text-left md:text-center md:text-3xl"
      subtitleClassName="text-lg text-left font-semibold text-black/60 md:text-center md:text-xl"
      headerClassName="gap-4 items-start md:items-center"
      className="max-w-[800px] py-12 md:py-24"
    />
  );
};

export default Presentation;
