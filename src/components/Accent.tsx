import type { ParentProps } from 'solid-js';

/** Curvy playful accent word inside a heading. */
export function Accent(props: ParentProps) {
  return (
    <span class="inline-block pr-1 font-curvy font-normal tracking-[0.5px] not-italic">
      {props.children}
    </span>
  );
}
