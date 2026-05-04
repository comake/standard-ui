import React, { useMemo, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import KanbanColumn from './KanbanColumn';
import { parseDropId } from './kanbanDropIds';
import { KanbanBoardProps, KanbanMoveTarget } from './types';

const SINGLE_LANE_KEY = '__single_lane__';

function KanbanBoard<TItem>(props: KanbanBoardProps<TItem>) {
  const {
    items,
    getItemId,
    getItemColumnKey,
    getItemSwimlaneKey,
    columns,
    swimlanes,
    renderCard,
    renderDragPreview,
    onItemMove,
    onCreateInColumn,
    gapClassName = 'gap-3',
    className,
    classes,
  } = props;

  const isDragEnabled = Boolean(onItemMove);
  const usingSwimlanes = Boolean(getItemSwimlaneKey && swimlanes && swimlanes.length > 0);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  // Group items by (swimlaneKey, columnKey) in a single pass.
  const grouped = useMemo(() => {
    const out = new Map<string, Map<string, TItem[]>>();
    for (const item of items) {
      const sk = usingSwimlanes && getItemSwimlaneKey ? getItemSwimlaneKey(item) : SINGLE_LANE_KEY;
      const ck = getItemColumnKey(item);
      let lane = out.get(sk);
      if (!lane) {
        lane = new Map<string, TItem[]>();
        out.set(sk, lane);
      }
      const bucket = lane.get(ck);
      if (bucket) bucket.push(item);
      else lane.set(ck, [item]);
    }
    return out;
  }, [items, getItemColumnKey, getItemSwimlaneKey, usingSwimlanes]);

  const segments = useMemo(() => {
    if (usingSwimlanes && swimlanes) {
      return swimlanes.map((s) => ({
        swimlaneKey: s.key as string | undefined,
        swimlaneLabel: s.label,
        groups: grouped.get(s.key) ?? new Map<string, TItem[]>(),
      }));
    }
    return [
      {
        swimlaneKey: undefined as string | undefined,
        swimlaneLabel: undefined as string | undefined,
        groups: grouped.get(SINGLE_LANE_KEY) ?? new Map<string, TItem[]>(),
      },
    ];
  }, [grouped, swimlanes, usingSwimlanes]);

  const [activeItem, setActiveItem] = useState<TItem | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id);
    setActiveItem(items.find((i) => getItemId(i) === id) ?? null);
  };

  const clearOverlay = () => setActiveItem(null);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    try {
      if (!over || !isDragEnabled) return;

      const overData = over.data.current as
        | { columnKey?: string; swimlaneKey?: string }
        | undefined;
      const parsed = parseDropId(over.id);
      const targetColumnKey = overData?.columnKey ?? parsed?.columnKey;
      if (targetColumnKey == null) return;

      const targetSwimlaneKey = usingSwimlanes
        ? overData?.swimlaneKey ?? parsed?.swimlaneKey
        : undefined;

      const activeData = active.data.current as
        | { columnKey?: string; swimlaneKey?: string }
        | undefined;
      const sourceColumnKey = activeData?.columnKey ?? '';
      const sourceSwimlaneKey = activeData?.swimlaneKey;

      const sameColumn = sourceColumnKey === targetColumnKey;
      const sameSwimlane =
        !usingSwimlanes ||
        (sourceSwimlaneKey ?? undefined) === (targetSwimlaneKey ?? undefined);
      if (sameColumn && sameSwimlane) return;

      const target: KanbanMoveTarget = {
        columnKey: targetColumnKey,
        ...(targetSwimlaneKey !== undefined ? { swimlaneKey: targetSwimlaneKey } : {}),
      };
      const source: KanbanMoveTarget = {
        columnKey: sourceColumnKey,
        ...(sourceSwimlaneKey !== undefined ? { swimlaneKey: sourceSwimlaneKey } : {}),
      };
      void onItemMove?.(String(active.id), target, source);
    } finally {
      clearOverlay();
    }
  };

  const board = (
    <div
      className={twMerge(
        usingSwimlanes
          ? 'flex h-full min-h-[320px] w-full flex-col gap-4 overflow-y-auto px-3 py-3'
          : 'flex h-full min-h-[320px] w-full gap-3 overflow-x-auto px-3 py-3',
        className
      )}
    >
      {segments.map((segment) => {
        const { swimlaneKey, swimlaneLabel, groups } = segment;
        const stripKey = swimlaneKey ?? '__single__';
        return (
          <div key={stripKey} className={twMerge(usingSwimlanes && 'min-w-0')}>
            {usingSwimlanes && swimlaneLabel != null ? (
              <h2
                className={twMerge(
                  'mb-2 text-xs font-semibold uppercase tracking-wide text-contrast-base-base-200',
                  classes?.swimlaneHeader
                )}
              >
                {swimlaneLabel}
              </h2>
            ) : null}
            <div
              className={twMerge(
                'flex gap-3 overflow-x-auto pb-1',
                usingSwimlanes ? 'min-h-[200px]' : 'min-h-0'
              )}
            >
              {columns.map((col) => {
                const itemsInColumn = groups.get(col.key) ?? [];
                return (
                  <KanbanColumn
                    key={`${stripKey}:${col.key}`}
                    column={col}
                    swimlaneKey={swimlaneKey}
                    swimlaneLabel={swimlaneLabel}
                    items={itemsInColumn}
                    getItemId={getItemId}
                    renderCard={renderCard}
                    isDragEnabled={isDragEnabled}
                    onCreateInColumn={onCreateInColumn}
                    gapClassName={gapClassName}
                    usingSwimlanes={usingSwimlanes}
                    className={classes?.column}
                    headerClassName={classes?.columnHeader}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );

  if (!isDragEnabled) return board;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragCancel={clearOverlay}
      onDragEnd={handleDragEnd}
    >
      {board}
      <DragOverlay dropAnimation={null}>
        {activeItem ? (
          <div className="pointer-events-none w-[min(100%,272px)] cursor-grabbing select-none">
            {(renderDragPreview ?? renderCard)(activeItem)}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default KanbanBoard;
