import { Fragment, PropsWithChildren } from 'react';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';

const Page = (props: PropsWithChildren) => {
  const { children } = props;

  return (
    <Fragment>
      <Header logoLink="/presentation" />
      {children}
      <Footer />
    </Fragment>
  );
};

export default Page;
