type Props = { eyebrow: string; title: string; copy?: string; light?: boolean }
export default function SectionHeading({ eyebrow, title, copy, light = false }: Props) {
  return <div className={`section-heading ${light ? 'light' : ''}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </div>
}
