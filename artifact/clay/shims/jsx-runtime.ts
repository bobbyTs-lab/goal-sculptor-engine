// Automatic JSX runtime on top of the global React: createElement accepts
// children inside props when no extra arguments are passed.
const R = (window as unknown as { React: typeof import("react") }).React;
export const Fragment = R.Fragment;
export function jsx(type: unknown, props: Record<string, unknown>, key?: unknown) {
  return R.createElement(type as never, (key === undefined ? props : { ...props, key }) as never);
}
export const jsxs = jsx;
