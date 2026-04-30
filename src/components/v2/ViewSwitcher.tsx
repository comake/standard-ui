import React, { useCallback, useMemo } from 'react';
import type { LabelValue } from '../../types';
import { Select, type SelectProps } from './Select';

enum DefaultViews {
  TABLE = 'table',
  LIST = 'list',
}

export interface ViewSwitcherProps<T extends string> {
  onViewChange: (view: T) => void;
  view: T;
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
    (value: T) => {
      onViewChange(value);
    },
    [onViewChange]
  );

  const options = useMemo<SelectProps<T>['options']>(
    () =>
      (views ?? [
        { label: 'Table', value: DefaultViews.TABLE as unknown as T },
        { label: 'List', value: DefaultViews.LIST as unknown as T },
      ]) as SelectProps<T>['options'],
    [views]
  );

  return (
    <Select<T>
      className={className}
      onChange={handleChange}
      value={view}
      options={options}
    />
  );
}

export default ViewSwitcher;
