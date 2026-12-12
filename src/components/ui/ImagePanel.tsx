import { ImageSlot } from './ImageSlot';
import type { ImageSlotId } from '../../data/images';

type ImagePanelProps = { id: ImageSlotId; label?: string };

export function ImagePanel({ id, label }: ImagePanelProps) {
  return <figure className="image-panel"><ImageSlot id={id} />{label && <figcaption>{label}</figcaption>}</figure>;
}
