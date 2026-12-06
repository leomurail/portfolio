import Btn from "@/ui/components/btns/btn";

export default function NotFound() {
  return (
    <section className="public-status-page">
      <h2>404 - Page non trouvée</h2>
      <p>La page ou le projet que vous cherchez n&apos;existe pas ou n&apos;est plus disponible.</p>
      <div className="public-status-actions">
        <Btn path="/" color="blue">
          Retour à l&apos;accueil
        </Btn>
        <Btn path="/projects" color="dark-grey">
          Voir les projets
        </Btn>
      </div>
    </section>
  );
}
