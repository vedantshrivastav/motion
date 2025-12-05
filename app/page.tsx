import { Content } from "@/components/content";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { GeistSans } from "geist/font/sans";
import { Card } from "@/components/card";
export default function Home() {
  return (
    <div className={cn("h-screen flex items-center justify-center bg-gray-50")}>
      <Card />
    </div>
  );
}
