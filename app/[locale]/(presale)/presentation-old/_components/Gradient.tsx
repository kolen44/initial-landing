import { HTMLAttributes } from 'react';

type GradientProps = HTMLAttributes<HTMLVideoElement> & {
  isSafari: boolean;
};

const Gradient = (props: GradientProps) => {
  const { isSafari, className, ...rest } = props;

  if (isSafari) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/videos/gradient.mp4"
        className={className}
        alt="Gradient video for Safari"
      />
    );
  }

  return (
    <video autoPlay loop muted playsInline className={className} {...rest}>
      <source src="/videos/gradient.mp4" type="video/mp4" />
    </video>
  );
};

export default Gradient;
