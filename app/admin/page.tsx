import type { Metadata } from "next";
import ClientExperience from "../../components/ClientExperience";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Protected Rozanama News editorial dashboard for posts, categories, users, and uploads.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Admin() {
  return <ClientExperience />;
}