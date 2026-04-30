import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';

export interface NativeCarouselProps<T = unknown> {
  items: T[];
  renderItem: (item: T, index: number) => JSX.Element;
  rootClassName?: string;
  itemClassName?: string | ((item: T) => string);
  arrowButtonClassName?: string;
  snap?: boolean;
}

function NativeCarousel<T>(props: NativeCarouselProps<T>) {
  const {
    items,
    renderItem,
    rootClassName,
    itemClassName,
    arrowButtonClassName,
    snap = false,
  } = props;
  const ref = useRef<HTMLDivElement>(null);
  const [shouldShowLeftArrow, setShouldShowLeftArrow] = useState(false);
  const [shouldShowRightArrow, setShouldShowRightArrow] = useState(false);

  useLayoutEffect(() => {
    if (!ref.current) return;

    // when the container scrolls, check if we should show the left/right arrows
    const onScroll = () => {
      if (!ref.current) return;
      handleDisplayArrows();
    };

    ref.current.addEventListener('scroll', onScroll);

    return () => {
      ref.current?.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleDisplayArrows = () => {
    if (!ref.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = ref.current;
    setShouldShowLeftArrow(scrollLeft > 0);
    setShouldShowRightArrow(scrollLeft + clientWidth < scrollWidth);
  };

  useEffect(() => {
    if (!ref.current) return;
    handleDisplayArrows();
  }, [items]);

  const scrollLeft = () => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: -ref.current.clientWidth * 0.7,
      behavior: 'smooth',
    });
  };

  const scrollRight = () => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: ref.current.clientWidth * 0.7,
      behavior: 'smooth',
    });
  };

  return (
    <div className="group w-full h-fit relative isolate">
      {shouldShowLeftArrow && (
        <button
          onClick={scrollLeft}
          className={twMerge(
            'absolute top-1/2 transform -translate-y-1/2 bg-black group-hover:block hidden left-0 w-10 h-[60px] z-10 opacity-80 text-white',
            arrowButtonClassName
          )}
        >
          {renderIcon('chevron-left', 'w-6 h-6 mt-1 -ml-2 text-3xl text-inherit')}
        </button>
      )}

      {shouldShowRightArrow && (
        <button
          onClick={scrollRight}
          className={twMerge(
            'absolute top-1/2 transform -translate-y-1/2 bg-black group-hover:block hidden right-0 w-10 h-[60px] z-10 opacity-80 text-white',
            arrowButtonClassName
          )}
        >
          {renderIcon('chevron-right', 'w-6 h-6 mt-1 -mr-1 text-3xl text-inherit')}
        </button>
      )}

      <div
        ref={ref}
        className={twMerge(
          'flex items-start overflow-x-auto gap-4 relative isolate',
          // items.length > 1 && 'first:pl-4 last:pr-4',
          snap && 'snap-x ',
          rootClassName
        )}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className={twMerge(
              'shrink-0 scroll-m-3',
              snap && 'snap-start',
              itemClassName &&
              (typeof itemClassName === 'string' ? itemClassName : itemClassName(item))
            )}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default NativeCarousel;
