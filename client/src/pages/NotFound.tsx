export default function NotFound() {
  return (
    <section className="container py-24">
      <h1 className="font-display text-5xl uppercase">Page introuvable</h1>
      <p className="mt-4 text-[#d6cbc2]">
        Vérifiez l’adresse ou poursuivez votre visite depuis l’accueil.
      </p>
      <a
        className="mt-8 inline-block bg-[#9b2d35] px-5 py-3 font-semibold text-white hover:bg-[#b33741]"
        href="/"
      >
        Retour à l’accueil
      </a>
    </section>
  );
}
