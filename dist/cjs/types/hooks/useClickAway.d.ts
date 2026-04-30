import { RefObject } from 'react';
export declare function useClickAway<T extends HTMLElement>(ref: RefObject<T>, handler: (event: MouseEvent | TouchEvent) => void, active?: boolean): void;
export default useClickAway;
