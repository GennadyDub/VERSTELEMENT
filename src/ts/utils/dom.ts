export function qs<T extends Element>(selector: string, scope: Document | Element = document): T | null {
  return scope.querySelector<T>(selector);
}

export function qsa<T extends Element>(selector: string, scope: Document | Element = document): T[] {
  return Array.from(scope.querySelectorAll<T>(selector));
}
