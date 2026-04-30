'use client';
import { FC, useEffect, useRef, useState } from 'react';

export interface IImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  fallbackSrc?: string;
  showBrokenState?: boolean;
}

const ImageLoader: FC<IImageProps> = ({ src, fallbackSrc, ...props }) => {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const loadImage = () => {
      if (!imgRef.current) return;

      imgRef.current.onerror = (...rest) => {
        if (fallbackSrc && imgRef.current) {
          imgRef.current.src = fallbackSrc;
        }
      };

      imgRef.current.src = src;
    };

    // if not already loaded
    if (!imgRef.current?.src) {
      loadImage();
    }
  }, [src, fallbackSrc, imgRef]);


  // return <img src={src} {...props} />

  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={imgRef} {...props} />;
};

export default ImageLoader;
