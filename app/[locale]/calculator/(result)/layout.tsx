import { Fragment, PropsWithChildren } from 'react';

import Footer from '@/_components/layout/Footer';
import Header from '@/_components/layout/Header';
import MainWrapper from '@/_components/wrappers/MainWrapper';

import './styles.css';

const Layout = (props: PropsWithChildren) => {
  const { children } = props;

  return (
    <Fragment>
      <Header />
      <MainWrapper className="gap-10 px-6 py-8 md:gap-16 md:pb-16 md:pt-12">
        {children}
      </MainWrapper>
      <Footer />
    </Fragment>
  );
};

export default Layout;
