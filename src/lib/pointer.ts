// Touch screens: a finger on a photo must keep scrolling the page, so no dragging.
export const canDrag = () => !(typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches);
