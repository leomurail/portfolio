import { ContactRepository } from "@/repositories/contact.repository";
import ContactForm from "./contact-form/contactForm";
import Info from "./info/info";
import { fonts } from "@/lib/fonts";

import "./contact.css";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [settings, socialLinks, reasons] = await Promise.all([
    ContactRepository.getSettings(),
    ContactRepository.getSocialLinks("personal"),
    ContactRepository.getReasons(),
  ]);

  return (
    <div id="contact">
      <section className="contact-opening">
        <div className="container">
          <div className="contact-opening-inner">
            <h1 className="contact-title">
              PRENONS
              <span
                className={`contact-title-script ${fonts.imperial.className}`}
              >
                contact
              </span>
            </h1>
          </div>
        </div>
      </section>

      <section className="contact-main">
        <div className="container">
          <div className="contact-split">
            <Info settings={settings} socialLinks={socialLinks} />
            <ContactForm reasons={reasons} />
          </div>
        </div>
      </section>
    </div>
  );
}
