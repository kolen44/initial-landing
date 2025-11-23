import Image, { StaticImageData } from 'next/image';

import cn from '@/_utils/basic/cn';

type PictureProps = {
  src: StaticImageData;
  alt: string;
  active: boolean;
  className: string;
  activeClassName: string;
};

const Picture = (props: PictureProps) => {
  const { src, alt, active, className, activeClassName } = props;

  return (
    <Image
      src={src}
      alt={alt}
      className={cn(
        className,
        'rounded-[24px] object-cover duration-300 ease-in-out',
        {
          [activeClassName]: active,
          'visible opacity-100': active,
          'invisible h-0 opacity-0': !active,
        }
      )}
    />
  );
};

export default Picture;
