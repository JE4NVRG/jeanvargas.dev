import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { buildContactMetadata, ContactPage } from "@/components/contact/contact-page";
import type { Locale } from "@/i18n";

interface Props {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en") return { robots: { index: false, follow: true } };
  return buildContactMetadata("pt");
}

export default async function ContatoPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "pt" && locale !== "en") notFound();
  if (locale === "en") redirect("/en/contact");
  return <ContactPage locale="pt" />;
}
