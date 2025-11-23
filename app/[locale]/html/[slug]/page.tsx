import './styles.css';

type PageProps = {
  params: {
    slug: string;
  };
};

export const fetchCache = 'force-no-store';

const Page = async (props: PageProps) => {
  const {
    params: { slug },
  } = props;

  const response = await fetch(`https://billing.newme.io/static/${slug}.html`);
  const responseText = await response.text();

  return (
    <div
      className="w-full"
      dangerouslySetInnerHTML={{ __html: responseText }}
    />
  );
};

export default Page;
