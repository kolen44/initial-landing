import Section from '@/_components/ui/Section';

const Usage = () => {
  return (
    <Section contentWrapperClassName="gap-8">
      <h2 className="max-w-screen-sm text-center text-xl font-semibold md:max-w-max md:text-3xl">
        Ньюми помогает{' '}
        <span className="text-[#BB97DB]">
          блогерам, экспертам, продюсерам и&nbsp;бизнесу
        </span>{' '}
        в&nbsp;создании оригинальных идей и&nbsp;контента с&nbsp;помощью
        нейросетей
      </h2>
      <div className="rounded-full bg-black/5 px-8 py-4">
        <p className="gradient-text text-lg font-semibold">
          И&nbsp;это&nbsp;только начало!
        </p>
      </div>
    </Section>
  );
};

export default Usage;
