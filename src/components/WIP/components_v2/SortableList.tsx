import React, { PropsWithChildren, useCallback, useMemo } from 'react';
import {
  SortEndHandler,
  SortableContainer as SortableContainerHOC,
  SortableElement,
  arrayMove,
} from 'react-sortable-hoc';
import { twMerge } from 'tailwind-merge';

// FIXME: Port to @atlaskit/pragmatic-drag-and-drop

interface SortableListProps<T> {
  list: T[];
  keyGetter: (item: T) => string | number;
  renderItem: (item: T) => React.ReactNode;
  onReorder: (newOrder: T[]) => void;
  className?: string;
  ghostClassName?: string;
  style?: React.CSSProperties;
  generateItemStyle?: (item: T) => React.CSSProperties;
}

function getSortableElement<T>({
  renderItem,
  keyGetter,
  generateItemStyle,
}: Pick<SortableListProps<T>, 'renderItem' | 'keyGetter' | 'generateItemStyle'>) {
  return SortableElement<{ item: T }>(({ item }: { item: T }) => (
    <div
      className={twMerge('cursor-grab flex-1 select-none')}
      style={generateItemStyle?.(item)}
      key={keyGetter(item)}
    >
      {renderItem(item)}
    </div>
  ));
}

function getSortableContainer<T>({
  className,
  style,
}: Pick<SortableListProps<T>, 'style' | 'className'>) {
  return SortableContainerHOC<PropsWithChildren>(({ children }: PropsWithChildren) => {
    return (
      <div className={twMerge(className, '')} style={style}>
        {children}
      </div>
    );
  });
}

function SortableList<T>({
  list,
  onReorder,
  keyGetter,
  renderItem,
  className,
  ghostClassName,
  generateItemStyle,
  style,
}: SortableListProps<T>) {
  const SortableContainer = useMemo(
    () => getSortableContainer<T>({ className, style }),
    [className]
  );

  const onSortEnd: SortEndHandler = useCallback(
    ({ oldIndex, newIndex }) => {
      onReorder(arrayMove(list, oldIndex, newIndex));
    },
    [list, onReorder]
  );

  const SortableElement = useMemo(
    () => getSortableElement({ keyGetter, renderItem, generateItemStyle }),
    [keyGetter, renderItem]
  );

  return (
    <SortableContainer
      distance={1}
      helperClass={twMerge(
        'z-40 w-full flex-1 !cursor-grabbing !pointer-events-auto shadow-sm',
        ghostClassName
      )}
      onSortEnd={onSortEnd}
    >
      {list.map((item, index) => (
        <SortableElement key={keyGetter(item)} item={item} index={index} />
      ))}
    </SortableContainer>
  );
}

export default SortableList;
