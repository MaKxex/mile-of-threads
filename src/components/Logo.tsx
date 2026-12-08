import StickerPeel from './StickerPeel';


export default function Logo() {

  return (
    <div
      class="relative block h-20 w-50 shrink-0"
      aria-label="Loop &amp; Needle"
    >
      <StickerPeel
        draggable={false}
        swing={0.1}
        finish={"matte"}
        rotate={-5}
        intro={false}
        href='/#'
        imageSrc="/newFreeMOTlogo.svg" width={200} />
    </div>
  );
}
