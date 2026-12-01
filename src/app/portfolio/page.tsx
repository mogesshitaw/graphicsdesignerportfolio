import { Metadata } from "next";
import { PortfolioClient } from "./PortfolioClient";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: "Portfolio & Graphic Design Gallery",
  description: `Browse the comprehensive graphic design portfolio of ${profileData.name}. Featuring brand identity, logo design, packaging, editorial layout, and advertising posters.`,
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
