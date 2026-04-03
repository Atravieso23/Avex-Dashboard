// Minimal inline SVG icon system (no external dependency)
const PATHS = {
  refresh:  'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8 M3 3v5h5',
  chevDown: 'M6 9l6 6 6-9',
  x:        'M18 6L6 18M6 6l12 12',
  maximize: 'M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3',
  send:     'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
  spark:    'M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z',
  award:    'M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M8.21 13.89L7 23l5-3 5 3-1.21-9.12',
  battery:  'M17 8h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1M3 8h13v9H3z',
  dollar:   'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
  sigma:    'M18 7V4H6l6 8-6 8h12v-3',
  bar:      'M18 20V10M12 20V4M6 20v-6',
  users:    'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  truck:    'M1 3h15v13H1z M16 8h4l3 3v5h-7z M5.5 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18.5 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  filter:   'M22 3H2l8 9.46V19l4 2V12.46L22 3z',
  package:  'M12.89 1.45l8 4.49A2 2 0 0 1 22 7.74v8.52a2 2 0 0 1-1.11 1.8l-8 4.49a2 2 0 0 1-1.78 0l-8-4.49A2 2 0 0 1 2 16.26V7.74A2 2 0 0 1 3.11 5.94l8-4.49a2 2 0 0 1 1.78 0z M2.32 6.16L12 12l9.68-5.84 M12 22.76V12',
  calendar: 'M3 4h18v18H3z M16 2v4M8 2v4M3 10h18',
  chat:     'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  arrowL:   'M19 12H5M12 19l-7-7 7-7',
  fileUp:   'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M12 18v-6 M9 15l3-3 3 3',
  alert:    'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 8v4 M12 16h.01',
}

export default function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
