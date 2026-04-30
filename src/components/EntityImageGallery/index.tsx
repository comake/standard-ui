import React, { FC, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import NativeCarousel from '../NativeCarousel';
import ImageLoader from '../ImageLoader';

export interface EntityImageGalleryProps {
  images: string[];
  className?: string;
  onImageClick?: (index: number) => void;
}

const EntityImageGallery: FC<EntityImageGalleryProps> = ({
  images,
  className,
  onImageClick,
}) => {
  const [, setImageIndex] = useState<number>(-1);

  return (
    <NativeCarousel<string>
      items={images}
      renderItem={(imageUrl, index) => (
        <ImageLoader
          key={index}
          src={imageUrl}
          showBrokenState={false}
          onClick={() => {
            setImageIndex(index);
            onImageClick?.(index);
          }}
          className="rounded-core-border-radius-50 object-cover aspect-[225/160] w-40 h-auto cursor-pointer"
        />
      )}
      rootClassName={twMerge('scroll-pl-4 first:pl-4 last:pl-4', className)}
      itemClassName={'first:ml-0 last:mr-0 -mx-1'}
    />
  );
};

export default EntityImageGallery;
