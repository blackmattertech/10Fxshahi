/**
 * International manufacturing network map — designed asset from cara2.
 */
export default function ManufacturingMap() {
  return (
    <div className="mfg-map" data-reveal>
      <img
        className="mfg-map__image"
        src="/images/cara2/ten-fabrics-international-map-india-full-outline.webp"
        alt="Manufacturing network across Greece, Turkey, Bangladesh, with India as next phase"
        draggable={false}
        data-reveal-image
      />
    </div>
  );
}
