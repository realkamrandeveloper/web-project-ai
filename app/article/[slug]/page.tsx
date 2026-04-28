import type { Metadata } from "next";
import ClientExperience from "../../../components/ClientExperience";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return {
    title: params.slug.replace(/-/g, " "),
    description: "Read the full Rozanama News article with author, date, related coverage, and comments.",
    openGraph: {
      type: "article",
      title: params.slug.replace(/-/g, " "),
    },
  };
}

export default function Article() {
  return <ClientExperience />;
}