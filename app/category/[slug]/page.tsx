import type { Metadata } from "next";
import ClientExperience from "../../../components/ClientExperience";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return {
    title: `${params.slug.replace(/-/g, " ")} News`,
    description: `Latest ${params.slug} reporting and analysis from Rozanama News.`,
  };
}

export default function Category() {
  return <ClientExperience />;
}