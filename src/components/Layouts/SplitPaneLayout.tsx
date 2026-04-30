import React, { ReactNode } from 'react';
import { twJoin, twMerge } from 'tailwind-merge';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components_v2/ResizablePanel';

export type MobileActivePanel = 'left' | 'right';

export interface SplitPaneClasses {
  root?: string;
  left?: string;
  right?: string;
  handle?: string;
}

export interface SplitPaneLayoutProps {
  left: ReactNode;
  right?: ReactNode;
  isMobile?: boolean;
  mobileActivePanel?: MobileActivePanel;
  defaultLeftSize?: number;
  defaultRightSize?: number;
  classes?: SplitPaneClasses;
}

export function SplitPaneLayout(props: SplitPaneLayoutProps) {
  const {
    left,
    right,
    isMobile = false,
    mobileActivePanel = 'left',
    defaultLeftSize,
    defaultRightSize,
    classes,
  } = props;

  if (isMobile) {
    return (
      <div
        className={twMerge(
          'relative w-full flex-1 min-h-0 overflow-hidden h-mobile-content',
          classes?.root
        )}
      >
        <div
          className={twMerge(
            twJoin(
              'absolute inset-0 bg-white overflow-auto rounded-core-border-radius-75 transition-transform duration-300 z-10',
              mobileActivePanel === 'left' ? 'translate-x-0' : '-translate-x-full'
            ),
            classes?.left
          )}
        >
          {left}
        </div>
        {right && (
          <div
            className={twMerge(
              twJoin(
                'absolute inset-0 bg-base overflow-auto rounded-core-border-radius-75 transition-transform duration-300 z-10',
                mobileActivePanel === 'right' ? 'translate-x-0' : 'translate-x-full'
              ),
              classes?.right
            )}
          >
            {right}
          </div>
        )}
      </div>
    );
  }

  return (
    <ResizablePanelGroup
      direction="horizontal"
      className={twMerge(
        'pr-system-vertical-spacing-s !h-mobile-content',
        classes?.root
      )}
    >
      <ResizablePanel
        defaultSize={defaultLeftSize}
        className={twMerge(
          'bg-white overflow-auto rounded-core-border-radius-75 w-full',
          classes?.left
        )}
      >
        {left}
      </ResizablePanel>
      {right ? (
        <>
          <ResizableHandle
            className={twMerge(
              'w-2 hover:bg-yellow-800 rounded-core-border-radius-37',
              classes?.handle
            )}
          />
          <ResizablePanel
            defaultSize={defaultRightSize}
            className={twMerge(
              'bg-base transition-all rounded-core-border-radius-75',
              classes?.right
            )}
          >
            {right}
          </ResizablePanel>
        </>
      ) : null}
    </ResizablePanelGroup>
  );
}

export default SplitPaneLayout;
