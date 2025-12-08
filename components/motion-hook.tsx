//we can also set diff background as we scroll using useMotionEventValue go thriugh that
"use client";
import { IconRocket } from "@tabler/icons-react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef } from "react";
export const Motionhook = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-900">
      <div className="flex flex-col mx-auto max-w-4xl gap-10 py-40">
        {features.map((feature, title) => (
          <Card key={feature.title} feature={feature} />
        ))}
      </div>
    </div>
  );
};
const Card = ({ feature }: { feature: Feature }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const translateContent = useSpring(
    useTransform(scrollYProgress, [0, 1], [200, -300]),
    {
      stiffness: 100,
      damping: 30,
      mass: 1,
    }
  );
  const opacityContent = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const blur = useTransform(scrollYProgress, [0.5, 1], [0, 10]);
  const blurfilter = useMotionTemplate`blur(${blur}px)`;
  const scale = useTransform(scrollYProgress, [0.5, 1], [1, 0.8]);
  return (
    <div
      ref={ref}
      key={feature.title}
      className="grid grid-cols-2 gap-20 items-center py-40"
    >
      <motion.div
        style={{
          filter: blurfilter,
          scale: scale,
        }}
        className="flex flex-col gap-5"
      >
        {feature.icon}
        <h2 className="text-4xl font-bold text-white">{feature.title}</h2>
        <p className="text-lg text-neutral-400">{feature.description}</p>
      </motion.div>
      <motion.div
        style={{
          y: translateContent,
          opacity: opacityContent,
        }}
      >
        {feature.content}
      </motion.div>
    </div>
  );
};
type Feature = {
  icon: React.ReactNode;
  title: string;
  description: string;
  content: React.ReactNode;
};
const features: Feature[] = [
  {
    icon: <IconRocket className="h-6 w-6 text-neutral-200" />,
    title: "Blazing Fast",
    description:
      "Experience ultra-fast performance with optimized frontend hooks.",
    content: (
      <Image
        src="https://assets.aceternity.com/pro/art.jpeg"
        alt="feature image"
        height={500}
        width={500}
        className="rounded-lg"
      />
    ),
  },
  {
    icon: <IconRocket className="h-6 w-6 text-neutral-200" />,
    title: "Smooth Animations",
    description: "Fluid UI transitions powered by Framer Motion.",
    content: (
      <Image
        src="https://assets.aceternity.com/pro/art.jpeg"
        alt="feature image"
        height={500}
        width={500}
        className="rounded-lg"
      />
    ),
  },
  {
    icon: <IconRocket className="h-6 w-6 text-neutral-200" />,
    title: "Reusable Hooks",
    description: "Drop-in hooks for ianstant motion effects.",
    content: (
      <Image
        src="https://assets.aceternity.com/pro/art.jpeg"
        alt="feature image"
        height={500}
        width={500}
        className="rounded-lg"
      />
    ),
  },
  {
    icon: <IconRocket className="h-6 w-6 text-neutral-200" />,
    title: "Customizable",
    description: "Built to fit any design system with full control.",
    content: (
      <Image
        src="https://assets.aceternity.com/pro/art.jpeg"
        alt="feature image"
        height={500}
        width={500}
        className="rounded-lg"
      />
    ),
  },
];
