/**
 * Central icon registry — 24×24 stroke glyphs on a shared grid.
 * The Selçuklu Devresi system keeps iconography to a minimum: arrows,
 * wayfinding and social marks only. Ornament comes from seljuk.jsx.
 *
 *   <Icon name="arrowRight" size={18} />
 */

const glyphs = {
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  chevronLeft: <path d="m14 6-6 6 6 6" />,
  chevronRight: <path d="m10 6 6 6-6 6" />,
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="15" />
      <path d="M4 10h16" />
      <path d="M8 3.5v4M16 3.5v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m20 20-4.6-4.6" />
    </>
  ),
  send: (
    <>
      <path d="M20.5 3.5 10.2 13.8" />
      <path d="m20.5 3.5-6.4 17-3.9-6.7-6.7-3.9 17-6.4Z" />
    </>
  ),
  linkedin: (
    <path
      d="M5 3.5a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8ZM3 9.3h4V21H3V9.3Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9.3Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  x: (
    <path
      d="M17.2 3h3l-6.6 7.6L21.5 21h-6.1l-4.8-6.2L5.1 21h-3l7.1-8.1L1.7 3h6.2l4.3 5.7L17.2 3Zm-1 16.2h1.7L6.9 4.7H5.1l11.1 14.5Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <path d="M21.5 12c0-1.6-.1-3.3-.4-4.6a2.3 2.3 0 0 0-1.7-1.7C17.9 5.3 12 5.3 12 5.3s-5.9 0-7.4.4A2.3 2.3 0 0 0 2.9 7.4C2.6 8.7 2.5 10.4 2.5 12s.1 3.3.4 4.6c.2.8.9 1.5 1.7 1.7 1.5.4 7.4.4 7.4.4s5.9 0 7.4-.4a2.3 2.3 0 0 0 1.7-1.7c.3-1.3.4-3 .4-4.6Z" />
      <path d="m10 9.2 5 2.8-5 2.8V9.2Z" fill="currentColor" stroke="none" />
    </>
  ),
};

const Icon = ({ name, size = 24, strokeWidth = 1.8, className }) => {
  const glyph = glyphs[name];
  if (!glyph) return null;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      {glyph}
    </svg>
  );
};

export default Icon;
