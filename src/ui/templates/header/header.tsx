//components
import HeaderOverlay, { type OverlaySocialLink } from "./overlay";
import HeaderBar from "./headerBar";

//styles
import "./header.css";

interface HeaderProps {
  socialLinks?: OverlaySocialLink[];
}

export default function Header({ socialLinks = [] }: HeaderProps) {
  return (
    <section id="header" className="no-max-width">
      <HeaderBar />
      <HeaderOverlay socialLinks={socialLinks} />
    </section>
  );
}
