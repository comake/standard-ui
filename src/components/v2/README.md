# components_v2

Refactored, fully **presentational** versions of the most-used UI components.
Each component:

- receives all data and callbacks via props
- has no data fetching, no global-store access (redux/zustand/context-app-state), no router/navigation hooks
- may have only local UI state (open/closed, hover, focus, controlled-popover state)
- is framework-agnostic where possible (no `next/link`, no `useRouter`)

When a component needs router-aware behavior (e.g. tab as link, nav item as link),
the v2 component exposes a `renderLink` / `renderTab` slot so the consumer can
plug in `next/link`, `react-router`, or anything else without coupling the UI
component to a specific router.

## Layout

```
components_v2/
  NavigationBar/   NavigationBar, NavigationBarHeader, NavigationBarItem
  TabBar/          TabBar, TabButton, TabContent
  Menu/            Menu
  Select/          Select, MultiSelect
  DataView/        DataTable
  GridView/        GridView
  index.ts         barrel
```

## Migration map (v1 -> v2)

| v1 | v2 |
| --- | --- |
| `components/atomicComponents/NavigationBarHeader` | `components_v2/NavigationBar` -> `NavigationBarHeader` |
| `components/atomicComponents/NavigationBarItem` | `components_v2/NavigationBar` -> `NavigationBarItem` |
| `components/atomicComponents/NavigationBarItemWithDropdown` | compose `NavigationBarItem` + a Popover/Menu of choice |
| `components/atomicComponents/TabButton` | `components_v2/TabBar` -> `TabButton` |
| `components/PageTabs` | `components_v2/TabBar` -> `TabBar` (pass `renderTab` for url-linked tabs) |
| `components/Menu` | `components_v2/Menu` -> `Menu` |
| `components/atomicComponents/Select` (single) | `components_v2/Select` -> `Select` |
| `components/atomicComponents/Select` (multi) | `components_v2/Select` -> `MultiSelect` |
| `components/NativeTable` | `components_v2/DataView` -> `DataTable` |
| `components/DataView/GridView` | `components_v2/GridView` -> `GridView` |

## Notes on what was removed during the refactor

- **`useRouter` / `next/link`** in TabButton and NavigationBarItem -> replaced
  with optional `renderLink`/`renderTab` slots so the host app owns routing.
- **`useAppSelector`** in GridView (for `maxColumns`/`gapSize`) -> now passed
  as `columns`/`gapSize` props. The v1 store-coupled wrapper can live in the
  feature layer.
- **`@tanstack/react-table` + plugins + auto-save** in NativeTable -> the v2
  `DataTable` is a pure CSS-grid renderer. Sorting/grouping/resizing/plugins
  are intentionally out of scope for the presentational layer; if needed, wrap
  `DataTable` in a stateful container that prepares `rows`/`columns`.
- **`useTransition` for async tab clicks** -> exposed as an `isPending` prop on
  `TabButton`; the host decides when to flip it.
- **Internal Tooltip wrapping on overflow** in NavigationBarItem -> `onOverflowChange`
  callback so the consumer can choose to wrap with a tooltip when needed.

## Status

Drop-in usage requires updating call sites; v1 components remain in place and
unchanged for now.
