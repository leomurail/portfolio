import ContactForm from "./contact-form/contactForm";
import Info from "./info/info";
import { fonts } from "@/lib/fonts";

import "./contact.css";

export default function Page() {
  return (
    <div id="contact">
      <section className="contact-opening">
        <div className="container">
          <div className="contact-opening-inner">
            <h1 className="contact-title">
              PARLONS DE VOTRE
              <span
                className={`contact-title-script ${fonts.imperial.className}`}
              >
                projet
              </span>
            </h1>
          </div>
        </div>
      </section>

      <section className="contact-main">
        <div className="container">
          <div className="contact-split">
            <Info />
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
