import { canDrag } from '../lib/pointer';
import Folder from './Folder';

/**
 * A pile of loose cut-out photos: the Folder engine (springy fan-out, grab and
 * drag, click to zoom) without the folder around it.
 */
export default function PhotoStack(props: { images: string[]; alt?: string; size?: number }) {
  return (
    <Folder
      bare
      size={props.size}
      intro={false}
      zoomScale={1.9}
      draggable={canDrag()}
      items={props.images.map((image) => ({ image, alt: props.alt }))}
    />
  );
}
