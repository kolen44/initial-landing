import { Viewport, Metadata } from 'next';
import { PropsWithChildren } from 'react';

import './globals.css';
import { UTMLinksHandler } from './_components/utils/UTMLinksHandler';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#ffffff',
};

const appName = 'newme-landing';
const appTitle = 'Ньюми';
const appDescription =
  'Создавайте контент с\u00A0помощью искусственного интеллекта';

export const metadata: Metadata = {
  applicationName: appName,
  title: appTitle,
  description: appDescription,
  openGraph: {
    type: 'website',
    siteName: appName,
    title: appTitle,
    description: appDescription,
  },
  twitter: {
    card: 'summary',
    title: appTitle,
    description: appDescription,
  },
};

const RootLayout = (props: PropsWithChildren) => {
  const { children } = props;

  return (
    <>
      {children}
      <UTMLinksHandler />
    </>
  );
};

export default RootLayout;
