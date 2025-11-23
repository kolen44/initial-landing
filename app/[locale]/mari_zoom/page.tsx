import { redirect } from 'next/navigation';

const Page = () => {
  const urlSearchParams = new URLSearchParams({
    url: 'https://us06web.zoom.us/j/85391579864?pwd=dEFiLxBAyzv6JtP1GxH0k1feq2degl.1',
    auto: '1',
    title: 'Введите свои данные, чтобы попасть на\u00A0Zoom',
  });

  redirect(`/redirect?${urlSearchParams.toString()}`);
};

export default Page;
