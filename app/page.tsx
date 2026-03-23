import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
};

export default function Home() {
  return <div className="min-h-[100dvh] bg-background" />;
}
