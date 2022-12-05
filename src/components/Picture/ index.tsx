import React from 'react';
import Img from '../styled/Images/Img';

interface Props {
  minWidthShow: number;
  src: string;
  width: string;
  height: string;
  alt?: string;
}

// This component renders an Image dynamically based on a min width.
// IT DOES NOT MAKE A REQUEST TO GET A IMAGE, instead renders a 1px GIF in base64 format from browser cache
const Picture = ({ minWidthShow, src, ...rest }: Props) => {
  return (
    <picture>
      <source
        media={`(max-width: ${minWidthShow - 1}px)`}
        sizes="1px"
        srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7 1w"
      />
      <source media={`(min-width: ${minWidthShow}px)`} />
      <Img src={src} {...rest} />
    </picture>
  );
};

export default Picture;
