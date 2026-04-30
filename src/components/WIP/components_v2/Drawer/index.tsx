import React, { FC, PropsWithChildren, useEffect } from 'react';
import { twMerge } from 'tailwind-merge';

export interface DrawerProps extends PropsWithChildren {
  open: boolean
  title?: string
  onClose: () => void
  direction?: 'left' | 'right'
  width?: string
  className?: string
}

const Drawer: FC<DrawerProps> = (props) => {
  const {
    open,
    onClose,
    title = 'Menu',
    direction = 'left',
    width = '200px',
    className = '',
    children
  } = props;

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={twMerge(
          "fixed top-0 h-full bg-white shadow-xl transition-transform duration-300 ease-in-out",
          direction === 'left' ? 'left-0' : 'right-0',
          className
        )}
        style={{ width }}
      >
        <DrawerHeader onClose={onClose} title={title ?? 'Menu'} />
        <div className="flex flex-col h-full">
          {children}
        </div>
      </div>
    </div>
  );
};

interface DrawerHeaderProps extends Pick<DrawerProps, 'onClose' | 'title'> {
  className?: string
}

const DrawerHeader: FC<DrawerHeaderProps> = (props) => {
  const { onClose, title, className = '' } = props;

  return (
    <div className={`flex items-center gap-2 p-4 border-gray-200 ${className}`}>
      {/* FIXME:  <DrawerMenuButton onClick={onClose} /> */}
      <h2 className="text-lg font-semibold text-inherit">{title}</h2>
    </div>
  );
};

const DrawerContent: FC<PropsWithChildren<{ className?: string }>> = ({
  children,
  className = ''
}) => {
  return (
    <div className={`flex-1 overflow-y-auto p-4 ${className}`}>
      {children}
    </div>
  );
};

const DrawerFooter: FC<PropsWithChildren<{ className?: string }>> = ({
  children,
  className = ''
}) => {
  return (
    <div className={`p-4 border-t border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

export { DrawerHeader, DrawerContent, DrawerFooter };
export default Drawer;