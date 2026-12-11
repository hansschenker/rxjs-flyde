export const scale = (celsius: number): number => (celsius * 9) / 5;
export const offset = (scaled: number): number => scaled + 32;
