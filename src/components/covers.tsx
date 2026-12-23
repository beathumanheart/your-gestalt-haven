/**
 * The drawn covers for the free material and the course, by slug.
 *
 * Inline SVG rather than image files: they are a few hundred bytes each, sharp
 * at any size, and arrive with the prerendered HTML.
 */

const FRAME = "block w-full h-auto rounded-3xl";

const FeelingsMapCover = ({ label }: { label: string }) => (
  <svg viewBox="0 0 320 240" role="img" aria-label={label} className={`${FRAME} bg-secondary`}>
    <g fill="none" strokeWidth="13">
      <circle cx="160" cy="120" r="102" stroke="#C3D0BD" />
      <circle cx="160" cy="120" r="84" stroke="#AEC0A8" />
    </g>
    <g stroke="#DFE6DA" strokeWidth="3">
      <path d="M160 120V48a72 72 0 0 1 62.4 36z" fill="#C9745A" />
      <path d="M160 120l62.4-36a72 72 0 0 1 0 72z" fill="#D9A98A" />
      <path d="M160 120l62.4 36a72 72 0 0 1-62.4 36z" fill="#8FA7B0" />
      <path d="M160 120v72a72 72 0 0 1-62.4-36z" fill="#D8BC6A" />
      <path d="M160 120l-62.4 36a72 72 0 0 1 0-72z" fill="#E8C6BC" />
      <path d="M160 120L97.6 84A72 72 0 0 1 160 48z" fill="#B7B6A6" />
    </g>
    <circle cx="160" cy="120" r="30" fill="#2F5744" />
  </svg>
);

const AutomaticYesCover = ({ label }: { label: string }) => (
  <svg viewBox="0 0 320 240" role="img" aria-label={label} className={`${FRAME} bg-[#D9A98A]`}>
    <g className="font-display" fill="#232A21" fontSize="50">
      <text x="30" y="88">Yes</text>
      <text x="30" y="142" opacity=".62">Yes</text>
      <text x="30" y="196" opacity=".34">Yes</text>
    </g>
  </svg>
);

const FirstSessionCover = ({ label }: { label: string }) => (
  <svg viewBox="0 0 320 240" role="img" aria-label={label} className={`${FRAME} bg-rose`}>
    <g fill="none" strokeWidth="11" strokeLinejoin="round" strokeLinecap="round">
      <path d="M52 188v-62a22 22 0 0 1 44 0v26h42v36" stroke="#9A3F22" />
      <path d="M268 188v-62a22 22 0 0 0-44 0v26h-42v36" stroke="#2F5744" />
    </g>
  </svg>
);

const CourseCover = ({ label }: { label: string }) => (
  <svg viewBox="0 0 480 420" role="img" aria-label={label} className="block w-full h-auto">
    <path d="M204 30h72v118a122 122 0 1 1-72 0z" fill="#33402F" />
    <path d="M121 242c40-26 80-26 119 0s79 26 119 0a120 120 0 0 1-238 0z" fill="#C9603C" />
    <path d="M129 302c37-20 74-20 111 0s74 20 111 0a121 121 0 0 1-222 0z" fill="#E09A6B" />
    <circle cx="240" cy="196" r="17" fill="#E8C6BC" />
    <circle cx="218" cy="142" r="10" fill="#E8C6BC" fillOpacity=".75" />
    <circle cx="250" cy="96" r="7" fill="#E8C6BC" fillOpacity=".55" />
    <path d="M192 30h96" stroke="#8FA7B0" strokeWidth="12" strokeLinecap="round" />
  </svg>
);

const COVERS: Record<string, (props: { label: string }) => JSX.Element> = {
  course: CourseCover,
  "feelings-map": FeelingsMapCover,
  "automatic-yes": AutomaticYesCover,
  "first-session": FirstSessionCover,
};

const Cover = ({ slug, label }: { slug: string; label: string }) => {
  const Drawing = COVERS[slug];
  return Drawing ? <Drawing label={label} /> : null;
};

export default Cover;
