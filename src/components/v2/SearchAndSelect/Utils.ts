import { SuggestionItem, SuggestionList } from './Types';
import { FlattenedList } from './Types';

export const SEARCH_SELECT_SEPARATOR = '~';

export const isValueInListShallow = (
  suggestionList: SuggestionList,
  value: string,
  strict = true
): boolean => {
  return (
    suggestionList.suggestions.filter((item) =>
      strict
        ? item.value === value
        : item.label?.toLowerCase().includes(value?.toLowerCase())
    ).length > 0
  );
};

export const isValueInListDeep = (
  suggestionList: SuggestionList,
  value: string,
  strict = true
): boolean => {
  const shallow = isValueInListShallow(suggestionList, value, strict);
  return (
    shallow ||
    suggestionList.suggestions.findIndex((curr) => {
      const isPresentInSubSuggestions = curr.subSuggestions
        ? isValueInListDeep(curr.subSuggestions, value, strict)
        : false;
      return isPresentInSubSuggestions;
    }) > -1
  );
};

export const filterSortSuggestions = (
  suggestionList: SuggestionList,
  searchValue: string
) => {
  const suggestions: SuggestionItem[] = [];

  suggestionList.suggestions.forEach((suggestion) => {
    if (
      !suggestion.subSuggestions &&
      suggestion.label?.toLowerCase().includes(searchValue?.toLowerCase())
    ) {
      suggestions.push(suggestion);
    } else if (
      suggestion.subSuggestions &&
      isValueInListDeep(suggestion.subSuggestions, searchValue, false)
    ) {
      suggestions.push({
        ...suggestion,
        subSuggestions: {
          ...suggestion.subSuggestions,
          suggestions: filterSortSuggestions(suggestion.subSuggestions, searchValue),
        },
      });
    }
  });

  return suggestions.sort((a, b) => {
    if (a.label > b.label) return 1;
    if (a.label < b.label) return -1;
    return 0;
  });
};

export const getList = (suggestionList: SuggestionList, value: string) => {
  const splitValue = value.split(SEARCH_SELECT_SEPARATOR);

  if (splitValue.length === 1 && isValueInListShallow(suggestionList, splitValue[0])) {
    const item = suggestionList.suggestions.filter((item) => item.value === value)[0]
      ?.subSuggestions;
    return item;
  }

  let list: SuggestionList | undefined;

  suggestionList.suggestions.forEach((suggestionItem) => {
    if (suggestionItem.subSuggestions && suggestionItem.value === splitValue[0]) {
      list = getList(
        suggestionItem.subSuggestions,
        splitValue.slice(1).join(SEARCH_SELECT_SEPARATOR)
      );
    }
  });

  return list;
};
export const createFlattenedList = (suggestionList: SuggestionList): FlattenedList => {
  return suggestionList.suggestions.flatMap((item) => getAllPathsAndLabels(item));
};

const getAllPathsAndLabels = (
  suggestionItem: SuggestionItem,
  pathsAndLabels?: { labels: string[]; values: string[] }
): Array<{ labels: string[]; values: string[] }> => {
  if (suggestionItem.subSuggestions) {
    return suggestionItem.subSuggestions.suggestions.flatMap((item) =>
      getAllPathsAndLabels(item, {
        labels: [...(pathsAndLabels?.labels ?? []), suggestionItem.subSuggestions!.label],
        values: [...(pathsAndLabels?.values ?? []), suggestionItem.value],
      })
    );
  }

  return [
    {
      labels: [...(pathsAndLabels?.labels ?? []), suggestionItem.label],
      values: [...(pathsAndLabels?.values ?? []), suggestionItem.value],
    },
  ];
};

export interface HierarchicalSelectOption {
  value: string | number;
  label: string;
  parents?: (string | number)[];
  showAtTopLevel?: boolean;
}

export function buildSuggestionListFromSelectOptions(
  selectOptions: HierarchicalSelectOption[],
  parent?: string | number,
  label?: string
): SuggestionList {
  return {
    label: label ?? 'NAME',
    suggestions: buildSuggestionItems(selectOptions, parent),
  };
}

function buildSuggestionItems(
  selectOptions: HierarchicalSelectOption[],
  parent?: string | number
): SuggestionItem[] {
  const levelOptions = selectOptions.filter((option) => {
    if (parent) {
      return option.parents?.includes(parent);
    }
    return option.showAtTopLevel || !option.parents || option.parents.length === 0;
  });

  return levelOptions
    .map((o) => {
      const subSuggestions = buildSuggestionListFromSelectOptions(
        selectOptions,
        o.value,
        o.label
      );

      if (subSuggestions?.suggestions?.length) {
        return {
          label: o.label as string,
          value: o.value as string,
          subSuggestions,
        };
      }
      return {
        label: o.label as string,
        value: o.value as string,
      };
    })
    .sort((a, b) => {
      if (a.label > b.label) return 1;
      if (a.label < b.label) return -1;
      return 0;
    });
}

export function getLabel(suggestionList: SuggestionList, path: string[]): string {
  for (const suggestion of suggestionList.suggestions) {
    if (suggestion.value === path[0]) {
      if (suggestion.subSuggestions && path.length > 1) {
        return getLabel(suggestion.subSuggestions, path.slice(1));
      }
      return suggestion.label;
    }
  }
  return '';
}
