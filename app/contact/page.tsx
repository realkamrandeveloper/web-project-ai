import type { Metadata } from "next";
import ClientExperience from "../../components/ClientExperience";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rozanama News with tips, corrections, questions, and newsroom messages.",
};

export default function Contact() {
  return <ClientExperience />;
}