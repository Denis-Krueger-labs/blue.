import { imageSlots } from '../../data/images';
import type { ImageSlotId } from '../../data/images';

export function ImageSlot({ id, label: customLabel }: { id: ImageSlotId; label?: string }) {
  const { src, alt, label: defaultLabel } = imageSlots[id];
  const label = customLabel ?? defaultLabel;
  if (src) return <img src={src} alt={alt} loading={id === '01' || id === 'team-12' ? 'eager' : 'lazy'} decoding="async" fetchPriority={id === '01' ? 'high' : 'auto'} data-image-slot={id} />;
  return (
    <div className="blue-image-placeholder" role="img" aria-label={`Bildplatzhalter ${id}: ${label}`} data-image-slot={id}>
      <div className="blue-image-placeholder-text" aria-hidden="true">
        <strong>Bild {id}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}
