import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact SmartWall for quotes, partnerships, and support.",
};

export default function ContactPage() {
  return (
    <div className="w-full px-4 py-12 sm:px-6 lg:px-10 lg:py-16 xl:px-14 2xl:px-20">
      <ContactForm />
    </div>
  );
}
