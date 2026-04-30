// import {
//   EOpenTableDataIn,
//   ETableCellVerticalSpacing,
// } from '@/lib/stores/reducers/appReducer';

import { Constants } from '@/lib/constants/index';

export type TableCellHeight = 1 | 2 | 3;
export enum EOpenTableDataIn {
  Default = 'default',
  Modal = 'modal',
  Page = 'page',
}

export enum EListCardType {
  Default = 'default',
  Issue = 'issue',
}

export enum ETableCellVerticalSpacing {
  ExtraSmall = 'extraSmall',
  Small = 'small',
  Normal = 'normal',
  Large = 'large',
  ExtraLarge = 'extraLarge',
}

export enum ViewLayoutType {
  Table = 'table',
  List = 'list',
  Card = 'card',
  Graph = 'graph',
  Kanban = 'kanban',
}

export enum EDataViewGapSizes {
  None = 'none',
  ExtraSmall = 'extraSmall',
  Small = 'small',
  Normal = 'normal',
  Large = 'large',
  ExtraLarge = 'extraLarge',
}

const TableLayoutMenuOptions = {
  verticalCellSize: [
    {
      label: '1 Line',
      value: 1,
    },
    {
      label: '2 Lines',
      value: 2,
    },
    {
      label: '3 Lines',
      value: 3,
    },
    {
      label: '4 Lines',
      value: 4,
    },
  ],
  verticalSpacing: [
    {
      label: 'Extra Small',
      value: ETableCellVerticalSpacing.ExtraSmall,
    },
    {
      label: 'Small',
      value: ETableCellVerticalSpacing.Small,
    },
    {
      label: 'Normal',
      value: ETableCellVerticalSpacing.Normal,
    },
    {
      label: 'Large',
      value: ETableCellVerticalSpacing.Large,
    },
    {
      label: 'Extra Large',
      value: ETableCellVerticalSpacing.ExtraLarge,
    },
  ],
  openDataIn: [
    {
      label: 'Use App Defaults',
      value: EOpenTableDataIn.Default,
    },
    {
      label: 'Overlay',
      value: EOpenTableDataIn.Modal,
    },
    {
      label: 'Page',
      value: EOpenTableDataIn.Page,
    },
  ],
};

const ListLayoutMenuOptions = {
  listCardType: [
    {
      label: 'Default Label',
      value: EListCardType.Default,
    },
    {
      label: 'Issue',
      value: EListCardType.Issue,
    },
  ],
};

const CardLayoutMenuOptions = {
  maxColumns: [
    {
      label: '2',
      value: 2,
    },
    {
      label: '3',
      value: 3,
    },
    {
      label: '4',
      value: 4,
    },
    {
      label: '5',
      value: 5,
    },
  ],

  cardType: [
    {
      label: 'Simple',
      value: 'simple',
    },
  ],

  gaps: [
    {
      label: 'None',
      value: EDataViewGapSizes.None,
    },
    {
      label: 'Extra Small',
      value: EDataViewGapSizes.ExtraSmall,
    },
    {
      label: 'Small',
      value: EDataViewGapSizes.Small,
    },
    {
      label: 'Normal',
      value: EDataViewGapSizes.Normal,
    },
    {
      label: 'Large',
      value: EDataViewGapSizes.Large,
    },
    {
      label: 'Extra Large',
      value: EDataViewGapSizes.ExtraLarge,
    },
  ],
};

export enum EGraphType {
  Bar = 'bar',
  Line = 'line',
  Pie = 'pie',
}

const GraphLayoutMenuOptions = {
  graphType: [
    {
      label: 'Bar',
      value: EGraphType.Bar,
    },
    {
      label: 'Line',
      value: EGraphType.Line,
    },
    {
      label: 'Pie',
      value: EGraphType.Pie,
    },
  ],
};

type TableMenu = {
  id: string;
  label: string;
  defaultValue: any;
  type: string;
  options?: any[];
};

const ListLayoutMenu: TableMenu[] = [
  {
    id: 'gap',
    label: 'Vertical Gap',
    defaultValue: EDataViewGapSizes.None,
    type: 'select',
    options: CardLayoutMenuOptions.gaps,
  },
  {
    id: 'listCardType',
    label: 'Type of card',
    defaultValue: 'default',
    type: 'select',
    options: ListLayoutMenuOptions.listCardType,
  },
  {
    id: 'openDataIn',
    label: 'Open data in',
    defaultValue: 'default',
    type: 'select',
    options: TableLayoutMenuOptions.openDataIn,
  },
];
const TableLayoutMenu: TableMenu[] = [
  {
    id: 'verticalCellSize',
    label: 'Vertical Cell Size',
    defaultValue: 1,
    type: 'select',
    options: TableLayoutMenuOptions.verticalCellSize,
  },
  {
    label: 'Vertical Spacing',
    id: 'verticalSpacing',
    defaultValue: 'normal',
    type: 'select',
    options: TableLayoutMenuOptions.verticalSpacing,
  },
  {
    label: 'Show vertical lines',
    defaultValue: true,
    id: 'showVerticalLines',
    type: 'toggle',
  },
  {
    label: 'Show Manage Properties column',
    defaultValue: true,
    id: 'showManagePropertiesColumn',
    type: 'toggle',
  },
  {
    label: 'Open data in',
    id: 'openDataIn',
    defaultValue: 'default',
    type: 'select',
    options: TableLayoutMenuOptions.openDataIn,
  },
];

const CardLayoutMenu: TableMenu[] = [
  {
    id: 'maxColumns',
    label: 'Max number of columns',
    defaultValue: 3,
    type: 'select',
    options: CardLayoutMenuOptions.maxColumns,
  },
  {
    id: 'gap',
    label: 'Gap',
    defaultValue: 'normal',
    type: 'select',
    options: CardLayoutMenuOptions.gaps,
  },
  {
    id: 'cardType',
    label: 'Type of card',
    defaultValue: 'simple',
    type: 'select',
    options: CardLayoutMenuOptions.cardType,
  },
  {
    id: 'openDataIn',
    label: 'Open data in',
    defaultValue: 'default',
    type: 'select',
    options: TableLayoutMenuOptions.openDataIn,
  },
];

const GraphLayoutMenu: TableMenu[] = [
  {
    id: 'graphType',
    label: 'Graph Type',
    defaultValue: EGraphType.Bar,
    type: 'select',
    options: GraphLayoutMenuOptions.graphType,
  },
  {
    id: 'openDataIn',
    label: 'Open data in',
    defaultValue: 'default',
    type: 'select',
    options: TableLayoutMenuOptions.openDataIn,
  },
];

const KanbanLayoutMenu: TableMenu[] = [
  {
    id: 'gap',
    label: 'Gap',
    defaultValue: EDataViewGapSizes.Normal,
    type: 'select',
    options: CardLayoutMenuOptions.gaps,
  },
  {
    id: 'groupByProperty',
    label: 'Group by',
    defaultValue: Constants.Properties.status,
    type: 'select',
    options: [
      {
        label: 'Status',
        value: Constants.Properties.status,
      },
    ],
  },
  {
    id: 'openDataIn',
    label: 'Open data in',
    defaultValue: EOpenTableDataIn.Default,
    type: 'select',
    options: TableLayoutMenuOptions.openDataIn,
  },
];

export const LayoutOptionConfig = {
  [ViewLayoutType.Table]: {
    icon: 'table-cells',
    label: 'Table',
    menu: TableLayoutMenu,
  },
  [ViewLayoutType.Card]: {
    icon: 'table-cells-large',
    label: 'Cards',
    menu: CardLayoutMenu,
  },
  [ViewLayoutType.List]: {
    icon: 'list',
    label: 'List',
    menu: ListLayoutMenu,
  },
  [ViewLayoutType.Graph]: {
    icon: 'chart-line',
    label: 'Graph',
    menu: GraphLayoutMenu,
  },
  [ViewLayoutType.Kanban]: {
    icon: 'columns',
    label: 'Kanban',
    menu: KanbanLayoutMenu,
  },
};
