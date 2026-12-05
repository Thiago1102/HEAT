import { clubData } from "../config/clubData";

export default function About() {
  const { title, paragraphs } = clubData.about;

  return (
    <section id="quienes-somos" className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="mb-8 text-3xl font-bold uppercase tracking-widest">{title}</h2>
        {paragraphs.map((p) => (
          <p key={p} className="mb-4 leading-relaxed text-neutral-300">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
