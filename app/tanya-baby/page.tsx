import type { Metadata } from "next";
import ProposalExperience from "../components/ProposalExperience";
import { getTanyaImages } from "@/lib/tanya-images";

export const metadata: Metadata = {
    title: "For Tanya",
    description: "Kuch lafzon mein nahi, dil se — sirf tumhare liye.",
};

export default function TanyaBabyPage() {
    const tanyaImages = getTanyaImages();

    return (
        <div className="proposal-page-bg proposal-mobile-frame text-foreground">
            <ProposalExperience partnerName="Tanya" images={tanyaImages} />
        </div>
    );
}
