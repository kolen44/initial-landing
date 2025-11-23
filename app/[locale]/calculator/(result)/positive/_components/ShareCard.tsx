'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useCopyToClipboard } from 'usehooks-ts';

import Button from '@/_components/ui/Button';

import ArrowOutIcon from '/public/icons/arrowOut.svg';
import CheckIcon from '/public/icons/check.svg';
import CopyIcon from '/public/icons/copy.svg';
import SparklesIcon from '/public/icons/sparkles.svg';
import greenGradient from '/public/images/greenGradient.png';

const title = 'Ньюми и\u00A0Мари\nв меня верят!';

const ShareCard = () => {
  const [_, copy] = useCopyToClipboard();

  const [isShareAvailable, setIsShareAvailable] = useState(true);
  const [isLinkCopied, setIsLinkCopied] = useState(false);

  const copyLink = () => {
    copy(window.location.href);
    setIsLinkCopied(true);
    setTimeout(() => {
      setIsLinkCopied(false);
    }, 2000);
  };

  const onShareButtonClick = () => {
    if (isShareAvailable) {
      navigator
        .share({
          url: window.location.href,
          title,
        })
        .catch((error) => console.error('Error: Native share error', error));
    } else {
      copyLink();
    }
  };

  useEffect(() => {
    if (
      'share' in navigator &&
      navigator.canShare({ title, url: window.location.href })
    ) {
      setIsShareAvailable(true);
    } else {
      setIsShareAvailable(false);
      console.warn('Warning: Native share is not available');
    }
  }, []);

  return (
    <div className="relative flex aspect-[3/4] w-full max-w-[443px] flex-col items-center justify-center gap-10 overflow-hidden rounded-[20px] px-10 py-12 shadow-[0_4px_80px_0_rgba(22,22,19,0.08)]">
      <h3 className="whitespace-pre-line text-center text-xl font-black text-white md:text-[36px] md:leading-[44px]">
        {title}
      </h3>
      <SparklesIcon className="h-auto w-[46px] fill-white" />

      <Button
        size="lg"
        onClick={onShareButtonClick}
        className="absolute bottom-8 left-1/2 w-full max-w-[128px] -translate-x-1/2 md:bottom-16"
      >
        {isLinkCopied ? (
          <CheckIcon className="h-6 w-6 fill-white" />
        ) : isShareAvailable ? (
          <ArrowOutIcon className="h-6 w-6 fill-white" />
        ) : (
          <CopyIcon className="h-6 w-6 fill-white" />
        )}
      </Button>

      {/* Green background gradient */}
      <Image
        src={greenGradient}
        fill={true}
        alt="Green gradient"
        className="-z-10 object-cover"
      />
    </div>
  );
};

export default ShareCard;
