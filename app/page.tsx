import { Content } from "@/components/content";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { GeistSans } from "geist/font/sans";
import { Card } from "@/components/card";
import { Motionhook } from "@/components/motion-hook";
import { LayoutCards } from "@/components/layoutcards";
import { AnimatedText } from "@/components/animated-text";
import { AnimationsSequences } from "@/components/animation-sequences";
export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <AnimationsSequences />
    </div>
  );
}
