import { createRoot } from 'react-dom/client';
import ChronicleApp from './ui/ChronicleApp';

// Entry point for the standalone, single-file build (npm run build:artifact).
(window as Window & { CHRONICLE_STANDALONE?: boolean }).CHRONICLE_STANDALONE = true;
createRoot(document.getElementById('chronicle-root')!).render(<ChronicleApp />);
