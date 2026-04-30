import React, { FC, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import NativeCarousel from '../NativeCarousel';
import ImageLoader from '../ImageLoader';

export interface EntityImageGalleryProps {
  images: string[];
  className?: string;
}

const EntityImageGallery: FC<EntityImageGalleryProps> = ({ images, className }) => {
  const [isGalleryView, setGalleryView] = useState<boolean>(false);
  const [imageIndex, setImageIndex] = useState<number>(-1);

  return (
    <>
      <NativeCarousel<string>
        items={images}
        renderItem={(imageUrl, index) => (
          <ImageLoader
            key={index}
            src={imageUrl}
            showBrokenState={false}
            onClick={() => {
              setGalleryView(true);
              setImageIndex(index);
            }}
            className="rounded-core-border-radius-50 object-cover aspect-[225/160] w-40 h-auto cursor-pointer"
          />
        )}
        rootClassName={twMerge('scroll-pl-4 first:pl-4 last:pl-4', className)}
        itemClassName={'first:ml-0 last:mr-0 -mx-1'}
      />
    </>
  );
};

export default EntityImageGallery;
