import type { Metadata } from "next";
import ClientExperience from "../../components/ClientExperience";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Rozanama News, our mission, vision, and editorial standards.",
};

export default function About() {
  return <ClientExperience />;
}