import Form from "next/form";
import Image from "next/image";

import Btn from "@/ui/components/btns/btn";

import "./contactForm.css";

export interface ContactReasonOption {
  id: number;
  value: string;
  label: string;
}

interface ContactFormProps {
  reasons?: ContactReasonOption[];
}

const DEFAULT_REASONS: ContactReasonOption[] = [
  {
    id: 1,
    value: "alternance-devops",
    label: "Opportunité d'alternance DevOps",
  },
  {
    id: 2,
    value: "echange-tech",
    label: "Échange technique / Architecture & SaaS",
  },
  { id: 3, value: "cliver", label: "Marque CLIVER" },
  { id: 4, value: "autre", label: "Autre" },
];

export default function ContactForm({ reasons = [] }: ContactFormProps) {
  const options = reasons.length > 0 ? reasons : DEFAULT_REASONS;

  return (
    <div className="contact-form-col">
      <Form action="/contact" className="contact-form">
        <div className="contact-row-2">
          <div className="contact-field">
            <label className="contact-field-label" htmlFor="contact-name">
              Nom*
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              className="contact-input"
              placeholder="Léo Dupont"
              required
            />
          </div>
          <div className="contact-field">
            <label className="contact-field-label" htmlFor="contact-email">
              Email*
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="contact-input"
              placeholder="nom@entreprise.fr"
              required
            />
          </div>
        </div>

        <div className="contact-row-2">
          <div className="contact-field">
            <label className="contact-field-label" htmlFor="contact-company">
              Entreprise
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              className="contact-input"
              placeholder="Optionnel"
            />
          </div>
          <div className="contact-field">
            <label className="contact-field-label" htmlFor="contact-phone">
              Téléphone
            </label>
            <input
              id="contact-phone"
              name="tel"
              type="tel"
              className="contact-input"
              placeholder="Optionnel"
            />
          </div>
        </div>

        <div className="contact-field">
          <label className="contact-field-label" htmlFor="contact-demand">
            Demande*
          </label>
          <select
            id="contact-demand"
            className="contact-select"
            name="demand"
            defaultValue={options[0]?.value}
            required
          >
            {options.map((reason) => (
              <option key={reason.id} value={reason.value}>
                {reason.label}
              </option>
            ))}
          </select>
        </div>

        <div className="contact-field">
          <label className="contact-field-label" htmlFor="contact-message">
            Message*
          </label>
          <textarea
            id="contact-message"
            name="message"
            className="contact-textarea"
            rows={4}
            placeholder="Contexte, objectifs et échéance souhaitée..."
            required
          />
        </div>

        <div className="contact-submit-wrap">
          <Btn color="blue" type="submit" className="contact-submit-btn">
            Envoyer le message
            <Image
              src="/img/icons/white/plane.svg"
              alt=""
              width={18}
              height={18}
            />
          </Btn>
          <p className="contact-reassurance">
            Réponse directe par Léo Murail.
          </p>
        </div>
      </Form>
    </div>
  );
}
