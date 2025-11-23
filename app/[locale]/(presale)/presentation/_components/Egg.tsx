import Image from 'next/image';

import Section from '@/_components/ui/Section';

import moneyEggDesktop from '/public/images/moneyEggDesktop.png';
import moneyEggMobile from '/public/images/moneyEggMobile.png';

const Egg = () => {
  return (
    <Section className="!py-0">
      <Image
        src={moneyEggDesktop}
        alt="Money egg"
        className="hidden h-[386px] w-auto object-contain md:block"
      />
      <Image
        src={moneyEggMobile}
        alt="Money egg"
        className="block h-auto w-full max-w-[200px] object-contain md:hidden"
      />
    </Section>
  );
};

export default Egg;
