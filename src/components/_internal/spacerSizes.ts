export type SpacerSize =
  | 'xxxxs'
  | 'xxxs'
  | 'xxs'
  | 'xs'
  | 's'
  | 'm'
  | 'l'
  | 'xl'
  | 'xxl'
  | 'xxxl'
  | 'xxxxl';

export const SPACER_SIZES: readonly SpacerSize[] = [
  'xxxxs',
  'xxxs',
  'xxs',
  'xs',
  's',
  'm',
  'l',
  'xl',
  'xxl',
  'xxxl',
  'xxxxl',
];

export function buildSpacerClassMap(prefix: string): Record<SpacerSize, string> {
  return SPACER_SIZES.reduce((acc, size) => {
    acc[size] = `${prefix}-${size}`;
    return acc;
  }, {} as Record<SpacerSize, string>);
}
