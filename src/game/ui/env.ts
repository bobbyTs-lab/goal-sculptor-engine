/** True when running as the standalone published page rather than inside TELOS. */
export function isStandalone(): boolean {
  return typeof window !== 'undefined' && !!(window as Window & { CHRONICLE_STANDALONE?: boolean }).CHRONICLE_STANDALONE;
}
