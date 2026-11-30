import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { buildContactMetadata, ContactPage } from "@/components/contact/contact-page";
import type { Locale } from "@/i18n";

interface Props {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "pt") return { robots: { index: false, follow: true } };
  return buildContactMetadata("en");
}

export default async function ContactRoute({ params }: Props) {
  const { locale } = await params;
  if (locale !== "pt" && locale !== "en") notFound();
  if (locale === "pt") redirect("/pt/contato");
  return <ContactPage locale="en" />;
}
