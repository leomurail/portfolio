import { ContactActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { ContactSettingsForm } from "./contact-settings-form";
import { SocialLinksManager } from "./social-links-manager";
import { ContactReasonsManager } from "./contact-reasons-manager";

export const dynamic = "force-dynamic";

export default async function AdminContactSettingsPage() {
  await requireAdminOrRedirect();
  const [settings, socialLinks, reasons] = await Promise.all([
    ContactActions.getSettings(),
    ContactActions.getSocialLinks(),
    ContactActions.getReasons(),
  ]);

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Contact &amp; Réseaux sociaux
      </h1>
      <ContactSettingsForm settings={settings} />
      <SocialLinksManager links={socialLinks} />
      <ContactReasonsManager reasons={reasons} />
    </div>
  );
}
