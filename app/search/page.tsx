import type { Metadata } from "next";
import ClientExperience from "../../components/ClientExperience";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Rozanama News articles by keyword, category, author, or topic.",
};

export default function Search() {
  return <ClientExperience />;
}