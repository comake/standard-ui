'use client';
import React, { FC, useEffect, useRef, useState } from 'react';

export interface IImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  fallbackSrc?: string;
  showBrokenState?: boolean;
}

const ImageLoader: FC<IImageProps> = ({
  src,
  fallbackSrc,
  showBrokenState = true,
  ...props
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    const loadImage = () => {
      if (!imgRef.current) return;

      imgRef.current.onerror = () => {
        if (fallbackSrc && imgRef.current) {
          imgRef.current.src = fallbackSrc;
        } else {
          setErrored(true);
        }
      };

      imgRef.current.src = src;
    };

    setErrored(false);
    if (!imgRef.current?.src) {
      loadImage();
    }
  }, [src, fallbackSrc]);

  if (errored && !showBrokenState) return null;

  return <img ref={imgRef} alt={props.alt ?? ''} {...props} />;
};

export default ImageLoader;
