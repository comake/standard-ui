import { HorizontalSpacer } from 'standard-ui';
import { twJoin } from 'tailwind-merge';

export interface PageContentOverflowSectionProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageContentOverflowSection({
  children,
  className = '',
}: PageContentOverflowSectionProps) {
  return (
    <div className={twJoin('overflow-x-auto col-overflow pr-3 flex', className)}>
      <HorizontalSpacer isFlexChild size="l" />
      <HorizontalSpacer isFlexChild size="xxs" />
      {children}
    </div>
  );
}
