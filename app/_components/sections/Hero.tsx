'use client';

import { useTranslations } from 'next-intl';
import { useRef, useEffect, MouseEventHandler } from 'react';

import scrollToElement from '@/_utils/helpers/scrollToElement';

import GradientLink from '@/_components/ui/GradientLink';
import Section from '@/_components/ui/Section';

const wordsList: string[] = [
  'stories',
  'ideas',
  'posts',
  'courses',
  'meanings',
  'yourself',
];

type HeroProps = {
  buttonType?: 'to-application' | 'try-newme';
};

const Hero = (props: HeroProps) => {
  const { buttonType } = props;

  const t = useTranslations();

  // Typing animation
  const textRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  const handleScrollToElement: MouseEventHandler<HTMLAnchorElement> = (e) => {
    // Prevent the default behavior
    e.preventDefault();

    // Extract element id
    const href = e.currentTarget.href;
    const targetId = href.replace(/.*\#/, '');

    scrollToElement(targetId);
  };

  useEffect(() => {
    const textElement: HTMLSpanElement | null = textRef.current; // Element that holds the text
    const cursorElement: HTMLSpanElement | null = cursorRef.current; // Cursor element

    let wordIndex = 0; // Current sentence being processed
    let letterIndex = 0; // Character number of the current sentence being processed
    let interval: NodeJS.Timeout; // Holds the handle returned from setInterval

    // Implements typing effect
    function Type() {
      // Get substring with 1 character added
      const fullWord = t(`Hero.${wordsList[wordIndex]}`);
      const text = fullWord.substring(0, letterIndex - 1);

      if (textElement !== null) {
        textElement.textContent = text;
      }

      letterIndex++;

      // If the full sentence has been displayed, start deleting the sentence after some time
      if (text === fullWord) {
        // Hide the cursor
        clearInterval(interval);
        setTimeout(function () {
          interval = setInterval(Delete, 75);
        }, 750);
      }
    }

    // Implements deleting effect
    function Delete() {
      // Get substring with 1 character deleted
      const fullWord = t(`Hero.${wordsList[wordIndex]}`);
      const text = fullWord.substring(0, letterIndex - 1);

      if (textElement !== null) {
        textElement.textContent = text;
      }

      letterIndex--;

      // If the sentence has been deleted, start displaying the next sentence
      if (text === '') {
        clearInterval(interval);

        // If the current sentence was the last one, display the first one, else move to the next
        if (wordIndex === wordsList.length - 1) {
          wordIndex = 0;
        } else {
          wordIndex++;
        }

        letterIndex = 0;

        // Start displaying the next sentence after some time
        setTimeout(function () {
          if (cursorElement !== null) {
            cursorElement.style.display = 'inline-block';
          }

          interval = setInterval(Type, 75);
        }, 75);
      }
    }

    // Start the typing effect on load
    interval = setInterval(Type, 75);

    return () => {
      // Clean up the interval on component unmount
      clearInterval(interval);
    };
  }, []);

  return (
    <Section
      verticalSpacing="lg"
      className="z-20 max-w-96 justify-center md:max-w-max md:pb-8"
    >
      <div className="flex flex-col items-center justify-center md:flex-row md:gap-4 lg:gap-5">
        <h1 className="text-center text-[40px] font-extrabold leading-[40px] md:text-6xl">
          {t('Hero.create')}
        </h1>
        <div className="flex h-[40px] items-center text-center md:h-[72px]">
          <span
            ref={textRef}
            className="inline-block text-[40px] font-extrabold leading-[40px] text-[#BB97DB] md:text-6xl"
          ></span>
          <span
            ref={cursorRef}
            className="typing-cursor inline-block h-10 w-0.5 bg-[#BB97DB] md:h-[68px]"
          ></span>
        </div>
      </div>
      <h1 className="w-full text-center text-[40px] font-extrabold leading-[40px] md:max-w-[1000px] md:text-6xl">
        {t('Hero.with-ai-help')}
      </h1>
      {buttonType && (
        <GradientLink
          className="mt-8"
          onClick={handleScrollToElement}
          href={
            buttonType === 'to-application' ? '#application-form' : '#tariffs'
          }
        >
          {buttonType === 'to-application'
            ? 'Оставить заявку'
            : 'Получить доступ'}
        </GradientLink>
      )}
    </Section>
  );
};

export default Hero;
