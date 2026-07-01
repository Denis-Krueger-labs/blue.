type InfoCardProps = {
  title: string;
  text: string;
  index?: string;
};

export function InfoCard({ title, text, index }: InfoCardProps) {
  return (
    <article className="info-card">
      {index && <span className="info-card-index">{index}</span>}
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}