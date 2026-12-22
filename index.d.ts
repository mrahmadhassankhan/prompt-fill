export function fill(template: string, vars?: Record<string, unknown>, opts?: { strict?: boolean }): string;
export function variables(template: string): string[];
export function template(tpl: string, opts?: { strict?: boolean }): (vars: Record<string, unknown>) => string;
export default fill;
