export type ClassValue = string | number | null | false | undefined | ClassValue[] | {
    [key: string]: boolean | null | undefined;
};
export declare function cn(...inputs: ClassValue[]): string;
export default cn;
