import React, { Fragment, type FC, useEffect, useRef, useCallback, useMemo } from 'react';

import { SEARCH_SELECT_SEPARATOR } from './Utils';
import { SuggestionItem } from './Types';
import { Typography, SvgIcon } from 'standard-ui';
import { twMerge } from 'tailwind-merge';
import { useIsMobile } from '@/lib/hooks/useMediaQuery';

interface FlattenedListItemProps {
  labels: string[];
  values: string[];
  onClick: (suggestionItem: SuggestionItem, level: 0) => void;
  isFocused?: boolean;
}

const FlattenedListItem: FC<FlattenedListItemProps> = ({
  onClick,
  labels,
  values,
  isFocused,
}) => {
  const isMobile = useIsMobile();
  const itemRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    if (isFocused)
      setTimeout(() => {
        itemRef.current?.focus();
      }, 10);
  }, [isFocused]);

  const handleClick = useCallback(() => {
    onClick(
      {
        value: values.join(SEARCH_SELECT_SEPARATOR),
        label: labels.join(SEARCH_SELECT_SEPARATOR),
      },
      0
    );
  }, [labels, onClick, values]);

  const label = useMemo(
    () => (
      <div className="flex items-center">
        {labels.map((label, index) => (
          <Fragment key={index}>
            <Typography
              variant="caption1"
              className={`${index === labels.length - 1 ? 'font-bold' : ''}`}
            >
              {label}
            </Typography>
            {index !== labels.length - 1 && (
              <SvgIcon icon="chevronRight" className="h-3 w-3" />
            )}
          </Fragment>
        ))}
      </div>
    ),
    [labels]
  );

  return (
    // <NavigationBarItem
    //   ref={itemRef}
    //   onClick={handleClick}
    //   textLeft={label}
    // ></NavigationBarItem>
    <>
      {labels.map((l, i) => (
        <div
          key={i}
          role='button'
          className={twMerge(
            'flex flex-col gap-2 w-full border-b border-border-base-base-300 hover:bg-background-base-base-400 cursor-pointer',
            isMobile ? 'py-2 px-3' : 'py-2 px-4',
            isFocused && 'bg-background-base-base-400'
          )}
          onClick={handleClick}
        >
          <div className="flex justify-between">
            <Typography variant='caption1' className='!font-semibold'>{l}</Typography>
          </div>
          <Typography variant="caption2">{values[i]}</Typography>
        </div>
      ))}
    </>
  );
};

export default FlattenedListItem;
