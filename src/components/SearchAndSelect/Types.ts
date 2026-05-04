export interface SuggestionList {
  label: string;
  suggestions: SuggestionItem[];
}

export interface SuggestionItem {
  label: string;
  value: string;
  tooltip?: string;
  subSuggestions?: SuggestionList;
}

export type FlattenedList = {
  labels: string[];
  values: string[];
}[];


export enum ListPosValues {
  left = 'left',
  right = 'right'
}

