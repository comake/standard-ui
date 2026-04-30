import { LabelValue } from '@/lib/Types';
import React, { useCallback } from 'react';
import { Select, SelectProps } from 'standard-ui';

enum DefaultViews {
  TABLE = 'table',
  LIST = 'list',
}

interface ViewSwitcherProps<T extends string> {
  onViewChange: (view: T) => void;
  view: string;
  views?: LabelValue<T>[];
  className?: string;
}

function ViewSwitcher<T extends string>({
  onViewChange,
  view,
  views,
  className,
}: ViewSwitcherProps<T>) {
  const handleChange = useCallback(
    (value: string) => {
      onViewChange(value as T);
    },
    [onViewChange]
  );
  const options = views ?? [
    { label: 'Table', value: DefaultViews.TABLE },
    { label: 'List', value: DefaultViews.LIST },
  ];
  return (
    <Select
      className={className}
      onChange={handleChange}
      value={view}
      options={options as SelectProps<T>['options']}
    />
  );
}

export default ViewSwitcher;
