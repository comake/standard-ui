import React, { FC, useEffect, useRef, useState } from 'react';

export interface IImageProps
    extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
    src: string[];
    showBrokenState?: boolean;
}

const ImageLoader: FC<IImageProps> = ({
    src,
    showBrokenState = true,
    ...props
}) => {
    const imgRef = useRef<HTMLImageElement>(null);
    const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

    useEffect(() => {
        let index = 0;

        const loadImage = () => {
            const img = new Image();
            img.onload = () => {
                setLoadedSrc(src[index]);
            };
            img.onerror = () => {
                index++;
                if (index < src.length) {
                    loadImage();
                }
            };
            img.src = src[index];
        };

        loadImage();
    }, [src]);

    return showBrokenState ? (
        <img ref={imgRef} src={loadedSrc ?? ''} {...props} />
    ) : loadedSrc ? (
        <img ref={imgRef} src={loadedSrc} {...props} />
    ) : null;
};

export default ImageLoader;
