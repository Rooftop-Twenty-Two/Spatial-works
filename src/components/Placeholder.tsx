/* ------------------------------------------------------------------ */
/*  PLACEHOLDER LAYOUT — lorem ipsum + grey image blocks that show the   */
/*  structure of each category / project page until Jonathan supplies   */
/*  the real copy and photography. Deliberately not real copy, so it    */
/*  can't be read as proposed content.                                  */
/* ------------------------------------------------------------------ */

export const LOREM_SHORT = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.'

export const LOREM_PARAGRAPHS = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
]

export const LOREM_FEATURES = [
  { title: 'Lorem ipsum', body: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.' },
  { title: 'Dolor sit amet', body: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.' },
  { title: 'Consectetur', body: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet consectetur.' },
]

/** Grey block standing in for a photo. */
export function ImagePlaceholder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl bg-cloud text-space ${className}`}
      aria-hidden="true"
    >
      <span className="eyebrow">Image</span>
    </div>
  )
}
