import { Inter } from 'next/font/google';
import { NextIntlClientProvider, useMessages } from 'next-intl';
import { ReactNode } from 'react';

import ReactQueryProvider from '@/_providers/ReactQueryProvider';
// import RollbarProvider from '@/_providers/RollbarProvider';

import cn from '@/_utils/basic/cn';

// import GoogleTagManager from '@/_components/analytics/GoogleTagManager';
import UtmTagsHandler from '@/_components/analytics/UtmTagsHandler';
import YandexMetrika from '@/_components/analytics/YandexMetrika';

const inter = Inter({
  subsets: ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext'],
});

type LayoutProps = {
  children: ReactNode;
  params: { locale: string };
};

const Layout = (props: LayoutProps) => {
  const {
    children,
    params: { locale },
  } = props;

  const messages = useMessages();

  return (
    <html lang={locale}>
      <body
        className={cn(
          'flex min-h-dvh w-full flex-col items-center overflow-x-hidden',
          inter.className
        )}
      >
        {/* <RollbarProvider> */}
        <ReactQueryProvider>
          <NextIntlClientProvider locale={locale} messages={messages}>
            {/* <GoogleTagManager /> */}
            {children}
            <UtmTagsHandler />
            <YandexMetrika />
          </NextIntlClientProvider>
        </ReactQueryProvider>
        {/* </RollbarProvider> */}
      </body>
    </html>
  );
};

export default Layout;
