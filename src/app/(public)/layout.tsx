import { ContactRepository } from "@/repositories/contact.repository";
import Header from "@/ui/templates/header/header";
import Footer from "@/ui/templates/footer/footer";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let socialLinks: { id: number; label: string; url: string; icon: string }[] =
    [];
  try {
    socialLinks = await ContactRepository.getSocialLinks("personal");
  } catch {
    socialLinks = [];
  }

  return (
    <>
      <Header socialLinks={socialLinks} />
      {children}
      <Footer />
    </>
  );
}
