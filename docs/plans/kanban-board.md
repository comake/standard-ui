# Add a generic `KanbanBoard` component

Status: proposal
Source for the existing implementation: `comake/meshUI-ACVB` branch
`feat/kanban-view`, directory `components/DataView/KanbanView/`.
Companion plan: `comake/meshUI-ACVB` branch
`claude/kanban-reusable-component-WWKDc`, file
`docs/plans/kanban-reusable-component.md`.

## Why

A Kanban board is a primitive that fits this library's remit (column +
swimlane layout, drag-and-drop, a generic card slot). The implementation
already exists in `meshUI-ACVB`, but is fused with JSON-LD, Redux, vocabulary
fetching, and schema-specific cards. The goal of this work is to extract the
generic mechanics into `standard-ui` so that (a) any consumer can use it, and
(b) `meshUI-ACVB` no longer ships board internals it can't reuse elsewhere.

## Scope

Add a new top-level component family under `src/components/KanbanBoard/`
following the same conventions as `Drawer`, `SearchList`, and other compound
components in this repo:

```
src/components/KanbanBoard/
├── index.ts                      # barrel — exports component + named types/constants
├── KanbanBoard.tsx               # main component
├── KanbanColumn.tsx              # column section (header + body)
├── KanbanDraggableCard.tsx       # @dnd-kit useDraggable wrapper
├── KanbanDroppableColumnBody.tsx # @dnd-kit useDroppable wrapper
├── kanbanDropIds.ts              # encode/decode (columnKey, swimlaneKey) drop ids
├── constants.ts                  # KANBAN_UNASSIGNED_COLUMN_KEY, KANBAN_SWIMLANE_GROUP_NONE
└── types.ts
```

Then add `export * from "./KanbanBoard";` to `src/components/index.ts`.

## API

The board is **item-shape agnostic** — no `Entity`, no JSON-LD, no schema
constants. Consumers pass plain items plus accessor functions for the few
things the board needs to know.

```ts
// src/components/KanbanBoard/types.ts
export type KanbanColumnDef = {
  key: string;
  label: string;
  /** Optional override; defaults to the count of items in the column. */
  count?: number;
  /** Optional rendered into the column header (right-aligned). */
  headerAction?: React.ReactNode;
};

export type KanbanSwimlaneDef = {
  key: string;
  label?: string;
};

export interface KanbanBoardProps<TItem> {
  items: TItem[];
  getItemId: (item: TItem) => string;
  getItemColumnKey: (item: TItem) => string;
  getItemSwimlaneKey?: (item: TItem) => string;

  columns: KanbanColumnDef[];
  swimlanes?: KanbanSwimlaneDef[];

  renderCard: (item: TItem) => React.ReactNode;
  /** Optional drag-overlay preview. Defaults to renderCard. */
  renderDragPreview?: (item: TItem) => React.ReactNode;

  /** Pass to enable drag-and-drop. */
  onItemMove?: (
    itemId: string,
    target: { columnKey: string; swimlaneKey?: string },
    source: { columnKey: string; swimlaneKey?: string }
  ) => void | Promise<void>;

  /** When set, each column header shows a "+" affordance. */
  onCreateInColumn?: (target: { columnKey: string; swimlaneKey?: string }) => void;

  /** Tailwind class controlling vertical gap between cards in a column. */
  gapClassName?: string;

  className?: string;
  classes?: {
    column?: string;
    columnHeader?: string;
    swimlaneHeader?: string;
  };
}
```

Design notes:

- **Columns are inputs, not outputs.** The board does not group items into
  columns — it asks the consumer where each item belongs. Column order, labels,
  and "Unassigned" placement are the consumer's call.
- **One move signature, two semantics.** `onItemMove` always receives both
  source and target locations. Consumers that don't use swimlanes simply ignore
  `swimlaneKey`.
- **No design-token leak.** Every styling hook is a Tailwind class name. The
  board's defaults use the same tokens as the rest of `standard-ui`
  (`bg-background-base-base-200`, etc.), but consumers can override per
  section via `classes`.

## Behaviour to preserve from the existing implementation

The board in `meshUI-ACVB` supports a few details worth keeping:

- A pointer activation distance of 8px on `useSensor(PointerSensor)` so clicks
  are not interpreted as drags.
- `closestCorners` collision detection from `@dnd-kit/core`.
- A `DragOverlay` that renders the dragged item with `cursor-grabbing` and
  pointer-events disabled.
- `KanbanDroppableColumnBody` highlights with a light brand-tinted background
  and a 2px inset ring while a drag is over it.
- `KanbanDraggableCard` fades the source card to ~40% opacity while dragging.
- Sticky column headers with a count chip and an ARIA label
  (`"<count> items in column"`).
- When swimlanes are present, the outer container becomes a vertical stack;
  without swimlanes it stays a horizontal strip with `overflow-x-auto`.

These behaviours move over essentially unchanged.

## Dependencies

`@dnd-kit/core` is required. Two options:

1. **`dependencies`** — bundle it. Simpler for consumers, ~25kb min+gzip cost
   even for callers that never use the board.
2. **`peerDependencies` + `peerDependenciesMeta.optional`** — consumers who
   use the board declare it; the rest pay nothing. Slightly more friction.

Recommend option 1 for v0.2; revisit if bundle size becomes a complaint.

Other deps already present: `react`, `tailwind-merge`, `tailwindcss` (peer).
No need to add `lodash` or anything else.

## Things explicitly **not** going into this component

These all live in `meshUI-ACVB` and stay there because they're domain logic:

- Lifecycle column inference from a vocabulary's `DefinedTerm`s
  (`groupByLifecycle`, `computeColumnLayout`).
- JSON-LD-aware key derivation (`getKanbanColumnKeyFromPropertyValue`).
- `formatKanbanPropertyValue`, `pickDisplayLabelFromSwimlaneValue` — these
  inspect JSON-LD shapes.
- Issue / Default card variants, the issue create dialog, and the toolbar
  (`KanbanToolbar`) that surfaces `QBFieldDef` options.
- The `kanbanAllowedSchemaTypes` whitelist.

The result is a clean library boundary: `standard-ui` ships the layout and
DnD; `meshUI-ACVB` ships the JSON-LD bridge and the issue UX.

## Migration steps

1. Add `@dnd-kit/core` to `dependencies` and bump version to `0.2.0`.
2. Add `src/components/KanbanBoard/` with the files listed above. Lift the
   pure files (`kanbanDropIds.ts`, `constants.ts`,
   `KanbanDraggableCard.tsx`, `KanbanDroppableColumnBody.tsx`) directly from
   `meshUI-ACVB`. Re-author `KanbanBoard.tsx` against the generic API.
3. Re-export from `src/components/index.ts`.
4. Add a row in the README's component table and a usage example.
5. `npm run lint && npm run build`.
6. Cut a release; update the `github:comake/standard-ui` pin in
   `meshUI-ACVB`.
7. In `meshUI-ACVB`, replace the local board with the imported one and pass
   `renderCard` / `onItemMove` / `onCreateInColumn` from the existing wiring.

## Verification

- Unit test `kanbanDropIds.ts` round-trip (column-only, column + swimlane,
  legacy column-only string, malformed input).
- Storybook / playground story (or, until one exists, a manual verification in
  `meshUI-ACVB` after the consumer-side migration):
  - 3-column board, no swimlanes, drag between columns.
  - 3-column × 2-swimlane board, drag between swimlanes.
  - Empty column shows the "+ Create" affordance and opens via
    `onCreateInColumn`.
  - Read-only mode (no `onItemMove`) — cards are not draggable, no `DndContext`
    is rendered.
- Visual: drag overlay, hover ring on drop targets, sticky column header.

## Open questions

1. `@dnd-kit/core` as `dependencies` vs `peerDependencies`. (See above; lean
   `dependencies`.)
2. Should the board accept its own `gapClassName`, or expose a `gap` prop with
   a small enum (`'sm' | 'md' | 'lg'`) to mirror other components in this
   library? Currently leaning `gapClassName` for flexibility.
3. Should `KanbanColumn` be exported on its own to allow a fully-custom column
   header? Recommend yes — consumers may want richer headers (avatars, totals,
   etc.). The default `KanbanBoard` will still render the standard one.
