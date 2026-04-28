import type { Metadata } from "next";
import ClientExperience from "../../components/ClientExperience";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the Rozanama News journalists and editors behind the newsroom.",
};

export default function Team() {
  return <ClientExperience />;
}