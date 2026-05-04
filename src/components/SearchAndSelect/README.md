# SearchAndSelect Component

A powerful, accessible React component for searching and selecting items from hierarchical or flat suggestion lists. Supports keyboard navigation, arbitrary value input, and both single-level and multi-level selection modes.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Installation](#installation)
- [Basic Usage](#basic-usage)
- [Props API](#props-api)
- [Data Structures](#data-structures)
- [Usage Examples](#usage-examples)
- [Keyboard Navigation](#keyboard-navigation)
- [Accessibility](#accessibility)
- [Modes](#modes)
- [Related Components](#related-components)
- [Best Practices](#best-practices)
- [Technical Details](#technical-details)

## Overview

`SearchAndSelect` is a flexible component designed for scenarios where users need to search and select from a list of options. It supports:

- **Hierarchical navigation**: Navigate through nested suggestion lists
- **Flat search mode**: Display all suggestions in a single scrollable list
- **Arbitrary values**: Allow users to enter custom values not in the suggestion list
- **Keyboard navigation**: Full keyboard support for accessibility and power users
- **Search filtering**: Real-time filtering of suggestions as you type

## Features

✅ **Hierarchical Navigation** - Navigate through multi-level suggestion trees  
✅ **Flat Search Mode** - Single-level list view with search  
✅ **Keyboard Navigation** - Full arrow key and Enter/Space support  
✅ **Arbitrary Values** - Allow custom input values  
✅ **Search Filtering** - Real-time suggestion filtering  
✅ **Accessibility** - ARIA labels and keyboard support  
✅ **Breadcrumb Navigation** - Visual path indicators  
✅ **Back/Forward Navigation** - Navigate through selection history  
✅ **Selected Value Display** - Show current selection with clear option  

## Installation

The component is part of the project's component library. Import it directly:

```typescript
import SearchAndSelect from '@/components/SearchAndSelect';
```

## Basic Usage

```tsx
import { useState } from 'react';
import SearchAndSelect from '@/components/SearchAndSelect';
import { SuggestionList } from '@/components/SearchAndSelect/Types';

function MyComponent() {
  const [searchValue, setSearchValue] = useState('');
  const [selectedValue, setSelectedValue] = useState<string | null>(null);

  const suggestionList: SuggestionList = {
    label: 'Categories',
    suggestions: [
      {
        label: 'Fruits',
        value: 'fruits',
        subSuggestions: {
          label: 'Fruit Types',
          suggestions: [
            { label: 'Apple', value: 'apple' },
            { label: 'Banana', value: 'banana' },
          ],
        },
      },
      {
        label: 'Vegetables',
        value: 'vegetables',
        subSuggestions: {
          label: 'Vegetable Types',
          suggestions: [
            { label: 'Carrot', value: 'carrot' },
            { label: 'Broccoli', value: 'broccoli' },
          ],
        },
      },
    ],
  };

  return (
    <SearchAndSelect
      label="Select Item"
      suggestionList={suggestionList}
      searchValue={searchValue}
      onSearchValueChange={setSearchValue}
      onSuggestionSelection={(value) => {
        setSelectedValue(value);
        console.log('Selected:', value);
      }}
      onClose={() => console.log('Dialog closed')}
    />
  );
}
```

## Props API

### SearchAndSelectProps

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `label` | `string` | No | - | Header label displayed at the top of the component |
| `suggestionList` | `SuggestionList` | Yes | - | The hierarchical list of suggestions (see [Data Structures](#data-structures)) |
| `onSuggestionSelection` | `(suggestionValue: string) => void` | Yes | - | Callback fired when a suggestion is selected. Receives the full path value (e.g., `"parent~child"`) |
| `onSearchValueChange` | `(searchValue: string) => void` | Yes | - | Callback fired when the search input value changes |
| `searchValue` | `string` | No | - | Controlled search input value |
| `flat` | `boolean` | No | `false` | When `true`, displays all suggestions in a flat list. When `false`, uses hierarchical navigation |
| `listClass` | `string` | No | - | Additional CSS classes to apply to suggestion lists |
| `selectedValue` | `string[]` | No | - | Array of labels representing the current selection path (for breadcrumb display) |
| `clearSelectedValue` | `() => void` | No | - | Callback to clear the selected value (used with breadcrumb clear button) |
| `allowArbitraryValue` | `boolean` | No | `false` | When `true`, allows users to press Enter to select the current search value even if it's not in suggestions |
| `onClose` | `() => void` | No | - | Callback fired when the close button is clicked |

## Data Structures

### SuggestionList

```typescript
interface SuggestionList {
  label: string;              // Display label for this level
  suggestions: SuggestionItem[];  // Array of suggestion items
}
```

### SuggestionItem

```typescript
interface SuggestionItem {
  label: string;              // Display text
  value: string;              // Unique identifier (used in selection callback)
  tooltip?: string;           // Optional tooltip text
  subSuggestions?: SuggestionList;  // Optional nested suggestions
}
```

### Example Structure

```typescript
const suggestionList: SuggestionList = {
  label: 'Main Category',
  suggestions: [
    {
      label: 'Category A',
      value: 'category-a',
      tooltip: 'This is category A',
      subSuggestions: {
        label: 'Subcategory A',
        suggestions: [
          { label: 'Item 1', value: 'item-1' },
          { label: 'Item 2', value: 'item-2' },
        ],
      },
    },
    {
      label: 'Category B',
      value: 'category-b',
      // No subSuggestions = leaf node, directly selectable
    },
  ],
};
```

## Usage Examples

### Example 1: Hierarchical Selection

```tsx
import { useState } from 'react';
import SearchAndSelect from '@/components/SearchAndSelect';

function HierarchicalExample() {
  const [search, setSearch] = useState('');
  
  const categories = {
    label: 'Product Categories',
    suggestions: [
      {
        label: 'Electronics',
        value: 'electronics',
        subSuggestions: {
          label: 'Electronics Types',
          suggestions: [
            {
              label: 'Computers',
              value: 'computers',
              subSuggestions: {
                label: 'Computer Types',
                suggestions: [
                  { label: 'Laptop', value: 'laptop' },
                  { label: 'Desktop', value: 'desktop' },
                ],
              },
            },
            { label: 'Phones', value: 'phones' },
          ],
        },
      },
    ],
  };

  return (
    <SearchAndSelect
      label="Select Product"
      suggestionList={categories}
      searchValue={search}
      onSearchValueChange={setSearch}
      onSuggestionSelection={(value) => {
        // value will be like "electronics~computers~laptop"
        console.log('Selected path:', value);
      }}
    />
  );
}
```

### Example 2: Flat Search Mode

```tsx
function FlatSearchExample() {
  const [search, setSearch] = useState('');
  
  const flatList = {
    label: 'All Items',
    suggestions: [
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
      { label: 'Cherry', value: 'cherry' },
      // ... more items
    ],
  };

  return (
    <SearchAndSelect
      label="Search Items"
      suggestionList={flatList}
      flat={true}  // Enable flat mode
      searchValue={search}
      onSearchValueChange={setSearch}
      onSuggestionSelection={(value) => {
        console.log('Selected:', value);
      }}
    />
  );
}
```

### Example 3: With Arbitrary Values

```tsx
function ArbitraryValueExample() {
  const [search, setSearch] = useState('');
  
  return (
    <SearchAndSelect
      label="Select or Enter Value"
      suggestionList={suggestionList}
      allowArbitraryValue={true}  // Enable custom values
      searchValue={search}
      onSearchValueChange={setSearch}
      onSuggestionSelection={(value) => {
        // value could be from suggestions or user input
        console.log('Selected/Entered:', value);
      }}
    />
  );
}
```

### Example 4: With Breadcrumbs

```tsx
function BreadcrumbExample() {
  const [search, setSearch] = useState('');
  const [selectedPath, setSelectedPath] = useState<string[]>([]);
  
  const handleSelection = (value: string) => {
    // Convert value path to label array for breadcrumbs
    const pathLabels = value.split('~').map(v => {
      // You'd need to look up labels from your data structure
      return getLabelForValue(v);
    });
    setSelectedPath(pathLabels);
  };

  return (
    <SearchAndSelect
      label="Select Item"
      suggestionList={suggestionList}
      searchValue={search}
      onSearchValueChange={setSearch}
      onSuggestionSelection={handleSelection}
      selectedValue={selectedPath}
      clearSelectedValue={() => setSelectedPath([])}
    />
  );
}
```

## Keyboard Navigation

The component provides comprehensive keyboard navigation:

### Navigation Keys

| Key | Action |
|-----|--------|
| `↑` (Arrow Up) | Move to previous suggestion |
| `↓` (Arrow Down) | Move to next suggestion |
| `→` (Arrow Right) | Navigate into sub-suggestions (hierarchical mode) or expand item |
| `←` (Arrow Left) | Navigate back to parent level (hierarchical mode) |
| `Enter` | Select the currently focused/typed item |
| `Space` | Select the currently focused item |

### Input Field Behavior

- When typing in the search input, arrow keys move the text cursor (normal input behavior)
- When the input is not focused, arrow keys navigate suggestions
- Pressing `Enter` in the input with `allowArbitraryValue={true}` selects the typed value

### Navigation States

- The component tracks which list (left/right in hierarchical mode) and which item index is focused
- Visual focus indicators show the currently selected item
- Navigation automatically scrolls to keep focused items visible

## Accessibility

The component includes comprehensive accessibility features:

### ARIA Attributes

- `role="combobox"` - Indicates the component is a combobox control
- `aria-expanded="true"` - Indicates the suggestions are visible
- `aria-haspopup="listbox"` - Indicates suggestions are displayed in a listbox
- `role="listbox"` - Applied to suggestion lists
- `aria-label` - Descriptive labels for each suggestion list

### Keyboard Support

- Full keyboard navigation (see [Keyboard Navigation](#keyboard-navigation))
- Focus management - automatically focuses input on mount
- Focus indicators - visual highlighting of focused items

### Screen Reader Support

- Semantic HTML structure
- Descriptive labels for all interactive elements
- Clear indication of current selection state

## Modes

### Hierarchical Mode (Default)

When `flat={false}` (default):

- Displays a two-panel layout
- Left panel shows parent/current level suggestions
- Right panel appears when a suggestion with sub-suggestions is selected
- Navigation buttons (← →) allow moving through selection history
- Breadcrumb navigation shows current path

**Use when:**
- You have nested/categorized data
- Users need to drill down through categories
- Data has a clear hierarchical structure

### Flat Mode

When `flat={true}`:

- Displays all suggestions in a single scrollable list
- Automatically filters suggestions based on search input
- Shows result count when searching
- Simpler, single-column layout

**Use when:**
- You have a flat list of items
- Users primarily search rather than browse
- Data doesn't have hierarchical structure
- You want a simpler UI

**Note:** Flat mode is automatically enabled when `searchValue` is provided in some implementations (see `SelectButton` component).

## Related Components

### SelectButton

A wrapper component that provides a button trigger and dialog integration:

```tsx
import SelectButton from '@/components/SearchAndSelect/SelectButton';

<SelectButton
  label="Category"
  defaultOptionLabel="Select a category"
  options={selectOptions}
  value={selectedValue}
  onSuggestionSelection={handleSelection}
  isLoading={loading}
/>
```

**Features:**
- Button trigger with dropdown icon
- Dialog/modal integration
- Automatic search state management
- Loading state support
- Converts `SelectOption[]` to `SuggestionList` format

## Best Practices

### 1. Data Structure

- Use meaningful `value` identifiers (they're used in callbacks)
- Keep `label` values user-friendly and descriptive
- Ensure `value` strings don't contain the separator character (`~`) to avoid parsing issues

### 2. Search Value Management

- Use controlled `searchValue` for predictable behavior
- Clear search value when dialog closes or selection is made
- Consider debouncing `onSearchValueChange` for expensive filtering operations

### 3. Selection Handling

- The `onSuggestionSelection` callback receives the full path (e.g., `"parent~child~grandchild"`)
- Extract the final value using: `value.split('~').at(-1)`
- Store both the path and individual segments if needed for different use cases

### 4. Performance

- For large lists, consider implementing virtual scrolling (not included by default)
- Use `flat={true}` for better performance with large datasets
- Memoize `suggestionList` if it's computed from props

### 5. User Experience

- Provide clear labels and tooltips
- Use breadcrumbs (`selectedValue` prop) for complex hierarchies
- Enable `allowArbitraryValue` when users might need custom values
- Always provide an `onClose` handler for modal/dialog usage

## Technical Details

### Path Separator

The component uses `~` (tilde) as the separator for hierarchical paths. This is defined in `Utils.ts` as `SEARCH_SELECT_SEPARATOR`.

**Important:** Ensure your suggestion `value` strings don't contain `~` to avoid path parsing issues.

### State Management

The component manages internal state for:
- `selectedPath`: Current navigation path in the hierarchy
- `longestPath`: Deepest path reached (for forward navigation)
- `keyboardNavState`: Current keyboard navigation position

### Memoization

The component uses React hooks for performance:
- `useMemo` for computed lists and selections
- `useCallback` for event handlers
- Optimized re-renders based on prop changes

### Component Structure

```
SearchAndSelect
├── OverlaySearchHeader (search input, navigation buttons, close button)
├── SelectedValueBreadcrumb (optional, when selectedValue provided)
├── ArbitraryValueOption (optional, when allowArbitraryValue=true)
└── SuggestionLists
    ├── FlatList (when flat=true)
    └── HierarchicalPanels (when flat=false)
        ├── LeftPanel (parent/current level)
        └── RightPanel (sub-suggestions, when selected)
```

### Dependencies

- `react` - Core React library
- `standard-ui` - UI component library (Typography, Button, SvgIcon, etc.)
- `tailwind-merge` - For className merging
- Custom hooks: `useKeyboardNavigationState`

## Troubleshooting

### Issue: Selection callback not firing

**Solution:** Ensure `onSuggestionSelection` is properly defined and not being recreated on each render. Use `useCallback` if needed.

### Issue: Search not filtering

**Solution:** The component doesn't filter internally. Implement filtering in `onSearchValueChange` and pass filtered `suggestionList`.

### Issue: Path separator in values

**Solution:** Ensure suggestion `value` strings don't contain `~`. Consider URL encoding or using a different separator if needed.

### Issue: Keyboard navigation not working

**Solution:** Ensure the component has focus. The input auto-focuses on mount, but if used in a modal, ensure the modal is properly focused.

## Future Improvements

- [ ] Virtual scrolling for large lists
- [ ] Custom separator character support
- [ ] Multi-select capability
- [ ] Async data loading support
- [ ] Custom rendering for suggestion items
- [ ] Animation/transition support

---

**Note:** This component is marked with a FIXME to be abstracted and moved to the `standard-ui` package. Consider this when planning refactoring.
