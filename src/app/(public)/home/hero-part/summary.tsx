//fonts
import { fonts } from "@/lib/fonts";

//components
import Btn from "@/ui/components/btns/btn";

//lib
import { ComponentList } from "@/lib/render";

//assets
import { summaryBtns } from "@/assets/var/compLists";

//styles
import "./summary.css";

export default function Summary() {
  return (
    <div id="summary">
      <h1 className={fonts.imperial.className}>LEO MURAIL</h1>
      <h2>PORTFOLIO</h2>
      <p>
        Développeur Fullstack &amp; Concepteur d&apos;Applications (CDA RNCP 6) — En
        transition vers le DevOps &amp; la Cybersécurité. Issu
        d&apos;expériences en développement frontend et fullstack, je
        m&apos;oriente vers la conception logicielle, l&apos;automatisation et
        les bonnes pratiques sécurité. À la recherche d&apos;une alternance DevOps
        pour mon MSc Cloud &amp; Cybersécurité à Epitech.
      </p>
      <ComponentList array={summaryBtns} Comp={Btn} className="btns" />
    </div>
  );
}
