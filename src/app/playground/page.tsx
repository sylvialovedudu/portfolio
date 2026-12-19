import type { Metadata } from "next";
import { PlaygroundCanvas } from "@/components/playground/playground-canvas";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "An interactive FigJam-style canvas showcasing Sylvia Leung's AI experiments, side projects, graphic design, editorial design, and digital illustrations.",
};

export default function PlaygroundPage() {
  return <PlaygroundCanvas />;
}
