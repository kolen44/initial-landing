'use client';

/* eslint-disable tailwindcss/no-custom-classname */

import useEmblaCarousel from 'embla-carousel-react';
import Image, { StaticImageData } from 'next/image';
import { ButtonHTMLAttributes, HTMLAttributes } from 'react';

import usePrevNextButtons from '@/_libs/embla-carousel/hooks/usePrevNextButtons';

import cn from '@/_utils/basic/cn';

import ChevronRightIcon from '/public/icons/chevronRight.svg';

export type ReviewProps = {
  avatar: StaticImageData;
  name: string;
  username: string;
  text: string;
};

type ReviewsCarouselProps = {
  reviews: ReviewProps[];
};

const Review = (
  props: Omit<HTMLAttributes<HTMLDivElement>, 'name'> & ReviewProps
) => {
  const { avatar, name, username, text, className, ...rest } = props;

  return (
    <div
      className={cn(
        'flex h-full flex-col items-center gap-6 rounded-3xl bg-black/5 py-10',
        className
      )}
      {...rest}
    >
      <section className="flex flex-col items-center gap-3 px-10">
        <Image
          src={avatar}
          alt="Reviewer avatar"
          className="h-[120px] w-[120px] rounded-full object-cover"
        />
        <div className="flex flex-col items-center gap-0.5">
          <p className="text-center text-lg font-semibold">{name}</p>
          <p className="text-center font-medium text-black/60">@{username}</p>
        </div>
      </section>
      <p
        dangerouslySetInnerHTML={{ __html: text }}
        className="whitespace-pre-line px-6 text-center"
      />
    </div>
  );
};

const CarouselButton = (props: ButtonHTMLAttributes<HTMLButtonElement>) => {
  const { children, className, ...rest } = props;

  return (
    <button
      {...rest}
      className={cn(
        'flex h-10 w-10 items-center justify-center rounded-full border border-black duration-200 disabled:opacity-40',
        className
      )}
    >
      {children}
    </button>
  );
};

const ReviewsCarousel = (props: ReviewsCarouselProps) => {
  const { reviews } = props;

  const [emblaRef, emblaApi] = useEmblaCarousel({ slidesToScroll: 'auto' });

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <div className="flex w-full flex-col items-center gap-5 md:gap-10">
      <div className="embla w-full flex-1 md:overflow-hidden">
        <div ref={emblaRef} className="embla__viewport w-full overflow-hidden">
          <div className="embla__container -ml-4 grid auto-cols-[100%] grid-flow-col text-sm md:auto-cols-[50%] lg:auto-cols-[33.33%]">
            {reviews.map((review) => (
              <div key={review.name} className="embla__slide pl-4">
                <Review {...review} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6">
        <CarouselButton onClick={onPrevButtonClick} disabled={prevBtnDisabled}>
          <ChevronRightIcon className="h-6 w-6 rotate-180 fill-black" />
        </CarouselButton>
        <CarouselButton onClick={onNextButtonClick} disabled={nextBtnDisabled}>
          <ChevronRightIcon className="h-6 w-6 fill-black" />
        </CarouselButton>
      </div>
    </div>
  );
};

export default ReviewsCarousel;
