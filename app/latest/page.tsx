import type { Metadata } from "next";
import ClientExperience from "../../components/ClientExperience";

export const metadata: Metadata = {
  title: "Latest News",
  description: "The latest Rozanama News reporting across every desk.",
};

export default function Latest() {
  return <ClientExperience />;
}