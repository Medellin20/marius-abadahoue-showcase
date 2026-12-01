import Label from "@/components/Label";
import { socialLinks } from "@/components/Footer";
import {
  Clock3,
  Dumbbell,
  MapPin,
  MoveUpRight,
  ShieldCheck,
  Trophy,
} from "lucide-react";

export default function Salle() {
  return (
    <section
      id="salle"
      className="scroll-mt-24 bg-[#f4eee5] py-24 text-[#171619] lg:py-32"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="relative min-h-[430px] overflow-hidden bg-[#222] sm:min-h-[580px]">
            <img
              src="/salle-de-musculation.png"
              alt="Espace d’entraînement et de musculation"
              className="absolute inset-0 h-full w-full object-cover opacity-85 grayscale-[0.35]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171619]/90 via-transparent to-[#171619]/10" />
            <div className="absolute left-5 top-5 flex items-center gap-3 bg-[#f4eee5] px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em]">
              <MapPin className="h-4 w-4 text-[#9b2d35]" />
              Cococodji · Bénin
            </div>
            <div className="absolute bottom-8 left-6 right-6">
              <p className="font-display text-5xl uppercase leading-none text-white sm:text-6xl">
                La discipline
                <br />
                <span className="text-[#f4c660]">se partage.</span>
              </p>
              <p className="mt-4 max-w-xs text-sm leading-6 text-[#f4eee5]">
                Retrouvez l’univers de Patati et donnez une nouvelle direction à
                votre entraînement.
              </p>
            </div>
          </div>
          <div>
            <Label>La salle de Patati</Label>
            <h1 className="font-display text-[clamp(2.6rem,7vw,6.2rem)] uppercase leading-[0.82]">
              Votre prochain
              <br />
              <span className="text-[#9b2d35]">point de départ.</span>
            </h1>
            <p className="mt-8 text-base leading-7 text-[#5e5650]">
              À Cococodji, la salle de Marius Abadahoué, dit Patati, est le lieu
              pour faire le premier pas vers vos objectifs : reprendre une
              activité, développer votre force ou donner plus de régularité à
              votre pratique.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#5e5650]">
              Envie d’un suivi coaching ? Une première visite permet de parler
              de votre niveau, de vos attentes et de vos disponibilités avec le
              coach, pour préparer un accompagnement adapté.
            </p>
            <div className="mt-8 grid gap-6 border-t border-[#171619]/15 pt-8 sm:grid-cols-2">
              {[
                {
                  Icon: Dumbbell,
                  title: "Un objectif clair",
                  copy: "Force, prise de muscle ou remise en forme : définissez ce que vous voulez construire.",
                },
                {
                  Icon: ShieldCheck,
                  title: "Un suivi à votre mesure",
                  copy: "Échangez avec le coach pour adapter votre parcours à votre niveau et à votre rythme.",
                },
                {
                  Icon: Trophy,
                  title: "L’expérience de Patati",
                  copy: "Découvrez l’approche de Marius et la place de la discipline dans sa pratique.",
                },
                {
                  Icon: Clock3,
                  title: "Le goût de la régularité",
                  copy: "Faites de l’entraînement un rendez-vous dans votre semaine, avec des objectifs progressifs.",
                },
              ].map(({ Icon, title, copy }) => (
                <div key={title} className="flex gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-[#9b2d35]" />
                  <div>
                    <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#6b6058]">
                      {copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden border border-[#171619]/15 bg-[#171619]/15 md:grid-cols-3">
          <div className="bg-[#eee5d9] p-6 sm:p-8">
            <MapPin className="mb-4 h-5 w-5 text-[#9b2d35]" />
            <h3 className="font-display text-2xl uppercase">Nous trouver</h3>
            <p className="mt-3 text-sm leading-6 text-[#5e5650]">
              Zone de Cococodji, Bénin
            </p>
            <p className="mt-2 font-mono text-sm font-bold tracking-wider">
              F62W+389
            </p>
            <p className="mt-1 text-xs text-[#6b6058]">
              Code de localisation Open Location Code
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=F62W%2B389%20Cococodji%20Benin"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border-b border-[#9b2d35] pb-1 text-sm font-semibold text-[#9b2d35]"
            >
              Voir sur la carte <MoveUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="bg-[#eee5d9] p-6 sm:p-8">
            <Clock3 className="mb-4 h-5 w-5 text-[#9b2d35]" />
            <h3 className="font-display text-2xl uppercase">
              Horaires d’ouverture
            </h3>
            <p className="mt-3 text-sm font-semibold text-[#9b2d35]">
              À confirmer auprès de la salle
            </p>
            <p className="mt-3 text-sm leading-6 text-[#5e5650]">
              Pour connaître les jours et heures d’ouverture exacts,
              renseignez-vous directement sur place ou contactez Patati via ses
              réseaux sociaux officiels.
            </p>
          </div>
          <div className="bg-[#eee5d9] p-6 sm:p-8">
            <Dumbbell className="mb-4 h-5 w-5 text-[#9b2d35]" />
            <h3 className="font-display text-2xl uppercase">
              Inscription & coaching
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#5e5650]">
              Pour vous inscrire et connaître les modalités, rendez-vous sur
              place ou retrouvez Marius sur TikTok sous le nom{" "}
              <a
                href={socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#9b2d35] underline underline-offset-4"
              >
                WFF PRO PATATI (@patati3107)
              </a>
              .
            </p>
            <p className="mt-3 text-sm leading-6 text-[#5e5650]">
              Pour un suivi personnalisé, demandez une première visite. Le coach
              vous recontactera pour confirmer le créneau.
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-sm leading-6 text-[#5e5650]">
            Votre objectif mérite un premier échange. Présentez votre projet au
            coach grâce au formulaire de visite.
          </p>
          <a
            href="/reservation"
            className="flex shrink-0 items-center gap-3 bg-[#171619] px-5 py-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f4eee5] hover:bg-[#9b2d35]"
          >
            Réserver une visite coaching
          </a>
        </div>
      </div>
    </section>
  );
}
