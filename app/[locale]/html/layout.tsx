import { Fragment, PropsWithChildren } from 'react';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
import MainWrapper from '@/_components/wrappers/MainWrapper';

const Layout = (props: PropsWithChildren) => {
  const { children } = props;

  return (
    <Fragment>
      <Header />
      <MainWrapper>{children}</MainWrapper>
      <Footer />
    </Fragment>
  );
};

export default Layout;
