import type { Metadata } from "next";

import ProposalExperience from "../components/ProposalExperience";
import { getDivyaImages } from "@/lib/divya-images";

export const metadata: Metadata = {
  title: "For Divya",
  description: "Kuch lafzon mein nahi, dil se — sirf tumhare liye.",
};

export default function LoveDivyaPage() {
  const divyaImages = getDivyaImages();

  return (
    <div className="proposal-page-bg proposal-mobile-frame text-foreground">
      <ProposalExperience partnerName="Divya" images={divyaImages} />
    </div>
  );
}
