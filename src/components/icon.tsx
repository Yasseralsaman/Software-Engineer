import type { SVGProps } from 'react';

const paths = {
  arrow: 'M19 12H5m6 6-6-6 6-6',
  external: 'M6 18 18 6M7 6h11v11',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  laptop: 'M4 5h16v12H4z M2 20h20',
  router: 'M3 13h18v7H3z M6 13V6m12 7V6 M6 16.5h1m3 0h1',
  server: 'M4 3h16v7H4z M4 14h16v7H4z M7 6.5h1m-1 11h1',
  phone: 'M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2z M10 18h4',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  fork: 'M7 8v5a5 5 0 0 0 5 5h2m3-10v6a4 4 0 0 1-4 4M7 8a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm10 0a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm-3 13a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z',
  book: 'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 6v15',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  check: 'm4 12 5 5L20 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
} as const;

export function Icon({ name, ...props }: { name: keyof typeof paths } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  );
}
