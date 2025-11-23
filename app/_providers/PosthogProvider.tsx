'use client';

import posthog from 'posthog-js';
import { PostHogProvider } from 'posthog-js/react';
import { PropsWithChildren } from 'react';

if (
  typeof window !== 'undefined' &&
  process.env.NEXT_PUBLIC_ENV !== 'development'
) {
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY as string;
  const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST as string;

  posthog.init(posthogKey, {
    autocapture: false,
    api_host: posthogHost,
    session_recording: {
      maskAllInputs: false,
      maskInputOptions: {
        password: true,
      },
    },
  });
}

const PosthogProvider = (props: PropsWithChildren) => {
  const { children } = props;

  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
};

export default PosthogProvider;
