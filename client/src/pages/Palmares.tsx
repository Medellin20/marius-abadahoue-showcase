import Label from "@/components/Label";
const milestones = [
  [
    "2023—24",
    "Les premiers podiums",
    "Deux premières éditions des championnats nationaux. Marius apprend les critères, affine sa ligne et s’impose déjà comme un athlète à suivre.",
  ],
  [
    "OCT. 2025",
    "La consécration nationale",
    "À Porto-Novo, il remporte la catégorie reine Men's Body 1 (+80 kg), puis le Super podium et le titre de Meilleur athlète de l'année au Bénin.",
  ],
  [
    "AOÛT 2026",
    "Le sommet mondial",
    "À Yaoundé, il représente le Bénin au Championnat du Monde WFF et décroche le titre mondial dans la catégorie Super Body.",
  ],
];

export default function Palmares() {
  return (
    <section id="palmares" className="scroll-mt-24 bg-[#171619] py-24 lg:py-32">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <Label light>Palmarès</Label>
            <h1 className="font-display text-[clamp(2.6rem,8vw,7rem)] uppercase leading-[0.8]">
              Une trajectoire
              <br />
              <span className="text-[#9b2d35]">en or.</span>
            </h1>
          </div>
          <p className="font-mono text-[10px] uppercase leading-5 tracking-[0.16em] text-[#8e8580]">
            Début de carrière officielle
            <br />
            2023 / Porto-Novo → Yaoundé
          </p>
        </div>
        <div className="mt-12">
          {milestones.map(([year, title, copy]) => (
            <div
              key={year}
              className="grid gap-6 border-b border-white/10 py-8 sm:grid-cols-[130px_1fr]"
            >
              <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#bbaea4]">
                {year}
              </p>
              <details className="max-w-xl">
                <summary className="cursor-pointer font-display text-3xl uppercase text-[#f4eee5] hover:text-[#f4c660] sm:text-4xl">
                  {title}
                </summary>
                <p className="mt-4 text-base leading-7 text-[#c9bfb7]">
                  {copy}
                </p>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
