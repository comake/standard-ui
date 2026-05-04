import React, { PropsWithChildren, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export interface FixedSidebarClasses {
  root?: string;
  sidebar?: string;
  content?: string;
  contentInner?: string;
  topRight?: string;
}

export interface FixedSidebarLayoutProps {
  sidebar: ReactNode;
  topRightSlot?: ReactNode;
  classes?: FixedSidebarClasses;
}

export function FixedSidebarLayout(
  props: PropsWithChildren<FixedSidebarLayoutProps>
) {
  const { sidebar, topRightSlot, classes, children } = props;

  return (
    <div className={twMerge('flex items-start w-full h-full', classes?.root)}>
      <div
        className={twMerge(
          'w-[250px] border fixed left-0 top-0 bottom-0 h-full overflow-auto',
          classes?.sidebar
        )}
      >
        {sidebar}
      </div>
      <div className={twMerge('pl-[250px] flex-1', classes?.content)}>
        {topRightSlot && (
          <div
            className={twMerge('fixed top-0 right-0 p-4', classes?.topRight)}
          >
            {topRightSlot}
          </div>
        )}
        <div
          className={twMerge(
            'w-[720px] mx-auto h-full overflow-auto',
            classes?.contentInner
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default FixedSidebarLayout;
