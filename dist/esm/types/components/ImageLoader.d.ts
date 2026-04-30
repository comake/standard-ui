import React, { FC } from 'react';
export interface IImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
    src: string;
    fallbackSrc?: string;
    showBrokenState?: boolean;
}
declare const ImageLoader: FC<IImageProps>;
export default ImageLoader;
