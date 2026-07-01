type ImagePanelProps = {
  src: string;
  alt: string;
  label?: string;
};

export function ImagePanel({ src, alt, label }: ImagePanelProps) {
  return (
    <figure className="image-panel">
      <img src={src} alt={alt} />
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}