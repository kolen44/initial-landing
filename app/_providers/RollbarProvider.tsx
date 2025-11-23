'use client';

import { Provider, ErrorBoundary } from '@rollbar/react';
import { PropsWithChildren } from 'react';

const rollbarConfig = {
  accessToken: process.env.NEXT_PUBLIC_ROLLBAR_CLIENT_KEY,
  captureUncaught: true,
  captureUnhandledRejections: true,
  enabled: process.env.NEXT_PUBLIC_ENV !== 'development',
  payload: {
    environment: process.env.NEXT_PUBLIC_ENV,
    client: {
      javascript: {
        source_map_enabled: true,
        code_version: process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA,
        guess_uncaught_frames: true,
      },
    },
  },
};

const RollbarProvider = (props: PropsWithChildren) => {
  const { children } = props;

  return (
    <Provider config={rollbarConfig}>
      <ErrorBoundary>{children}</ErrorBoundary>
    </Provider>
  );
};

export default RollbarProvider;
