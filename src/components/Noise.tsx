/** Tactile film-grain layer; opacity follows the studio's `--noise-opacity`. */
export function Noise() {
  return (
    <div
      class="pointer-events-none absolute inset-0 bg-noise bg-size-[180px_180px] bg-repeat opacity-(--noise-opacity) mix-blend-overlay transition-opacity duration-300 phone:hidden"
      aria-hidden="true"
    />
  );
}
