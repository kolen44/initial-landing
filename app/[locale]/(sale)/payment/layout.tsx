import { Fragment, PropsWithChildren } from 'react';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';

const Layout = (props: PropsWithChildren) => {
  const { children } = props;

  return (
    <Fragment>
      <Header />
      {children}
      <Footer />
    </Fragment>
  );
};

export default Layout;
