"use client";

import Btn from "@/ui/components/btns/btn";

export default function Error({ reset }: { reset?: () => void }) {
  return (
    <section className="public-status-page">
      <h2>Une erreur est survenue</h2>
      <p>Une erreur inattendue s&apos;est produite lors du chargement de cette page.</p>
      <div className="public-status-actions">
        <Btn
          type="button"
          color="blue"
          onClick={() => (reset ? reset() : window.location.reload())}
        >
          Réessayer
        </Btn>
        <Btn path="/" color="dark-grey">
          Retour à l&apos;accueil
        </Btn>
      </div>
    </section>
  );
}
