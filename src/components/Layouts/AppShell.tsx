import React, { PropsWithChildren, ReactNode } from 'react';
import { twJoin, twMerge } from 'tailwind-merge';

export interface AppShellClasses {
  root?: string;
  body?: string;
  sidebar?: string;
}

export interface AppShellProps {
  header: ReactNode;
  sidebar: ReactNode;
  mobileDrawer?: ReactNode;
  isSidebarCollapsed?: boolean;
  isMobile?: boolean;
  classes?: AppShellClasses;
}

export function AppShell(props: PropsWithChildren<AppShellProps>) {
  const {
    header,
    sidebar,
    mobileDrawer,
    isSidebarCollapsed = false,
    isMobile = false,
    classes,
    children,
  } = props;

  return (
    <div
      className={twMerge(
        twJoin('flex flex-col overflow-hidden', isMobile ? '' : 'h-full'),
        classes?.root
      )}
      style={
        isMobile
          ? {
              height: 'var(--safe-viewport-height)',
              maxHeight: 'var(--safe-viewport-height)',
            }
          : undefined
      }
    >
      {header}
      {mobileDrawer}
      <div
        className={twMerge(
          twJoin(
            'flex w-full flex-1 min-h-0 overflow-hidden',
            isMobile ? 'px-4' : ''
          ),
          classes?.body
        )}
      >
        <div
          className={twMerge(
            twJoin(
              'transition-all',
              isSidebarCollapsed ? 'w-root-sidebar-shrunken' : 'w-root-sidebar',
              isMobile ? 'hidden' : 'block'
            ),
            classes?.sidebar
          )}
        >
          {sidebar}
        </div>
        {children}
      </div>
    </div>
  );
}

export default AppShell;
