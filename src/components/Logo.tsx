import { createPhone } from '../lib/media';
import StickerPeel from './StickerPeel';


export default function Logo() {
  const phone = createPhone();

  return (
    <div
      class="relative block h-20 w-50 shrink-0 phone:h-14 phone:w-36"
      aria-label="Mile of Threads"
    >
      <StickerPeel
        draggable={false}
        swing={0.1}
        finish={"matte"}
        rotate={-5}
        intro={false}
        href='/#'
        dpr={phone() ? 1.5 : 2}
        imageSrc="/newFreeMOTlogo.svg" width={phone() ? 158 : 220} />
    </div>
  );
}
