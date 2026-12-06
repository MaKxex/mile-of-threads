import type { JSX } from '@solidjs/web';

function Svg(props: { class?: string; children: JSX.Element }) {
  return (
    <svg
      class={props.class}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {props.children}
    </svg>
  );
}

type IconProps = { class?: string };

export const Mark = (p: IconProps) => (
  <Svg class={p.class}>
    <circle cx="12" cy="12" r="8" />
    <path d="M5 19L19 5" />
    <path d="M15 5h4v4" />
  </Svg>
);

export const PlusCircle = (p: IconProps) => (
  <Svg class={p.class}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
  </Svg>
);

export const Bag = (p: IconProps) => (
  <Svg class={p.class}>
    <path d="M6 8h12l1 12H5L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </Svg>
);

export const Upload = (p: IconProps) => (
  <Svg class={p.class}>
    <path d="M12 15V4" />
    <polyline points="7 9 12 4 17 9" />
    <path d="M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2" />
  </Svg>
);

export const Heart = (p: IconProps) => (
  <Svg class={p.class}>
    <path d="M12 20.5s-7-4.5-9-8.5C1.5 9 3.5 5.5 7 5.5c2 0 3.5 1 5 2.8 1.5-1.8 3-2.8 5-2.8 3.5 0 5.5 3.5 4 6.5-2 4-9 8.5-9 8.5Z" />
  </Svg>
);

export const ArrowLeft = (p: IconProps) => (
  <Svg class={p.class}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </Svg>
);

export const ArrowRight = (p: IconProps) => (
  <Svg class={p.class}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </Svg>
);

export const Pause = (p: IconProps) => (
  <Svg class={p.class}>
    <line x1="9" y1="6" x2="9" y2="18" />
    <line x1="15" y1="6" x2="15" y2="18" />
  </Svg>
);

export const Play = (p: IconProps) => (
  <Svg class={p.class}>
    <polygon points="8 6 19 12 8 18 8 6" fill="currentColor" stroke="none" />
  </Svg>
);

export const PartnerIcons = {
  plus: () => (
    <Svg>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </Svg>
  ),
  star: () => (
    <Svg>
      <polygon points="12 3 15 9 21 10 16.5 14.5 17.5 21 12 18 6.5 21 7.5 14.5 3 10 9 9 12 3" />
    </Svg>
  ),
  square: () => (
    <Svg>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3" />
    </Svg>
  ),
  peak: () => (
    <Svg>
      <path d="M4 17l6-10 4 6 3-4 3 8H4z" />
    </Svg>
  ),
  drop: () => (
    <Svg>
      <path d="M12 3c4 4 6 7.5 6 11a6 6 0 1 1-12 0c0-3.5 2-7 6-11z" />
    </Svg>
  ),
  rings: () => (
    <Svg>
      <circle cx="9" cy="12" r="5" />
      <circle cx="15" cy="12" r="5" />
    </Svg>
  ),
};
