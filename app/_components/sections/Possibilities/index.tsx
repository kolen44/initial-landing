import { useTranslations } from 'next-intl';

import Section from '@/_components/ui/Section';

import Item, { ItemProps } from './Item';

import possibility1 from '/public/images/possibilty1.png';
import possibility2 from '/public/images/possibilty2.png';
import possibility3 from '/public/images/possibilty3.png';
import possibility4 from '/public/images/possibilty4.png';

const Possibilities = () => {
  const t = useTranslations('Possibilities');

  const possibilities: ItemProps[] = [
    {
      title: t('create-content'),
      image: possibility1,
      isTitleFirst: true,
    },
    {
      title: t('generate-ideas-and-plans'),
      image: possibility2,
    },
    {
      title: t('make-unboxing'),
      image: possibility3,
      isTitleFirst: true,
    },
    {
      title: t('answer-any-questions'),
      image: possibility4,
    },
  ];

  return (
    <Section
      title={t('what-can-newme-do')}
      verticalSpacing="lg"
      className="gap-8 md:gap-16"
      contentWrapperClassName="gap-8 items-start"
    >
      {possibilities.map((possibility, index) => (
        <Item key={index} {...possibility} />
      ))}
    </Section>
  );
};

export default Possibilities;
