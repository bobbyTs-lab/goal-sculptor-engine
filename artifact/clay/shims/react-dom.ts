const D = (window as unknown as { ReactDOM: typeof import("react-dom") & typeof import("react-dom/client") }).ReactDOM;
export default D;
export const { createPortal, flushSync, createRoot } = D;
