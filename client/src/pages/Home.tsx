const heroImage = "/WhatsApp%20Image%202026-09-20%20at%2000.09.14.jpeg";

export default function Home() {
  return (
    <section className="relative flex min-h-[min(680px,85svh)] items-end overflow-hidden border-b border-white/10 lg:min-h-[840px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(155,45,53,0.32),transparent_32%),linear-gradient(90deg,#111113_0%,rgba(17,17,19,0.76)_38%,rgba(17,17,19,0.28)_100%)]" />
      <div
        className="absolute inset-y-0 right-0 w-full bg-cover bg-center opacity-80 mix-blend-screen lg:w-[67%]"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="hero-noise absolute inset-0 opacity-40" />
      <div className="container relative z-10 grid w-full gap-12 pb-16 pt-24 lg:grid-cols-[1fr_360px] lg:pb-24">
        <div className="max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 bg-[#f4eee5] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#111113]">
              <span className="h-2 w-2 rounded-full bg-[#9b2d35]" />
              Champion du monde WFF 2026
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c4b7ad]">
              Bénin · Super Body
            </span>
          </div>
          <h1 className="font-display text-[clamp(3.25rem,10vw,8rem)] uppercase leading-[0.9] tracking-[-0.035em]">
            Patati
            <br />
            <span className="pl-[11vw] text-[#9b2d35]">Patata</span>
          </h1>
          <p className="mt-10 max-w-xl border-l-2 border-[#9b2d35] pl-5 text-base leading-7 text-[#d6cbc2] sm:text-lg">
            Marius Bignon Abadahoué. Une discipline de fer, une vision claire et
            le drapeau béninois au sommet du bodybuilding mondial.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/champion"
              className="flex items-center gap-3 bg-[#9b2d35] px-5 py-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#bc3943]"
            >
              Découvrir son histoire
            </a>
            <a
              href="/catalogue"
              className="flex items-center gap-3 px-2 py-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] hover:text-[#f4c660]"
            >
              Voir le catalogue
            </a>
            <a
              href="/reservation"
              className="px-2 py-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] hover:text-[#f4c660]"
            >
              Réserver une visite
            </a>
          </div>
        </div>
        <div className="hidden self-end border-l-2 border-[#f4c660] bg-[#111113]/90 p-6 shadow-xl backdrop-blur-sm lg:block">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#eee5dc]">
            Dernière consécration
          </p>
          <p className="mt-4 font-display text-5xl uppercase leading-[0.95] text-white">
            Yaoundé
            <br />
            <span className="text-[#f4c660]">2026</span>
          </p>
          <p className="mt-5 max-w-[260px] text-base leading-7 text-[#f4eee5]">
            Le titre mondial WFF rejoint une trajectoire déjà marquée par 9
            médailles et 4 trophées.
          </p>
        </div>
      </div>
    </section>
  );
}
