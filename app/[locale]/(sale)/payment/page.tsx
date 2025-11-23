import { redirect } from 'next/navigation';

type PageProps = {
  searchParams: Record<string, string | undefined>;
};

const Page = (props: PageProps) => {
  const { searchParams } = props;

  const urlSearchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams)) {
    if (value) urlSearchParams.set(key, value);
  }

  redirect(`/payment/launch_2?${urlSearchParams.toString()}`);
};

export default Page;
