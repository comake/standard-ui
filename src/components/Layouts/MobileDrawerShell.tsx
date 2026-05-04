import React, { FC, PropsWithChildren, ReactNode, RefObject } from 'react';
import { twMerge } from 'tailwind-merge';
import { Button } from '../Button';

export interface MobileDrawerShellClasses {
  root?: string;
  header?: string;
  headerInner?: string;
}

export interface MobileDrawerShellProps {
  drawer: ReactNode;
  drawerOpen: boolean;
  hideHeader?: boolean;
  showBackButton?: boolean;
  onBack?: () => void;
  backButtonId?: string;
  headerSlotRef: RefObject<HTMLDivElement>;
  classes?: MobileDrawerShellClasses;
}

export const MobileDrawerShell: FC<PropsWithChildren<MobileDrawerShellProps>> = (
  props
) => {
  const {
    drawer,
    drawerOpen,
    hideHeader = false,
    showBackButton = false,
    onBack,
    backButtonId,
    headerSlotRef,
    classes,
    children,
  } = props;

  const headerStyle = {
    top: 'var(--safe-area-inset-top)',
    minHeight: 'calc(4rem + var(--safe-area-inset-top))',
  };

  const renderHeader = () => {
    if (!drawerOpen) {
      return (
        <div
          className={twMerge(
            'border-b bg-white z-10 sticky top-0 h-header-height shrink-0 flex items-center px-system-vertical-spacing-s safe-area-top safe-area-x',
            classes?.header
          )}
          style={headerStyle}
        >
          <div
            className={twMerge(
              'flex items-center gap-2 w-full',
              classes?.headerInner
            )}
          >
            {showBackButton && (
              <Button
                isIconButton
                startIcon="chevronLeft"
                id={backButtonId}
                onClick={onBack}
              />
            )}
            <div
              ref={headerSlotRef}
              className="flex items-center gap-2 grow"
            />
          </div>
        </div>
      );
    }

    if (hideHeader) return null;

    return (
      <div
        className={twMerge(
          'border-b h-header-height sticky top-0 shrink-0 flex items-center px-system-vertical-spacing-s safe-area-top safe-area-x',
          classes?.header
        )}
        style={headerStyle}
      >
        <div
          className={twMerge(
            'flex items-center gap-2 w-full',
            classes?.headerInner
          )}
        >
          <div
            ref={headerSlotRef}
            className="flex items-center gap-2 grow"
          />
        </div>
      </div>
    );
  };

  return (
    <div
      className={twMerge(
        'flex flex-col h-mobile-content overflow-auto',
        classes?.root
      )}
      style={{ height: 'var(--safe-mobile-content-height)' }}
    >
      {renderHeader()}
      {drawerOpen ? drawer : children}
    </div>
  );
};

export default MobileDrawerShell;
