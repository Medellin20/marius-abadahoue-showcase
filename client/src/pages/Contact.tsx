import Label from "@/components/Label";
import { socialLinks } from "@/components/Footer";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[#9b2d35] py-20 text-[#fff8f0] lg:py-28"
    >
      <div className="container grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <Label light>Le prochain set</Label>
          <h1 className="font-display text-[clamp(3rem,9vw,8rem)] uppercase leading-[0.78]">
            On écrit
            <br />
            <span className="text-[#f4c660]">la suite ?</span>
          </h1>
          <p className="mt-8 max-w-md text-sm leading-6 text-[#f6d8cf]">
            Visite de la salle, coaching ou sélection boutique : dites-nous où
            vous en êtes. Le reste se construit ensemble.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 lg:items-end">
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#171619] px-5 py-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#f4eee5] hover:bg-[#f4eee5] hover:text-[#171619]"
          >
            Écrire sur Instagram
          </a>
          <a
            href={socialLinks.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-2 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#f8ddd6] hover:text-white"
          >
            Suivre Patati sur TikTok
          </a>
        </div>
      </div>
    </section>
  );
}
