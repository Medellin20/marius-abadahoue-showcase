import Label from "@/components/Label";
import ChampionStats from "@/components/ChampionStats";

export default function Champion() {
  return (
    <section
      id="champion"
      className="scroll-mt-24 bg-[#f4eee5] py-24 text-[#171619] lg:py-32"
    >
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <Label>Le champion</Label>
            <h1 className="font-display text-[clamp(2.6rem,8vw,7rem)] uppercase leading-[0.83]">
              La force
              <br />
              <span className="text-[#9b2d35]">avec du sens.</span>
            </h1>
            <ChampionStats />
          </div>
          <div className="max-w-2xl lg:pt-12">
            <p className="font-display text-3xl uppercase leading-[1.05] sm:text-4xl">
              “Je lui dois ce trophée. C’est lui qui m’a formé pour que je
              devienne son dauphin.”
            </p>
            <div className="mt-12 grid gap-10 border-t border-[#171619]/15 pt-10 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b2d35]">
                  Le duo complice
                </p>
                <p className="mt-4 text-sm leading-7 text-[#5e5650]">
                  Marius attribue une immense part de ses performances à son
                  mentor et préparateur physique, <strong>Romain Zannou</strong>
                  , champion national du Bénin en 2024.
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b2d35]">
                  La méthode
                </p>
                <p className="mt-4 text-sm leading-7 text-[#5e5650]">
                  Nutrition stricte, gestion du sommeil et entraînements
                  intensifs : la victoire est une somme de choix quotidiens.
                </p>
              </div>
            </div>
            <a
              href="/reservation"
              className="mt-10 flex items-center gap-3 border-b-2 border-[#9b2d35] pb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
            >
              Travailler avec l’équipe
            </a>
            <a
              className="mt-5 inline-block font-semibold underline underline-offset-4"
              href="/palmares"
            >
              Explorer le palmarès
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
