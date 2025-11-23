import Image from 'next/image';

import Section from '@/_components/ui/Section';

import mari from '/public/images/mari.png';

const SeeYou = () => {
  return (
    <Section contentWrapperClassName="gap-8">
      <Image
        src={mari}
        alt="Mari"
        width={140}
        height={140}
        quality={100}
        className="rounded-full object-cover"
      />
      <p className="text-xl font-semibold">До встречи на&nbsp;марафоне!</p>
    </Section>
  );
};

export default SeeYou;
