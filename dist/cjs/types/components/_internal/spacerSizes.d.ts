export type SpacerSize = 'xxxxs' | 'xxxs' | 'xxs' | 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl' | 'xxxl' | 'xxxxl';
export declare const SPACER_SIZES: readonly SpacerSize[];
export declare function buildSpacerClassMap(prefix: string): Record<SpacerSize, string>;
