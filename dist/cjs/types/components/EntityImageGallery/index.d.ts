import { FC } from 'react';
export interface EntityImageGalleryProps {
    images: string[];
    className?: string;
    onImageClick?: (index: number) => void;
}
declare const EntityImageGallery: FC<EntityImageGalleryProps>;
export default EntityImageGallery;
