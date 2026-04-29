import React, {
  type PropsWithChildren,
  useEffect,
  useLayoutEffect,
  useRef,
  HTMLProps,
  forwardRef,
  MutableRefObject,
} from 'react';

export interface ClickAwayListenerProps extends HTMLProps<HTMLDivElement> {
  onClickAway: () => void;
  className?: string;
}
export const ClickAwayListener = forwardRef<
  HTMLDivElement,
  PropsWithChildren<ClickAwayListenerProps>
>(({ onClickAway, children, className }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const _ref = (ref ?? containerRef) as MutableRefObject<HTMLDivElement | null>;

  const onClickAwayRef = useRef(onClickAway);
  useEffect(() => {
    onClickAwayRef.current = onClickAway;
  }, [onClickAway]);

  useLayoutEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (_ref.current && !_ref.current.contains(event.target as Node)) {
        onClickAwayRef.current();
      }
    };
    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [_ref]);

  return (
    <div ref={_ref} className={className}>
      {children}
    </div>
  );
});

ClickAwayListener.displayName = 'ClickAwayListener';

export default ClickAwayListener;
