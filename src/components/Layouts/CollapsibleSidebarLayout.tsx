import React, { PropsWithChildren, ReactNode } from 'react';
import { twJoin, twMerge } from 'tailwind-merge';
import { Button } from '../Button';

export interface CollapsibleSidebarClasses {
  root?: string;
  sidebar?: string;
  sidebarDetached?: string;
  sidebarAttached?: string;
  content?: string;
  trigger?: string;
}

export interface CollapsibleSidebarLayoutProps {
  sidebar: ReactNode;
  header?: ReactNode;
  isVisible: boolean;
  isDetached: boolean;
  onPin: () => void;
  onUnpin: () => void;
  onSidebarMouseEnter: () => void;
  onSidebarMouseLeave: () => void;
  pinIcon: ReactNode;
  unpinIcon: ReactNode;
  expandIcon: ReactNode;
  classes?: CollapsibleSidebarClasses;
}

export function CollapsibleSidebarLayout(
  props: PropsWithChildren<CollapsibleSidebarLayoutProps>
) {
  const {
    sidebar,
    header,
    isVisible,
    isDetached,
    onPin,
    onUnpin,
    onSidebarMouseEnter,
    onSidebarMouseLeave,
    pinIcon,
    unpinIcon,
    expandIcon,
    classes,
    children,
  } = props;

  const sidebarPositionClass = isDetached
    ? twMerge('absolute top-0 left-0 h-full shadow-2xl', classes?.sidebarDetached)
    : twMerge('relative', classes?.sidebarAttached);

  return (
    <div className={twMerge('flex relative', classes?.root)}>
      <div
        onMouseEnter={onSidebarMouseEnter}
        onMouseLeave={onSidebarMouseLeave}
        className={twMerge(
          twJoin(
            'group',
            sidebarPositionClass,
            isVisible ? 'block' : 'hidden'
          ),
          classes?.sidebar
        )}
      >
        <Button
          className="absolute top-4 right-2 group-hover:block hidden"
          onClick={isDetached ? onUnpin : onPin}
        >
          {isDetached ? pinIcon : unpinIcon}
        </Button>
        {header}
        {sidebar}
      </div>
      <div className={twMerge('flex-1', classes?.content)}>
        <div
          className={twMerge(
            twJoin(isVisible ? 'hidden' : 'block', 'absolute left-2 top-7'),
            classes?.trigger
          )}
          onMouseEnter={onSidebarMouseEnter}
          onMouseLeave={onSidebarMouseLeave}
        >
          {expandIcon}
        </div>
        {children}
      </div>
    </div>
  );
}

export default CollapsibleSidebarLayout;
