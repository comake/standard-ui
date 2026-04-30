import { twJoin, twMerge } from 'tailwind-merge';
import { forwardRef } from 'react';
import { HorizontalSpacer } from 'standard-ui';

export interface PageContentSectionProps {
  children: React.ReactNode;
  className?: string;
  type?: 'spaced-out' | 'compact' | 'extra-compact';
  containerClassName?: string;
}

export const PageContentSection = forwardRef<HTMLDivElement, PageContentSectionProps>(
  ({ children, className = '', type = 'spaced-out', containerClassName }, ref) => {
    return (
      <div
        className={twJoin(
          'flex col-content pr-3 w-full bg-background-base-base-100',
          containerClassName
        )}
        ref={ref}
      >
        {type !== 'extra-compact' && (
          <HorizontalSpacer size={type === 'compact' ? 'l' : 'xxxl'} isFlexChild />
        )}
        <div className={twMerge(className, 'w-full')}>{children}</div>
      </div>
    );
  }
);

PageContentSection.displayName = 'PageContentSection';

export default PageContentSection;
