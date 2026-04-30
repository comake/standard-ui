import React from 'react';
export interface NativeCarouselProps<T = unknown> {
    items: T[];
    renderItem: (item: T, index: number) => React.ReactNode;
    rootClassName?: string;
    itemClassName?: string | ((item: T) => string);
    arrowButtonClassName?: string;
    snap?: boolean;
}
declare function NativeCarousel<T>(props: NativeCarouselProps<T>): React.JSX.Element;
export default NativeCarousel;
