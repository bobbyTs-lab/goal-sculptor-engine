// The artifact loads React 18.3.1's UMD build from cdnjs (window.React);
// these shims let the bundled app import it as if it were a module.
const R = (window as unknown as { React: typeof import("react") }).React;
export default R;
export const { useCallback, useEffect, useMemo, useRef, useState, forwardRef, createElement, Fragment, Children, memo } = R;
