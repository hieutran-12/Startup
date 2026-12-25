export type FxState = 'start' | 'active' | 'done';
export type FxProps = { config: Record<string, string>; onState?: (state: FxState) => void };
